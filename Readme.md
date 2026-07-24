# 🏡 Real Estate Platform

A full-stack Real Estate Management Platform built using the MERN stack. The platform allows buyers to browse properties, sellers to manage property listings, and administrators to oversee users, properties, and seller requests through dedicated dashboards.

---

## 🚀 Features

### 👤 Authentication
- User Registration & Login
- JWT Authentication
- Email Verification
- Forgot Password & Reset Password
- Role-based Access Control (Buyer, Seller, Admin)

### 🏠 Buyer Features
- Browse all properties
- View property details
- Wishlist management
- Send inquiries to sellers
- User profile management
- Chat with sellers

### 🏢 Seller Features
- Seller Dashboard
- Add new properties
- Edit existing properties
- Delete properties
- View property inquiries
- Pending approval status

### 🛠 Admin Features
- Admin Dashboard
- Manage users
- Approve seller requests
- Manage all properties
- View inquiries
- Manage contact messages

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- Context API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- Cloudinary
- Brevo Email API

---

## 📁 Project Structure

```
Real-Estate-Platform/
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/Shubh050704/Real-Estate-Platform.git
```

Move into the project

```bash
cd Real-Estate-Platform
```

---

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

---

## Frontend Setup

Open another terminal

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=

MONGO_URI=

JWT_SECRET=

BREVO_API_KEY=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

---

## 📸 Screenshots

You can add screenshots here once the application is deployed.

Example:

- Landing Page
- Property Listing
- Property Details
- Seller Dashboard
- Admin Dashboard

---

## Future Improvements

- Payment Gateway Integration
- Property Reviews & Ratings
- Google Maps Integration
- Advanced Property Search & Filters
- Property Recommendation System
- Real-time Notifications
- Image Optimization
- Dark Mode

---

## Learning Outcomes

This project helped me gain hands-on experience with:

- Building a full-stack MERN application
- JWT Authentication & Authorization
- REST API Development
- MongoDB & Mongoose
- Cloudinary Image Upload
- Role-based Access Control
- Email Verification & Password Reset
- React Context API
- Protected Routes
- Git & GitHub Workflow

---

## Author

**Shubh Pandey**

GitHub: https://github.com/Shubh050704

---

## License

This project is created for educational and portfolio purposes.