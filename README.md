# 🚚 Last Mile Delivery Tracker

A full-stack **Last Mile Delivery Management System** built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**.

The application helps businesses manage delivery orders, assign delivery agents, update delivery status, and monitor orders through a tracking dashboard with map integration.

---

## 📌 Project Overview

The Last Mile Delivery Tracker is designed to simplify the management of delivery operations.

The system allows users to:

* Create new delivery orders
* Store order information in MongoDB
* View all delivery orders
* Assign delivery agents
* Update delivery status
* Monitor orders with automatic refresh
* Display pickup and delivery locations on a map
* Track the progress of deliveries through different statuses

---

## ✨ Features

### 📦 Order Management

* Create a new delivery order
* Enter customer name
* Enter pickup location
* Enter delivery location
* Store order details in MongoDB
* View all available orders

### 👨‍💼 Delivery Agent Management

* Assign a delivery agent to an order
* Display the assigned agent
* Update agent assignment when required

### 📊 Order Status Tracking

Orders can move through different stages:

```text
Pending
   ↓
Picked
   ↓
In Transit
   ↓
Delivered
```

The dashboard displays the current status of every order using colored status badges.

### 🔄 Automatic Order Refresh

The frontend automatically fetches updated order information periodically, allowing the dashboard to reflect changes without manually refreshing the browser.

### 🗺️ Map Integration

Google Maps integration is included to visualize:

* Pickup location
* Delivery location
* Delivery route information

### 🗄️ MongoDB Database

MongoDB Atlas is used to store:

* User information
* Order information
* Delivery status
* Assigned delivery agents
* Tracking-related information

---

## 🛠️ Technologies Used

### Frontend

* React.js
* JavaScript
* HTML
* CSS
* Axios
* Google Maps API

### Backend

* Node.js
* Express.js
* REST API
* CORS
* dotenv

### Database

* MongoDB
* MongoDB Atlas
* Mongoose

### Development Tools

* Visual Studio Code
* Postman
* Git
* GitHub
* Nodemon

---

## 📁 Project Structure

```text
Last-Mile-Delivery-Tracker/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── OrderForm.js
│   │   │   ├── OrdersList.js
│   │   │   └── MapView.js
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   │
│   └── package.json
│
├── server/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── orderController.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── app.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |

### Orders

| Method | Endpoint                   | Description              |
| ------ | -------------------------- | ------------------------ |
| POST   | `/api/orders`              | Create a new order       |
| GET    | `/api/orders`              | Get all orders           |
| PUT    | `/api/orders/:id/status`   | Update order status      |
| PUT    | `/api/orders/:id/assign`   | Assign delivery agent    |
| PUT    | `/api/orders/:id/location` | Update delivery location |

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/last-mile-delivery-system.git
```

Move into the project:

```bash
cd last-mile-delivery-system
```

---

### 2. Setup Backend

Go to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The server will run on:

```text
http://localhost:5000
```

---

### 3. Setup Frontend

Open another terminal.

Go to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start React:

```bash
npm start
```

The frontend will run on:

```text
http://localhost:3000
```

---

## 🗺️ Google Maps Setup

To use the map functionality:

1. Create a project in Google Cloud Console.
2. Enable the **Maps JavaScript API**.
3. Create an API key.
4. Add the API key to `MapView.js`.

Example:

```javascript
<LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
```

For production, store the key in an environment variable instead of directly writing it in the source code.

---

## 🧪 Testing with Postman

The backend APIs can be tested using Postman.

### Create Order

```text
POST http://localhost:5000/api/orders
```

Example request:

```json
{
  "customerName": "Nandini Singh",
  "pickupLocation": "Delhi",
  "deliveryLocation": "Noida"
}
```

### Get Orders

```text
GET http://localhost:5000/api/orders
```

### Update Status

```text
PUT http://localhost:5000/api/orders/ORDER_ID/status
```

Body:

```json
{
  "status": "In Transit"
}
```

### Assign Delivery Agent

```text
PUT http://localhost:5000/api/orders/ORDER_ID/assign
```

Body:

```json
{
  "assignedTo": "Delivery Agent 1"
}
```

---

## 🔄 Order Workflow

```text
User
 │
 ▼
Create Order
 │
 ▼
MongoDB
 │
 ▼
Admin Dashboard
 │
 ├── Assign Delivery Agent
 │
 ├── Update Status
 │
 └── Track Delivery
 │
 ▼
Picked
 │
 ▼
In Transit
 │
 ▼
Delivered
```

---

## 🔐 Environment Variables

Do **not** upload sensitive credentials to GitHub.

Your `.env` file should be included in `.gitignore`.

Example:

```text
server/.env
client/.env
node_modules/
```

Never commit:

* MongoDB passwords
* API keys
* Google Maps keys
* JWT secrets
* Authentication credentials

---

## 🚀 Future Improvements

The project can be extended with:

* 🔐 JWT authentication and role-based access
* 👨‍💼 Admin dashboard
* 🚚 Dedicated delivery-agent dashboard
* 📍 Real-time GPS tracking
* 🔄 Socket.IO real-time communication
* 🗺️ Live moving delivery-agent marker
* 📱 Responsive mobile interface
* 🔔 Email/SMS delivery notifications
* 💳 Online payment integration
* 📊 Delivery analytics and reports
* ☁️ Cloud deployment

---

## 🎯 Learning Outcomes

Through this project, the following concepts are demonstrated:

* MERN Stack development
* REST API development
* CRUD operations
* MongoDB database integration
* React component development
* Axios API communication
* Express routing
* Mongoose models
* API testing using Postman
* Real-time-style dashboard updates
* Map integration
* Git and GitHub version control

---

## 👩‍💻 Author

**Nandini Singh**

GitHub: `https://github.com/nandini7348`

