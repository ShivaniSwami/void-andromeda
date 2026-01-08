# Void Andromeda - Full Stack Product Catalog

A modern full-stack web application built with **ReactJS** frontend and **.NET 6 Web API** backend, using **PostgreSQL** database with **Entity Framework Core**.

## 🚀 Tech Stack

### Backend
- **.NET 6** Web API
- **Entity Framework Core** 6.0
- **PostgreSQL** (via Npgsql)
- Repository Pattern
- RESTful API Design

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Axios** for API calls
- Modern CSS with CSS Variables
- Responsive Design

## 📁 Project Structure

```
void-andromeda/
├── backend/
│   ├── VoidAndromeda.API/      # Web API project
│   ├── VoidAndromeda.Core/     # Domain models & interfaces
│   ├── VoidAndromeda.DAL/      # Data Access Layer (EF Core)
│   └── VoidAndromeda.sln       # Solution file
├── frontend/
│   └── src/
│       ├── components/         # React components
│       ├── services/           # API service layer
│       └── types/              # TypeScript interfaces
└── README.md
```

## 🛠️ Prerequisites

- .NET 6 SDK
- Node.js 18+
- PostgreSQL 14+

## ⚙️ Configuration

### Database Setup

1. Install PostgreSQL and create a database:
```sql
CREATE DATABASE voidandromeda;
```

2. Update the connection string in `backend/VoidAndromeda.API/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=voidandromeda;Username=postgres;Password=your_password"
  }
}
```

## 🚀 Running the Application

### Backend

```bash
cd backend
dotnet restore
dotnet build
dotnet run --project VoidAndromeda.API
```

The API will be available at `https://localhost:5001` or `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product by ID |
| POST | `/api/products` | Create a new product |
| PUT | `/api/products/{id}` | Update a product |
| DELETE | `/api/products/{id}` | Delete a product |
| GET | `/api/products/category/{category}` | Get products by category |
| GET | `/api/products/search?term={term}` | Search products |

## 🎨 Features

- ✅ Modern dark theme UI
- ✅ Responsive product grid
- ✅ Search functionality
- ✅ Category filtering
- ✅ CRUD operations
- ✅ Loading states
- ✅ Error handling

## 📄 License

MIT License
