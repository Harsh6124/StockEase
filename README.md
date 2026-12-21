# StockEase – Inventory Management System

StockEase is a simple inventory management application developed using the MERN stack. It helps users keep track of products, update product details and check available stock.

## Features

- Add products
- View product list
- Edit product details
- Delete products
- Search products by name or category
- View total products and stock quantity
- Check products with low stock

## Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- CSS
- Vite

## Project Folders

- `client` – Contains the frontend code.
- `server` – Contains the backend code.
- `screenshots` – Contains screenshots of the application.

## Application Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Add Product

![Add Product](screenshots/add%20product.png)

## How to Run the Project

First, clone the repository:

```bash
git clone https://github.com/Harsh6124/StockEase.git
cd StockEase
```

### Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite.

## API Routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/products` | Display products |
| POST | `/api/products` | Add product |
| PUT | `/api/products/:id` | Edit product |
| DELETE | `/api/products/:id` | Delete product |

## Testing

I tested adding, editing, deleting and searching products. I also checked the dashboard values, invalid price and quantity inputs, and whether product data remains after refreshing the page.

## Future Scope

- Login system
- Stock in and stock out
- More search and filter options
- Export product details
