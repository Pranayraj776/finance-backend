# 💰 Finance Data Processing & Access Control Backend

## 🚀 Overview

This project is a backend system for managing financial records with role-based access control. It is designed to simulate a finance dashboard where different users interact with data based on their permissions.

The system focuses on clean architecture, structured APIs, and clear business logic implementation.

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* Nodemon

---

## 📦 Features

### 👤 User Management

* Create and manage users
* Assign roles: `admin`, `analyst`, `viewer`
* User status handling (`active` / `inactive`)

---

### 🔐 Role-Based Access Control

* Middleware-based role validation
* Permissions:

  * **Admin** → Full access (create, read, manage)
  * **Analyst** → Read data + access insights
  * **Viewer** → Restricted access

---

### 💰 Financial Records Management

* Create financial records (income / expense)
* Fields include:

  * Amount
  * Type (income / expense)
  * Category
  * Date
  * Notes
* Records linked to users

---

### 🔎 Filtering & Querying

* Filter records by:

  * Type
  * Category
  * Date range

---

### 📊 Dashboard Summary

* Total income
* Total expenses
* Net balance calculation

---

## ⚙️ Setup Instructions

1. Clone the repository:

   ```
   git clone https://github.com/YOUR_USERNAME/finance-backend.git
   ```

2. Navigate to project:

   ```
   cd finance-backend
   ```

3. Install dependencies:

   ```
   npm install
   ```

4. Create `.env` file in root:

   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```

5. Run the server:

   ```
   npm run dev
   ```

---

## 📡 API Endpoints

### 👤 Users

#### Create User

POST `/api/users`

Headers:

```
role: admin
```

Body:

```
{
  "name": "Pranay",
  "email": "pranay@test.com",
  "role": "admin"
}
```

---

#### Get Users

GET `/api/users`

Headers:

```
role: admin
```

---

### 💰 Records

#### Create Record

POST `/api/records`

Headers:

```
role: admin
userid: <user_id>
```

Body:

```
{
  "amount": 5000,
  "type": "income",
  "category": "salary",
  "notes": "monthly salary"
}
```

---

#### Get Records (with optional filters)

GET `/api/records?type=income&category=salary`

Headers:

```
role: admin
```

---

#### Dashboard Summary

GET `/api/records/summary`

Headers:

```
role: admin
```

---

## 📬 API Testing

You can test APIs using:

* Thunder Client (VS Code)
* Postman

A sample collection file is included:

```
thunder-collection.json
```

Import it to quickly test all endpoints.

---

## 🔐 Authentication Note

Authentication is mocked using request headers (`role`, `userid`) to focus on backend logic and access control.

---

## 🧠 Design Decisions

* Clean separation of concerns (routes, controllers, models)
* Middleware used for scalable role-based access control
* Flexible schema design for financial data
* Focus on simplicity, clarity, and maintainability

---

## 📌 Future Improvements

* JWT Authentication
* Pagination for large datasets
* Category-wise analytics
* Monthly/weekly trends
* API documentation (Swagger)
* Unit and integration testing

---

## 📸 Sample Response

Example summary response:

```
{
  "totalIncome": 5000,
  "totalExpense": 2000,
  "netBalance": 3000
}
```

---

## 👨‍💻 Author

**Pranay Raj**

* GitHub: https://github.com/Pranayraj776
* LinkedIn: https://www.linkedin.com/in/pranayraj776

---
