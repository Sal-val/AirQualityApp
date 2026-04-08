using Microsoft.AspNetCore.SignalR;

namespace AirQualityApp.Hubs;

public class NotificationHub : Hub 
{
    public async Task JoinCityGroup(string cityName)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, cityName.ToLower());
        Console.WriteLine($"Connection {Context.ConnectionId} joined: {cityName}");
    }

    public async Task LeaveCityGroup(string cityName)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, cityName.ToLower());
        Console.WriteLine($"Connection {Context.ConnectionId} left: {cityName}");
    }
}