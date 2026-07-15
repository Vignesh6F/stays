# Stayrelax - Hotel & Homestay Booking Web Application

A premium, full-stack travel booking application styled after Goibibo but branded as **Stayrelax**, built using **React (Vite)**, **Node.js (Express)**, and **MongoDB (Mongoose)**.

---

## Key Features

1.  **Vibrant Blue & Orange UI Theme**: A bright light-gray layout featuring Stayrelax's signature deep blue curved brand headers (`#094cb5` to `#1562df`) and active orange buttons (`#ff6f00`).
2.  **Stayrelax Logo**: Custom code-rendered logo matching the official design (`SR` badge + `Stayrelax` text).
3.  **Domestic/International Toggles**: Radio control selectors at the top of the search panel to switch between domestic and international searches.
4.  **Floating Search Engine Bar**: Search stays by location keywords, check-in date, check-out date, and capacity (guests & rooms selectors).
5.  **Stayrelax Cash Integration**: Special promo banners offering "Stayrelax Cash" reward points on new bookings (e.g. *Get 100 Stayrelax Cash on your first booking!*).
6.  **Horizontal Vacation Tabs**: Instantly filter seeded properties under categories: *Beach Vacations*, *Stay Like Royals*, *Mountains Calling*, *Weekend Getaways*, *Indian Pilgrimages*, and *Party Destinations*.
7.  **High-Fidelity Hotel Info Page**: Transition to a dedicated property details sub-view on card clicks, containing:
    *   **Blue Search Update Header**: Prefilled with active booking dates and guest numbers.
    *   **Hotel Title & Ratings**: Star ratings and custom map landmarks.
    *   **Photos Grid Layout**: One large cover picture and two stacked side pictures.
    *   **Sub-Navigation Tab Controls**: Switch tabs dynamically for Room Options, Amenities, Policies, and Guest Reviews.
    *   **Pricing Sidecard**: Displays capacity details, daily cost, tax breakdowns, and cancellation status rules.
8.  **Collision Protection Booking System**: Backend Express middleware validates that a property cannot be booked for overlapping time intervals on the same day.
9.  **JWT Authentication Overlay**: Public browsing enabled by default. Clicking booking CTAs or private pages triggers a modular Sign In/Register modal overlay.
10. **Admin Panel**: Protected administrator panel to add new rooms, delete rooms, and monitor all active system reservations.

---

## Prerequisites

Ensure you have the following installed on your system:
*   [Node.js](https://nodejs.org/) (v18+)
*   [MongoDB Daemon](https://www.mongodb.com/) (running on default port `27017`)

---

## Getting Started

### 1. Seed the Database
Populate the MongoDB collections with hotels, admin accounts, and default booking listings:
```bash
cd backend
npm run seed
```

### 2. Start the Backend Server
Start the Express server on port `5000`:
```bash
cd backend
npm start
```

### 3. Start the Frontend Server
Launch the Vite development server on port `5173`:
```bash
cd ../frontend
npm run dev
```

Visit the app in your browser at [http://localhost:5173/](http://localhost:5173/).

---

## Pre-configured Accounts

Use these credentials to log in or test administrative privileges:
*   **Standard Customer**:
    *   **Email**: `user@booking.com`
    *   **Password**: `user123`
    *   **Name**: Vignesh
*   **System Admin**:
    *   **Email**: `admin@booking.com`
    *   **Password**: `admin123`
    *   **Name**: Travel Admin
