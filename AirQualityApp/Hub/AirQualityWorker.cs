using Microsoft.AspNetCore.SignalR;
using AirQualityApp.Hubs;

public class AirQualityWorker : BackgroundService
{
    private readonly IHubContext<NotificationHub> _hubContext;
    private readonly HttpClient _httpClient;
    private const string ApiToken = "9dd832b38a2a8be7056ff854979fcb69d3298cc7";
    private const string City = "london"; // Initial city

    private readonly string[] _cities = { "london", "warsaw", "newyork", "paris", "berlin" };

    public AirQualityWorker(IHubContext<NotificationHub> hubContext)
    {
        _hubContext = hubContext;
        _httpClient = new HttpClient();
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
    while (!stoppingToken.IsCancellationRequested)
    {
        foreach (var city in _cities)
        {
            var response = await _httpClient.GetFromJsonAsync<WaqiResponse>(
                $"https://api.waqi.info/feed/{city}/?token={ApiToken}");

            if (response?.Data != null)
            {
                // Push data ONLY to the group named after this city
                await _hubContext.Clients.Group(city.ToLower()).SendAsync("ReceiveAirQuality", new {
                    City = city.ToLower(),
                    Aqi = response.Data.Aqi
                });
            }
        }
        await Task.Delay(TimeSpan.FromSeconds(10), stoppingToken); // Start loop every 10 sec.
    }
    }
}

// Simple classes to map API response
public class WaqiResponse { public required WaqiData Data { get; set; } }
public class WaqiData { public int Aqi { get; set; } }