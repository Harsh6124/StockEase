# StockEase – Inventory Management System

StockEase is a MERN stack inventory management application built to manage products, monitor stock levels, and track inventory.

## Features

- Add new products
- View all products
- Edit product details
- Delete products
- Search products by name or category
- Monitor total products and stock units
- Identify low-stock products
- MongoDB database integration
- Input validation and error handling

## Tech Stack

- MongoDB
- Express.js
- React.js
- Node.js
- CSS
- Vite

## Project Structure

- `client/` – React frontend
- `server/` – Express backend and MongoDB integration
- `screenshots/` – Application screenshots

## Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Add Product
![Add Product](screenshots/add%20product.png)

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Harsh6124/StockEase.git
cd StockEase
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Testing

The following operations were tested:

- Adding products
- Viewing products
- Editing product details
- Deleting products
- Searching products
- Checking dashboard statistics
- Checking invalid price and quantity inputs
- Checking data persistence after refreshing the page

## Future Improvements

- User authentication
- Stock in/out tracking
- Advanced filtering
- Export inventory reports
- Application deployment
