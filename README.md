# 🍱 Food Waste Redistribution System

A full-stack web application connecting food donors with receivers, built with
**React**, **Node.js**, **Express**, and **MongoDB**.

---

## 📁 Folder Structure

```
project/
├── backend/
│   ├── models/
│   │   ├── Food.js          # Mongoose schema for food items
│   │   └── Request.js       # Mongoose schema for requests
│   ├── .env                 # Environment variables (MongoDB URI, PORT)
│   ├── package.json
│   └── server.js            # Express server with all REST APIs
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/
    │   │   ├── Home.js          # Home / Landing page
    │   │   ├── RoleSelection.js # Donor or Receiver selection
    │   │   ├── DonorPage.js     # Food donation form
    │   │   └── ReceiverPage.js  # Food list + Queue management
    │   ├── App.js               # Router setup
    │   ├── index.js             # React entry point
    │   └── index.css            # Global stylesheet
    └── package.json
```

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or above)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on port 27017)
- npm (comes with Node.js)

---

## 🚀 How to Run the Project

### Step 1 — Start MongoDB

Make sure MongoDB is running locally. Open a terminal and run:
```bash
mongod
```
Or start the MongoDB service from Windows Services.

---

### Step 2 — Start the Backend

Open a terminal and navigate to the backend folder:
```bash
cd project/backend
npm start
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running at http://localhost:5000
```

---

### Step 3 — Start the Frontend

Open a **second terminal** and navigate to the frontend folder:
```bash
cd project/frontend
npm start
```

The React app will open automatically at:
```
http://localhost:3000
```

---

## 🌐 REST API Endpoints

| Method | Endpoint       | Description                              |
|--------|----------------|------------------------------------------|
| POST   | `/addFood`     | Add a new food donation                  |
| GET    | `/getFood`     | Fetch all food items                     |
| POST   | `/requestFood` | Submit a food request (enqueue)          |
| GET    | `/getRequests` | Fetch all pending requests (FIFO order)  |
| DELETE | `/serveFirst`  | Serve and remove first request (dequeue) |

---

## 📦 Data Models

### Food Collection
```json
{
  "foodName": "Biryani",
  "quantity": 10,
  "expiry": "2024-12-31",
  "donorName": "Raj Hotel",
  "status": "available"
}
```

### Request Collection
```json
{
  "foodId": "<ObjectId>",
  "foodName": "Biryani",
  "receiverName": "John",
  "timestamp": "2024-12-01T10:00:00.000Z"
}
```

---

## 🧠 Queue (FIFO) Data Structure

- Requests are stored in MongoDB sorted by `timestamp` (ascending).
- The **oldest request** is always at position #1 — served first.
- **Serve First** deletes the oldest request from the database (equivalent to `queue.shift()`).
- The queue is visually displayed on the Receiver page with position numbers.

---

## 📄 Pages

| Route       | Page             | Description                              |
|-------------|------------------|------------------------------------------|
| `/`         | Home             | Landing page with overview               |
| `/role`     | Role Selection   | Choose Donor or Receiver                 |
| `/donor`    | Donor Page       | Form to add food donations               |
| `/receiver` | Receiver Page    | View food + request + manage queue       |
