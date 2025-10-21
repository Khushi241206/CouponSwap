# Coupon Swap Mobile App

A beautiful and functional mobile app prototype for buying, selling, and swapping discount coupons from top brands like Amazon, Myntra, Flipkart, Nykaa, etc.

## 🎨 Design Features

- **Beautiful UI**: Modern design with light pink and purple color theme
- **Smooth Animations**: Microinteractions and smooth transitions
- **Responsive Design**: Optimized for mobile devices
- **Intuitive Navigation**: Easy-to-use tab navigation

## 🚀 Features

### Authentication
- Login with email/mobile or Google
- Sign up with name, email, and password
- Forgot password functionality

### Dashboard
- Welcome header with user greeting
- Quick action buttons (Swap, Sell, Wallet)
- Best deals carousel with brand logos
- Search functionality
- Filter options (Newest, Highest Discount, Expiring Soon)
- User statistics and savings overview

### Coupons Management
- Available coupons with detailed information
- My coupons section
- Coupon cards with brand logos, codes, and descriptions
- Action buttons (Swap, Sell, Use Now, Buy Now)
- Price information and savings display

### Swap System
- Upload coupon for swapping
- Suggested swaps with match percentage
- Chat functionality for swap discussions
- Confirmation system

### Selling System
- Simple form to list coupons for sale
- Price suggestions based on discount percentage
- Terms and conditions
- Success confirmation

### Wallet & Rewards
- Wallet balance display
- Add money and withdraw functionality
- Reward points system
- Daily login bonus
- Transaction history
- Progress tracking for next reward level

### Profile Management
- User profile with avatar
- Edit profile functionality
- Change password
- Settings (Dark mode, Notifications, Help & Support)
- My coupons and transactions tabs

### Notifications
- Real-time notifications for swaps, deals, rewards
- Mark as read functionality
- Clear all notifications
- Different notification types with icons

## 🛠 Technical Stack

- **React Native**: Cross-platform mobile development
- **React Navigation**: Navigation between screens
- **React Native Paper**: UI components
- **React Native Vector Icons**: Icon library
- **React Native Linear Gradient**: Gradient backgrounds
- **React Native Animatable**: Smooth animations
- **React Native Reanimated**: Advanced animations

## 📱 Screens

1. **Login Screen** - Email/mobile login with Google option
2. **Signup Screen** - User registration
3. **Forgot Password Screen** - Password reset
4. **Dashboard** - Main home screen with deals and quick actions
5. **Coupons Screen** - Available and my coupons
6. **Swap Screen** - Upload and find swap matches
7. **Sell Screen** - List coupons for sale
8. **Wallet Screen** - Balance, rewards, and transactions
9. **Profile Screen** - User profile and settings
10. **Notifications Screen** - App notifications

## 🎨 Color Theme

- **Primary**: #E91E63 (Light Pink)
- **Secondary**: #9C27B0 (Purple)
- **Accent**: #FF4081 (Bright Pink)
- **Background**: #FCE4EC (Very Light Pink)
- **Success**: #4CAF50 (Green)
- **Warning**: #FF9800 (Orange)
- **Error**: #F44336 (Red)

## 🚀 Getting Started

### Prerequisites

- Node.js (>= 16)
- React Native CLI
- Android Studio (for Android)
- Xcode (for iOS)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd coupon-swap-app
```

2. Install dependencies
```bash
npm install
```

3. For iOS, install pods
```bash
cd ios && pod install && cd ..
```

4. Run the app
```bash
# For Android
npm run android

# For iOS
npm run ios
```

## 📱 App Flow

1. **Authentication Flow**
   - Login → Dashboard
   - Signup → Dashboard
   - Forgot Password → Login

2. **Main App Flow**
   - Dashboard → Coupon Details → Swap/Sell → Confirmation
   - Dashboard → Wallet → Add/Withdraw → Confirmation
   - Dashboard → Profile → Settings → Logout

3. **Coupon Management**
   - Browse Available Coupons → Buy/Swap
   - Upload Coupon → Swap/Sell
   - My Coupons → Use/Swap/Sell

## 🎯 Key Features Implemented

- ✅ Complete authentication system
- ✅ Beautiful dashboard with deals carousel
- ✅ Comprehensive coupon management
- ✅ Swap system with chat functionality
- ✅ Selling system with price suggestions
- ✅ Wallet with rewards and transactions
- ✅ Profile management with settings
- ✅ Notification system
- ✅ Responsive design with animations
- ✅ Modern UI with light pink/purple theme

## 🔧 Customization

The app is highly customizable:

- **Colors**: Update `src/styles/theme.js`
- **Fonts**: Modify font families in theme
- **Components**: Reusable components in `src/components/`
- **Screens**: Individual screen files in `src/screens/`
- **Navigation**: Update `src/navigation/MainTabNavigator.js`

## 📄 License

This project is for demonstration purposes. Feel free to use it as a starting point for your own coupon swap app.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@couponswap.com or create an issue in the repository.

---

**Note**: This is a prototype app with mock data. For production use, you would need to integrate with real backend services, payment gateways, and implement proper authentication.