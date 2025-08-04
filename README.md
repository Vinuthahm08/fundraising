#  Fundraising Intern Portal

A web-based platform built using **React**, **Firebase**, and optional **Express.js** to simulate a real-world fundraising dashboard. Users can log in, view personalized donation data, and refer others to earn rewards.

## Tech Stack
Frontend  = React, Tailwindcss         
 Auth      = Firebase Auth      
 Backend   = Express.js
 Database  = Firebase Firestore 

 ##  Features

-  Firebase Authentication (Login / Signup)
-  Personalized Dashboard with:
  - Logged-in user's name
  - Referral code
  - Amount raised
-  Donation Card with "Donate Now" button
-  Rewards Section based on milestones
-  Gallery Section for event snapshots
-  REST API simulation with Express 

## Setup Instructions

###  1. Clone the Repository

```bash
git clone https://github.com/your-username/fundraising-portal.git
cd fundraising-portal
```

###  2. Install Dependencies

```bash
npm install
```

##  Run the App

### Frontend (React)

```bash
npm start
```

The app will be available at `http://localhost:3000`.

###  Backend (Express)

```bash
cd backend
npm install
node server.js
```

API endpoint (example):  
`GET http://localhost:5000/api/userdata`



##  Gallery

Add your images to a folder like `src/assets` and display using a responsive image grid in `dashboard.js`.



##  Future Enhancements

- Add Stripe/Razorpay integration for real donations
- Admin panel to view donation analytics
- Leaderboard for top contributors
- Email notifications for referrals and milestones
