# 🎮 Gaming Club Application

A comprehensive gaming center management system with separate interfaces for administrators and members.

## 🌟 Features

### 🏠 Homepage
- **Modern Landing Page**: Beautiful, responsive homepage with animated elements
- **Dual Login System**: Separate login options for members and administrators
- **Registration**: Easy signup process for both user types
- **Feature Showcase**: Highlights key application features

### 👤 Member Features
- **Member Portal**: Dedicated dashboard for gaming members
- **Balance Management**: View current balance and transaction history
- **Game Library**: Browse and play available games
- **Recharge System**: Easy balance top-up with multiple payment options
- **Transaction History**: Track all gaming activities and recharges

### 🔧 Admin Features
- **Admin Dashboard**: Comprehensive management panel
- **Game Management**: Add, edit, and manage game library
- **Member Management**: View and manage member accounts
- **Transaction Monitoring**: Track all system transactions
- **Analytics**: View daily collections and revenue metrics

### 🎮 Gaming System
- **Game Library**: Extensive collection of games with pricing
- **Balance Integration**: Seamless payment processing for games
- **Real-time Updates**: Instant balance updates after transactions
- **Game Categories**: Organized game listings with descriptions

## 🚀 Technology Stack

### Backend (NIED)
- **Java 17**: Modern Java development
- **Spring Boot 3.5.5**: Enterprise-grade framework
- **MongoDB**: NoSQL database for flexible data storage
- **Spring Security**: JWT-based authentication
- **Maven**: Dependency management and build tool

### Frontend (React)
- **React 19.1.1**: Latest React with modern features
- **React Router 7.9.1**: Client-side routing
- **Axios**: HTTP client for API communication
- **Vite**: Fast build tool and development server
- **CSS3**: Modern styling with gradients and animations

## 📁 Project Structure

```
GamingClub_app-main/
├── Frontend/
│   └── gamingclub-app/
│       ├── src/
│       │   ├── components/
│       │   │   ├── HomePage.jsx          # Landing page
│       │   │   ├── LoginPage.jsx         # Authentication
│       │   │   ├── Dashboard.jsx         # Main dashboard
│       │   │   ├── GamesPage.jsx         # Game management/play
│       │   │   ├── RechargeModal.jsx     # Balance recharge
│       │   │   └── Navbar.jsx            # Navigation
│       │   ├── styles/
│       │   │   ├── HomePage.css
│       │   │   ├── LoginPage.css
│       │   │   ├── Dashboard.css
│       │   │   ├── GamesPage.css
│       │   │   ├── RechargeModal.css
│       │   │   └── Navbar.css
│       │   └── App.jsx                   # Main application
│       └── package.json
└── NIED/
    └── src/main/java/com/NIED/
        ├── controller/                   # REST API endpoints
        ├── model/                        # Data models
        ├── repository/                   # Data access layer
        ├── service/                      # Business logic
        └── security/                     # Authentication & authorization
```

## 🛠️ Installation & Setup

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- MongoDB (local or cloud)
- Maven 3.6 or higher

### Backend Setup
1. Navigate to the NIED directory:
   ```bash
   cd NIED
   ```

2. Update database configuration in `src/main/resources/application.properties`:
   ```properties
   spring.data.mongodb.uri=your_mongodb_connection_string
   server.port=8080
   ```

3. Build and run the backend:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd Frontend/gamingclub-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 🔐 Authentication

### Member Authentication
- **Login**: Phone number-based authentication
- **Registration**: Name and phone number required
- **Session**: JWT token stored in localStorage

### Admin Authentication
- **Login**: Username and password
- **Registration**: Admin credentials required
- **Security**: Password hashing with BCrypt

## 📱 User Interfaces

### Member Interface
- **Dashboard**: Balance overview and quick actions
- **Games**: Browse and play available games
- **Recharge**: Top up balance with multiple options
- **History**: View transaction and gaming history

### Admin Interface
- **Dashboard**: System overview and analytics
- **Games Management**: Add and manage game library
- **Member Management**: View and manage members
- **Transactions**: Monitor all system activities

## 🎯 Key Features

### Recharge System
- **Quick Amounts**: Predefined recharge amounts ($10, $25, $50, $100, $200, $500)
- **Custom Amounts**: Enter any amount up to $1000
- **Real-time Updates**: Instant balance updates
- **Transaction Tracking**: All recharges are logged

### Game Management
- **Admin Controls**: Add new games with name, price, and description
- **Member Access**: Browse and play games based on balance
- **Pricing**: Flexible pricing system for different games
- **Categories**: Organized game library

### Responsive Design
- **Mobile-First**: Optimized for all device sizes
- **Modern UI**: Beautiful gradients and animations
- **Accessibility**: User-friendly interface design
- **Performance**: Fast loading and smooth interactions

## 🔧 API Endpoints

### Member Endpoints
- `POST /api/members/register` - Register new member
- `POST /api/members/login` - Member login
- `GET /api/members/{id}` - Get member details
- `PUT /api/members/{id}/update-balance` - Update member balance

### Admin Endpoints
- `POST /api/admin/register` - Register admin
- `POST /api/admin/login` - Admin login

### Game Endpoints
- `POST /api/games` - Create new game (Admin)
- `GET /api/games` - Get all games
- `GET /api/games/{id}` - Get specific game

## 🚀 Getting Started

1. **Clone the repository**
2. **Set up MongoDB** (local or cloud)
3. **Configure database connection** in application.properties
4. **Start the backend** server (port 8080)
5. **Start the frontend** development server (port 5173)
6. **Open browser** and navigate to `http://localhost:5173`

## 🎮 Usage

### For Members
1. Visit the homepage
2. Click "Member Login" or "Sign Up"
3. Register with your name and phone number
4. Access your dashboard to view balance
5. Browse games and play using your balance
6. Recharge when needed

### For Administrators
1. Visit the homepage
2. Click "Admin Login" or "Sign Up"
3. Register with admin credentials
4. Access admin dashboard
5. Manage games, members, and view analytics

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: BCrypt encryption for passwords
- **CORS Configuration**: Proper cross-origin resource sharing
- **Input Validation**: Server-side validation for all inputs
- **Error Handling**: Comprehensive error management

## 📊 Database Schema

### Member Collection
```json
{
  "id": "string",
  "name": "string",
  "phone": "string (unique)",
  "balance": "number"
}
```

### Admin Collection
```json
{
  "id": "string",
  "username": "string (unique)",
  "password": "string (hashed)"
}
```

### Game Collection
```json
{
  "id": "string",
  "name": "string",
  "price": "number",
  "description": "string"
}
```

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Gradient Backgrounds**: Beautiful color schemes
- **Smooth Animations**: Engaging user interactions
- **Responsive Layout**: Works on all devices
- **Intuitive Navigation**: Easy-to-use interface
- **Loading States**: Visual feedback for operations
- **Modal Dialogs**: Clean popup interfaces

## 🚀 Future Enhancements

- **Payment Integration**: Real payment gateway integration
- **Game Categories**: Organize games by type/genre
- **Leaderboards**: Gaming achievements and rankings
- **Notifications**: Real-time updates and alerts
- **Analytics Dashboard**: Advanced reporting features
- **Multi-language Support**: Internationalization
- **Mobile App**: Native mobile applications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**🎮 Enjoy your gaming experience with Gaming Club! 🎮**