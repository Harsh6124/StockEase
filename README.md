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

## Application Architecture

StockEase follows a client-server architecture using the MERN stack.

- **Frontend:** React.js handles the user interface and user interactions.
- **Backend:** Node.js and Express.js handle API requests and application logic.
- **Database:** MongoDB stores user accounts and product information.
- **Authentication:** JWT protects product routes and identifies logged-in users.
- **Password Security:** bcryptjs hashes passwords before storing them.

The frontend communicates with the backend through REST APIs, and the backend interacts with MongoDB to manage inventory data.

## Application Screenshots

### Login Page

![Login Page](screenshots/login.png)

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

## AI Development Experience

Code0 VS Code Extension was used during development to assist with reviewing and understanding different parts of the application.

The following activities were performed using Code0:

1. **Backend Code Review:** Reviewed the product model and controller to identify possible validation and error-handling improvements.
2. **API Review:** Reviewed backend routes and API structure to understand CRUD operations and identify possible improvements.
3. **Frontend Code Review:** Reviewed React components, API integration, and possible improvements in validation and user experience.

The suggestions were reviewed during development, and relevant application functionality was tested independently.

More details about these activities are available in `CODE0_USAGE.md`.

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
