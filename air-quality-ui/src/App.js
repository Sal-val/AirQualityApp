import React, { useEffect, useState, useRef } from 'react';
import * as signalR from '@microsoft/signalr';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [aqi, setAqi] = useState(null);
  const [city, setCity] = useState("london");
  const currentCityRef = useRef("london");
  const connectionRef = useRef(null);

  useEffect(() => {
    // 1. Setup the connection
    const newConnection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5062/airqualityHub")
      .withAutomaticReconnect()
      .build();

    // 2. Define what to do when data arrives
    newConnection.on("ReceiveAirQuality", (data) => {
      if (data.city === currentCityRef.current) {
        setAqi(data.aqi);
        
        if (data.aqi > 50) {
          const toastId = "air-quality-alert";
          
          // Only show if it's not already on screen
          if (!toast.isActive(toastId)) {
            toast.warning(`Warning: Poor air in ${data.city.toUpperCase()}`, {
              toastId: toastId,
              autoClose: 5000,
            });
          }
        } else {
          // If air quality is good, clear only the specific alert
          toast.dismiss("air-quality-alert");
        }
      }
    });

    // 3. Start the connection
    newConnection.start()
      .then(() => {
        connectionRef.current = newConnection;
        // Join the initial city group
        newConnection.invoke("joinCityGroup", currentCityRef.current);
      })
      .catch(e => console.error("SignalR Connection Error: ", e));

    return () => newConnection.stop();
  }, 
  []); 

const handleCityChange = async (e) => {
  const newCity = e.target.value;
  const oldCity = currentCityRef.current;

  // KILL ALL TOASTS IMMEDIATELY
  toast.dismiss(); 
  
  setCity(newCity);
  currentCityRef.current = newCity;
  setAqi(null);

  if (connectionRef.current) {
    await connectionRef.current.invoke("LeaveCityGroup", oldCity);
    await connectionRef.current.invoke("JoinCityGroup", newCity);
  }
};

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>🌍 Live Air Quality</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="city-select" style={{ marginRight: '10px' }}>Select City:</label>
        <select id="city-select" value={city} onChange={handleCityChange} style={{ padding: '8px', borderRadius: '5px' }}>
          <option value="london">London</option>
          <option value="warsaw">Warsaw</option>
          <option value="newyork">New York</option>
          <option value="paris">Paris</option>
          <option value="berlin">Berlin</option>
        </select>
      </div>

      <div style={{ padding: '20px', border: '1px solid #ddd', display: 'inline-block', borderRadius: '15px', minWidth: '200px' }}>
        <h2>{city.toUpperCase()}</h2>
        {aqi !== null ? (
          <div style={{ fontSize: '64px', fontWeight: 'bold', color: aqi > 50 ? '#e74c3c' : '#2ecc71' }}>
            {aqi}
            <div style={{ fontSize: '18px' }}>AQI</div>
          </div>
        ) : (
          <p>Waiting for live update...</p>
        )}
      </div>

      <ToastContainer newestOnTop={true} /> 
    </div>
  );
}

export default App;