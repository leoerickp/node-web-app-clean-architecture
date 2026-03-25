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

- Showcase **Clean Architecture in a real Node.js project**.
- Keep business logic independent from frameworks and storage.
- Provide a **lightweight and extensible backend**.
- Serve as a **portfolio-ready backend project**.

---

## 🧱 Architecture

The project follows **Clean Architecture**, separating responsibilities into independent layers:

```text
src/
│
├── domain/         # Entities, repository interfaces, core logic
├── application/    # Use cases (business rules)
├── infrastructure/ # File system, repository implementations
├── presentation/   # Controllers, routes, HTTP layer
├── shared/         # Utilities (errors, helpers)
└── main/           # App bootstrap and configuration
```

### 🧠 Architecture Principles

- ✅ **Dependency Rule**: Inner layers know nothing about outer layers.
- ✅ **Separation of Concerns**: Each layer has a distinct responsibility.
- ✅ **Framework Independence**: The core is not bound to any web framework like Express.
- ✅ **Testability**: Business logic can be tested without UI, DB, or Web Server.
- ✅ **Scalability**: Easier to maintain and grow over time.

---

## 📦 Features

- **Create** a product.
- **Get all** products.
- **Get a product** by ID.
- **Update** a product.
- **Delete** a product.

---

## 🔌 API Endpoints

| Method   | Endpoint        | Description       |
| -------- | --------------- | ----------------- |
| `GET`    | `/products`     | Get all products  |
| `GET`    | `/products/:id` | Get product by ID |
| `POST`   | `/products`     | Create a product  |
| `PUT`    | `/products/:id` | Update a product  |
| `DELETE` | `/products/:id` | Delete a product  |

---

## 📥 Example Requests & Responses

### Create Product (`POST /products`)

**Request Payload:**

```json
{
  "name": "Laptop",
  "price": 1200
}
```

**Response Payload (`201 Created`):**

```json
{
  "id": "e4c6b5d2-a7f4-4a6c-b3a9-1e2b4c5d6e7f",
  "name": "Laptop",
  "price": 1200
}
```

---

## 💾 Persistence Strategy

Instead of a traditional database, this project uses local file system storage via Node's `fs/promises`:

```typescript
import { readFile, writeFile } from "fs/promises";
```

### 📁 Data Location

The data is stored in JSON format locally:

```text
/data/products.json
```

### ✅ Advantages

- No external dependencies (like MongoDB, PostgreSQL).
- Extremely fast setup and easy to debug.

### ⚠️ Trade-offs

- Not suitable for high concurrency.
- Lacks transactional guarantees and relational capabilities.

---

## ⚙️ Environment Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/product-api-clean-architecture.git
cd product-api-clean-architecture
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create your `.env` file from the template:

**Linux/macOS:**

```bash
cp .template.env .env
```

**Windows:**

```cmd
copy .template.env .env
```

### 4. Run the project

```bash
npm run start:dev
```

---

## 🧪 Testing the API

You can test the endpoints using your favorite HTTP client:

- [Postman](https://www.postman.com/)
- [cURL](https://curl.se/)
- [Thunder Client](https://www.thunderclient.com/) (VS Code Extension)

---

## 🧩 Design Decisions

### Why Clean Architecture?

- Decouples business logic from infrastructure, making the system easier to scale, maintain, and adapt to changes.

### Why File System instead of a Database?

- Keeps the project simple and hyper-focused on learning architecture rather than database configuration. It's easy to replace with a real database later.

### How to migrate to a real database?

- Thanks to the **Repository Pattern**, only the **infrastructure layer** needs to change. The Domain and Application layers remain 100% untouched.

---

## 🔄 Future Improvements

- [ ] Add unit and integration tests (Jest/Mocha).
- [ ] Add a robust validation layer (e.g., `Zod` or `class-validator`).
- [ ] Implement authentication & authorization (JWT).
- [ ] Add a centralized logging system (Winston/Pino).
- [ ] Replace file system persistence with PostgreSQL (via Prisma/TypeORM) or MongoDB.
- [ ] Add Docker support for easy containerization.

---

## 🧠 What This Project Demonstrates

- Practical implementation of **Clean Architecture** concepts.
- Usage of the **Repository Pattern** and Dependency Injection principles.
- Robust **Separation of Concerns**.
- File-based persistence abstraction in Node.js.
- Designing a backend that prioritizes maintainability and testability.

---

## 👨‍💻 Author

Developed by **Leo Erick Pereyra Rodriguez**

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
