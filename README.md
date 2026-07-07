# eCommerce API

## About

This is a backend API for an eCommerce application built using Node.js, Express.js, MongoDB, and Mongoose.

The API allows users to manage products and shopping carts.

---

## Features

- Product CRUD
- Cart CRUD
- MongoDB Database
- Error Handling
- Validation
- REST API

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file

```env
PORT=3000
MONGO_URI=Your MongoDB Connection String
```

---

## Run

Development

```bash
npm start
```

Seed Database

```bash
npm run seed
```

---

## API Endpoints

### Products

GET

```
/products
```

POST

```
/products
```

PUT

```
/products/:id
```

DELETE

```
/products/:id
```

---

### Carts

GET

```
/carts
```

POST

```
/carts
```

PUT

```
/carts/:id
```

DELETE

```
/carts/:id
```

---

## Technologies

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- express-validator

---

## Version

v1.0.0