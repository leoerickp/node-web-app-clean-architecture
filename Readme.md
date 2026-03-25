
---

```md id="topreadme01"
# 🧱 Product Management API  
### Clean Architecture with Node.js + File System Persistence

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![Architecture](https://img.shields.io/badge/Architecture-Clean-orange)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

---

## 🚀 Overview

This project is a **Product Management REST API** built with **Node.js and TypeScript**, designed using **Clean Architecture principles**.

It demonstrates how to build a scalable backend system with a clear separation of concerns while keeping infrastructure simple by using the local file system (`fs/promises`) instead of a traditional database.

---

## 🎯 Goals

- Showcase **Clean Architecture in a real Node.js project**
- Keep business logic independent from frameworks and storage
- Provide a **lightweight and extensible backend**
- Serve as a **portfolio-ready backend project**

---

## 🧱 Architecture

The project follows **Clean Architecture**, separating responsibilities into independent layers:

```

src/
│
├── domain/         # Entities, repository interfaces, core logic
├── application/    # Use cases (business rules)
├── infrastructure/ # File system, repository implementations
├── presentation/   # Controllers, routes, HTTP layer
├── shared/         # Utilities (errors, helpers)
└── main/           # App bootstrap and configuration

````

---

## 🧠 Architecture Principles

- ✅ Dependency Rule (inner layers know nothing about outer layers)
- ✅ Separation of concerns
- ✅ Framework independence
- ✅ Testability
- ✅ Scalability

---

## 📦 Features

- Create a product  
- Get all products  
- Get product by ID  
- Update a product  
- Delete a product  

---

## 🔌 API Endpoints

| Method | Endpoint        | Description          |
|--------|---------------|----------------------|
| GET    | /products     | Get all products     |
| GET    | /products/:id | Get product by ID    |
| POST   | /products     | Create a product     |
| PUT    | /products/:id | Update a product     |
| DELETE | /products/:id | Delete a product     |

---

## 📥 Example Request

### Create Product

```json
POST /products

{
  "name": "Laptop",
  "price": 1200
}
````

---

## 📤 Example Response

```json
{
  "id": "uuid",
  "name": "Laptop",
  "price": 1200
}
```

---

## 💾 Persistence Strategy

Instead of a database, this project uses:

```ts
import { readFile, writeFile } from 'fs/promises';
```

### 📁 Data location

```
/data/products.json
```

### ✅ Advantages

* No external dependencies
* Easy to debug
* Fast setup

### ⚠️ Trade-offs

* Not suitable for high concurrency
* No transactional guarantees

---

## ⚙️ Environment Setup

### 1. Clone repository

```bash
git clone https://github.com/your-username/product-api-clean-architecture.git
cd product-api-clean-architecture
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Configure environment variables

```bash
cp .template.env .env
```

Windows:

```bash
copy .template.env .env
```

---

### 4. Run the project

```bash
npm run start:dev
```

---

## 🧪 Testing the API

You can test using:

* Postman
* cURL
* Thunder Client

---

## 🧩 Design Decisions

### Why Clean Architecture?

* Decouples business logic from infrastructure
* Makes the system easier to scale and maintain
* Improves testability

---

### Why File System instead of a Database?

* Keeps the project simple and focused on architecture
* Ideal for demos and learning purposes
* Easy to replace with a real database later

---

### How to migrate to a real database?

Only the **infrastructure layer** needs to change.
The rest of the system remains untouched.

---

## 🔄 Future Improvements

* Add unit and integration tests
* Add validation layer (e.g., class-validator or Zod)
* Implement authentication & authorization
* Add logging system
* Replace file system with PostgreSQL or MongoDB
* Add Docker support

---

## 🧠 What This Project Demonstrates

* Clean Architecture in practice
* Repository Pattern
* Separation of concerns
* File-based persistence abstraction
* Scalable backend design

---

## 👨‍💻 Author

Developed by **Leo Erick Pereyra Rodriguez**

---

## 📄 License

MIT License

```

---