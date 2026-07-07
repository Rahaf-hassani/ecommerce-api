# 🛒 eCommerce API

A RESTful Backend API for an eCommerce application built with **Node.js**, **Express.js**, **MongoDB Atlas**, and **Mongoose**.

## 🚀 Features

- Product CRUD Operations
- Cart CRUD Operations
- MongoDB Atlas Integration
- Request Validation
- Error Handling Middleware
- Seed Script
- RESTful API Architecture

---

## 📂 Project Structure

```text
ecommerce-api
│
├── controllers
├── db
├── middleware
├── models
├── routes
├── seed
├── services
├── .env
├── package.json
├── server.js
└── README.md
```

---

## 🛠 Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ecommerce-api.git
```

Move into the project

```bash
cd ecommerce-api
```

Install dependencies

```bash
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

---

## ▶️ Run the Server

```bash
npm start
```

---

## 🌱 Seed the Database

```bash
npm run seed
```

---

## 📌 API Endpoints

### Products

| Method | Endpoint |
|--------|----------|
| GET | `/products` |
| POST | `/products` |
| PUT | `/products/:id` |
| DELETE | `/products/:id` |

### Carts

| Method | Endpoint |
|--------|----------|
| GET | `/carts` |
| POST | `/carts` |
| PUT | `/carts/:id` |
| DELETE | `/carts/:id` |

---

## 🧰 Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Express Validator
- Git & GitHub

---

## 👨‍💻 Author

** Rahaf Hassani Mohamed Noor**

---

## 📌 Version

**v1.0.0**