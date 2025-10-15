 # SpazaTech Web Application

A simple full-stack application for managing product inventory and sales for a spaza shop.
Built with ASP.NET Core Web API (backend) and React (frontend).

Project Setup Instructions
 Prerequisites

.NET 8 SDK

Node.js
 (v16+)

Visual Studio 2022
 for backend

VS Code
 for frontend

SQL Server / LocalDB for database

# Database Migration Steps

> Open a terminal in the backend folder.

> Run the following commands:

dotnet ef migrations add InitialCreate
dotnet ef database update


> A new SQL database will be created with the required tables.

# ■ Frontend Setup (React)
1. Open frontend folder (/spazatech-frontend) in VS Code.
2. Install dependencies: npm install
3. Start development server: npm run dev
4. Access app at http://localhost:5173

# API Endpoints Description
Method - GET
Endpoint - /api/products 
Description - Get all products

Method - GET
Endpoint - /api/products/{id}
Description - Get product by ID

Method -  POST 
Endpoint -  /api/products 
Description - Add new product

Method - PUT 
Endpoint -  /api/products/{id} 
Description - Update product details

Method - DELETE 
Endpoint - /api/products/{id} 
Description - Delete a product

Method - GET 
Endpoint -  /api/sales 
Description - Get all sales records

Method - POST 
Endpoint -  /api/sales 
Description - Record a new sale

# Testing
- Use Swagger UI at https://localhost:5001/swagger to test endpoints.
- You can also use Postman for API testing.

# Notes
- Enable CORS in backend to allow frontend to connect.
- Keep both backend and frontend running on separate ports during development
