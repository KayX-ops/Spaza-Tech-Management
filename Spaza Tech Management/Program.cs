using Microsoft.EntityFrameworkCore;
using SpazaTech.Data;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Temporary data is opt-in and restricted to local development.
var demo = builder.Environment.IsDevelopment() && builder.Configuration.GetValue<bool>("SpazaDemo");
builder.Services.AddDbContext<SpazaDbContext>(options =>
{
    if (demo)
        options.UseInMemoryDatabase("SpazaDemo");
    else
        options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));
});

// --- Step: Add CORS policy for React ---
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:3000") // React dev server
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

if (demo)
{
    using var scope = app.Services.CreateScope();
    scope.ServiceProvider.GetRequiredService<SpazaDbContext>().Database.EnsureCreated();
}
if (!app.Environment.IsDevelopment()) app.UseHttpsRedirection();
app.UseDefaultFiles();
app.UseStaticFiles();

// --- Step: Enable CORS ---
app.UseCors("AllowReactApp");

app.UseAuthorization();
app.MapControllers();

app.MapFallbackToFile("/dashboard", "index.html");
app.MapFallbackToFile("/products", "index.html");
app.MapFallbackToFile("/sales", "index.html");
app.Run();
