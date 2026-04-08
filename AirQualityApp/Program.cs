using AirQualityApp.Hubs;

var builder = WebApplication.CreateBuilder(args);

// Add Services
builder.Services.AddSignalR();
builder.Services.AddHostedService<AirQualityWorker>();

// Add Relaxed CORS (Crucial for Local Dev)
builder.Services.AddCors(options => {
    options.AddPolicy("AllowAll", p => p
        .WithOrigins("http://localhost:3000") 
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials());
});

var app = builder.Build();

// Middlewares (Order: CORS -> Routing -> Hubs)
app.UseCors("AllowAll");
app.UseRouting();

app.MapHub<NotificationHub>("/airqualityHub");

app.Run();