# Inventory Management System — Backend

## 📦 Overview

The **Inventory Management System Backend** is a RESTful API designed to power an inventory management application. It provides the server-side functionality required to manage products, inventory records, users, and other inventory-related operations.

The backend handles data processing, business logic, authentication, and communication with the database, while providing API endpoints that can be consumed by the frontend application.

## 🚀 Features

* User authentication and authorization
* Product management
* Add, update, view, and delete products
* Inventory tracking
* Stock quantity management
* Product search and retrieval
* Database integration
* RESTful API architecture
* Input validation and error handling
* Secure API communication

## 🛠️ Technologies Used

* **Node.js** — JavaScript runtime
* **Express.js** — Backend web framework
* **MongoDB** — Database
* **Mongoose** — MongoDB object modeling
* **JWT** — Authentication and authorization
* **dotenv** — Environment variable management
* **CORS** — Cross-origin resource sharing
* **bcrypt** — Password hashing

## 📁 Project Structure

```text
server/
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
├── utils/
├── .env
├── .gitignore
├── package.json
└── server.js
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/daramolakenny/Inventory_management.git
```

### 2. Navigate to the backend directory

```bash
cd server
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables
```env
PORT=3000
MONGODB_URI=the_mongodb_connection_string
JWT_SECRET=the_jwt_secret
```

### 5. Start the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

## 🔌 API

The backend exposes RESTful endpoints for interacting with the inventory system.

Example endpoints:

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/auth/register` | Register a user  |
| POST   | `/api/auth/login`    | Login a user     |
| GET    | `/api/products`      | Get all products |
| GET    | `/api/products/:id`  | Get a product    |
| POST   | `/api/products`      | Create a product |
| PUT    | `/api/products/:id`  | Update a product |
| DELETE | `/api/products/:id`  | Delete a product |

> API routes may differ depending on the implementation of the project.

## 🔐 Authentication

Protected routes require user authentication. Authentication is handled using **JSON Web Tokens (JWT)**.

After successful login, the client receives an authentication token that should be included in requests to protected endpoints.

Example:

```http
Authorization: Bearer YOUR_TOKEN
```

## 🗄️ Database

The application uses MongoDB to store inventory and user information.

Make sure MongoDB is running and that the connection string is correctly configured in the `.env` file.

## 🧪 Testing the API

You can test the API using tools such as:

* Postman
* Insomnia
* Thunder Client
* Frontend application

## 🔗 Frontend

This backend is designed to work with the Inventory Management System frontend.

The frontend communicates with this API to perform operations such as authentication, product management, and inventory tracking.

## 📌 Future Improvements

* Role-based access control
* Inventory notifications
* Low-stock alerts
* Sales and purchase tracking
* Inventory reports
* Pagination and advanced filtering
* Dashboard analytics
* Automated API testing

## 👨‍💻 Author

**Kenny Daramola**

GitHub: `daramolakenny`

## 📄 License

This project is available for educational and development purposes.