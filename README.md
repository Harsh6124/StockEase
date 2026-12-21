# StockEase – Inventory Management System

StockEase is an inventory management application developed using the MERN stack. It allows users to manage their products, track stock levels, and maintain their own inventory through a secure login system.

## Features

- User registration and login
- Secure password hashing and JWT authentication
- Personal inventory for each user
- Add new products
- View product list
- Edit product details
- Delete products
- Search products by name or category
- Dashboard showing total products and stock quantity
- Low-stock identification
- Export inventory data as CSV
- Input validation for price and quantity

## Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- CSS
- Vite
- JWT
- bcryptjs

## Project Folders

- `client` – Contains the frontend code.
- `server` – Contains the backend code.
- `screenshots` – Contains screenshots of the application.

## Application Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Add Product

![Add Product](screenshots/add%20product.png)

### Login Page
![Login Page](screenshots/login.png)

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

Create a `.env` file inside the server folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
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
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/products` | Display personal products |
| POST | `/api/products` | Add product |
| PUT | `/api/products/:id` | Edit product |
| DELETE | `/api/products/:id` | Delete product |

Product routes require JWT authentication.

## Testing

The following functionalities were tested:

- User registration and login
- Invalid password and duplicate email validation
- Adding, editing and deleting products
- Searching products
- Dashboard calculations
- Invalid price and quantity validation
- Data persistence after refreshing the page
- Logout and login functionality
- Personal inventory isolation between two accounts
- CSV export
- Frontend production build using `npm run build`

## Future Scope

- Stock in and stock out tracking
- Advanced search and filtering
- Inventory reports and analytics
- Improved dashboard visualizations
