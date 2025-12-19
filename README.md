# Loyalty Rewards Application

A full-stack MERN (MongoDB, Express, React, Node.js) application for a loyalty rewards system. Users can earn points, redeem rewards, and refer friends to earn bonus points.

## 🚀 Features

-   **User Authentication**: Secure Login and Registration with JWT.
-   **Dashboard**: View points balance, tier status (Bronze/Silver/Gold), and transaction history.
-   **Earn Points**: Simulate earning points for transactions.
-   **Redeem Rewards**: Browse and redeem available rewards using points.
-   **Referral System**: Unique referral codes for users. Bonus points for both referrer and referee.
-   **Tier System**: Automatic tier upgrades based on points balance.
-   **Responsive UI**: Built with React and Tailwind CSS.

## 🛠️ Tech Stack

-   **Frontend**: React, Vite, Tailwind CSS, Axios, React Router.
-   **Backend**: Node.js, Express.js.
-   **Database**: MongoDB (with Mongoose).
-   **Authentication**: JSON Web Tokens (JWT), Bcrypt.js.

## 📂 Folder Structure

```
LoyaltyReward/
├── backend/                # Node.js/Express Backend
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Auth middleware
│   ├── models/             # Mongoose models (User, Transaction, Reward)
│   ├── routes/             # API routes
│   ├── server.js           # Entry point
│   └── .env                # Environment variables
└── frontend/               # React Frontend
    ├── src/
    │   ├── components/     # Reusable components (Navbar, AuthForm)
    │   ├── pages/          # Page components (Login, Dashboard, Rewards)
    │   ├── utils/          # API helper
    │   └── App.jsx         # Main App component
```

## ⚙️ Setup Instructions

### Prerequisites
-   Node.js installed.
-   MongoDB connection string (or local MongoDB).

### 1. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` directory:
    ```env
    PORT=5001
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret_key
    ```
4.  Seed the database with initial rewards:
    ```bash
    node seedRewards.js
    ```
5.  Start the server:
    ```bash
    node server.js
    ```
    The server will run on `http://localhost:5001`.

### 2. Frontend Setup

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## 📡 API Endpoints

### Authentication
-   `POST /api/auth/register`: Register a new user.
-   `POST /api/auth/login`: Login user.
-   `GET /api/auth/me`: Get current user profile.

### Transactions (Points)
-   `POST /api/points/earn`: Earn points.
-   `POST /api/points/redeem`: Redeem points (manual).
-   `GET /api/points/history`: Get transaction history.

### Rewards
-   `GET /api/rewards`: List all rewards.
-   `POST /api/rewards/:id/redeem`: Redeem a specific reward.

## 📝 Exam Notes

-   **Code Quality**: The code follows MVC architecture in the backend and component-based architecture in the frontend.
-   **Security**: Passwords are hashed, and API routes are protected with JWT.
-   **Scalability**: Database interactions use Mongoose sessions for atomicity where critical (e.g., points updates).
