# Real-Time Air Quality Monitor

A full-stack application that provides live, location-specific air quality updates. The system uses a **.NET Background Worker** to fetch data from the WAQI API and pushes updates to a **React Frontend** using **SignalR WebSockets** for a seamless, no-refresh experience.

---

## Key Features
* **Real-Time Data Streaming:** Uses SignalR to push AQI updates every 30 seconds.
* **Targeted Subscriptions:** Implements SignalR Groups so users only receive data for the city they are currently viewing.
* **Live Notifications:** Integrated `react-toastify` alerts that trigger when AQI levels exceed a safety threshold (>50).
* **Background Processing:** A dedicated .NET Hosted Service handles API polling independently of user connections.

---

## Tech Stack

### **Backend**
* **ASP.NET Core 8.0**: Web API framework.
* **SignalR**: Real-time bi-directional communication.
* **System.Text.Json**: High-performance JSON parsing.
* **Worker Service**: Managed background processing.

### **Frontend**
* **React**: Functional components and Hooks (`useEffect`, `useRef`).
* **@microsoft/signalr**: Client-side WebSocket integration.
* **React-Toastify**: Dynamic UI notifications.

---

## How it Works
1.  **Ingestion:** The `.NET Worker` polls the `aqicn.org` API every 10 seconds.
2.  **Processing:** The worker parses the JSON and identifies the city-specific group.
3.  **Broadcast:** The Hub pushes the data packet to the specific SignalR Group.
4.  **Consumption:** The React client receives the packet, updates the state, and evaluates the AQI for potential alerts.

---

## Getting Started

### **Prerequisites**
* .NET 8.0 SDK
* Node.js
* A free API Token from [AQICN.org](https://aqicn.org/api/)

### **Installation**

1.  **Clone the repo:**
    ```bash
    git clone [https://github.com/Sal-val/AirQualityApp.git](https://github.com/Sal-val/AirQualityApp.git)
    ```

2.  **Setup Backend:**
    * Add your API Token to `AirQualityWorker.cs`.
    * Run the project:
    ```bash
    dotnet run
    ```

3.  **Setup Frontend:**
    * Navigate to the frontend folder.
    ```bash
    npm install
    npm start
    ```