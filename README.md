# Spaza Tech Management

A shop inventory and sales prototype built with React, ASP.NET Core and SQL Server. When a sale is recorded, the [sales controller](Spaza%20Tech%20Management/Controllers/SalesController.cs) checks available stock, deducts the quantity sold and calculates the total from the stored price.

[Dashboard](assets/dashboards.png) · [Sales screen](assets/sales.png) · [React components](Components) · [API controllers](Spaza%20Tech%20Management/Controllers)

## Run the API locally

Use the .NET 8 SDK, the EF Core 9 CLI and a local SQL Server instance. From the repository root, open PowerShell and enter the API directory.

```powershell
cd "Spaza Tech Management"
dotnet restore
```

Set `ConnectionStrings__DefaultConnection` for a dedicated development database. For example, with SQL Server Express LocalDB installed on Windows, run the following in the same session.

```powershell
$env:ConnectionStrings__DefaultConnection = 'Server=(localdb)\MSSQLLocalDB;Database=SpazaTechDemo;Trusted_Connection=True;TrustServerCertificate=True'
dotnet ef database update
dotnet run --launch-profile https
```

The project includes [existing migrations](Spaza%20Tech%20Management/Migrations). Open [Swagger UI](https://localhost:7149/swagger) in Development to inspect the routes. Start with `GET /api/products` and `GET /api/sales`.

## React interface

The repository contains [App.js](App.js), [index.js](index.js), styles and components at the root. The frontend package manifest and HTML entry page are missing, so the React interface cannot be started directly from this checkout. The API allows the development origin `http://localhost:3000`.
