# Spaza Tech Management

A small shop can add products, check stock and record sales in one local application. React sends the product and quantity to ASP.NET Core. The API looks up the price, checks stock and records the sale. The dashboard reads the same inventory as the product list.

## Run the local demo

Install the .NET 8 SDK and Node.js 22 or 24 with npm. From the repository root, run

```sh
npm ci
npm start
```

Open [Spaza Tech](http://127.0.0.1:3000/) and choose **Open inventory**. The first start downloads .NET dependencies. The server serves the React bundle and API together on the loopback interface. Stop it with Ctrl+C.

The demo uses a temporary EF Core database with two sample products. Changes survive a browser refresh and reset when the server stops. No account is required. The application has no server-side authentication and is intended for local development with fictional data only.

## Check a sale

1. Under **Products**, add a product with a unique code, a supplier, an expiry date, ten units and a price of R12.50.
2. Under **Sales**, choose the product and sell two units. Check for a R25.00 sale.
3. Return to **Products** and confirm eight units remain. Refresh **Dashboard** and check the inventory table.
4. Try selling nine more units. The API should reject the sale and preserve the remaining stock.

Run `npm test` in a second terminal while the demo is running. It creates disposable records and checks totals, stock changes, duplicate codes, invalid quantities, deletion and the dashboard. The test refuses to modify SQL Server data.

## Optional SQL Server setup

Use a dedicated local development database, SQL Server or LocalDB, and the EF Core 9 CLI. Stop the demo first. In PowerShell at the repository root, set the connection string for the current session and apply the checked-in migrations.

```powershell
$env:ConnectionStrings__DefaultConnection = 'Server=(localdb)\MSSQLLocalDB;Database=SpazaTechDemo;Trusted_Connection=True;TrustServerCertificate=True'
dotnet ef database update --project "Spaza Tech Management"
npm run sql
```

This mode persists records. Check the database name before applying migrations. SQL Server operation has not been verified in the Linux demo environment.

## Source

- [React routes and data loading](App.js) · [Components](Components)
- [Products](Spaza%20Tech%20Management/Controllers/ProductsController.cs) · [Sales](Spaza%20Tech%20Management/Controllers/SalesController.cs) · [Local Swagger UI](http://127.0.0.1:3000/swagger)
- [Integration test](App.test.js) · [Original interface screenshots](assets)

The screenshots show an earlier prototype. The current screens use supplier, stock, price and quantity from the API. Customer and order-status fields from the sample data are absent from the database model.
