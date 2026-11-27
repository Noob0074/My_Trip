# myTrip 🌍

A full-stack travel and accommodation listing web application inspired by Airbnb. **myTrip** allows users to explore unique places to stay, create and manage their own property listings, and share their experiences through reviews.

## ✨ Features

- 🔐 User authentication and authorization
- 🏡 Create, edit, and delete property listings
- 🌍 Location-based listings with interactive maps
- 🔍 Explore and filter listings by category
- ⭐ Add and delete reviews
- 👤 User profile pages
- 📸 Upload and manage listing images
- 🗺️ Map integration with Mapbox
- 📱 Responsive UI built with Bootstrap
- 🔒 Protected routes and ownership-based authorization

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- EJS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- Passport.js
- Express Session
- Connect-Mongo

### Services & Tools
- Cloudinary – Image storage
- Mapbox – Geocoding and maps
- Git & GitHub – Version control

## 🚀 Getting Started

### Prerequisites
- Node.js
- MongoDB Atlas account
- Cloudinary account
- Mapbox account

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/myTrip.git
```

**2. Navigate to the project folder**

```bash
cd myTrip
```

**3. Install dependencies**

```bash
npm install
```

**4. Create a `.env` file**

Add your environment variables:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
MAP_TOKEN=your_mapbox_token
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

**5. Start the application**

```bash
node app.js
```

Or, if your `package.json` contains a start script:

```bash
npm start
```

**6. Open in your browser**

http://localhost:8080

## 🔐 Security

- Password authentication using Passport.js
- Session-based authentication
- Protected routes for authenticated users
- Authorization for listing owners
- Review ownership verification
- Environment variables for sensitive credentials

## 🔮 Future Improvements

- Booking system
- Wishlist functionality
- Payment integration
- Advanced search
- Email verification
- Improved user dashboard

---

⭐ If you like myTrip, consider giving the repository a star!
