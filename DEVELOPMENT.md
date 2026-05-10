# 🚀 Development Guide

## 📋 Quick Start

```bash
# 1. Install dependencies
cd server && npm install
cd ../client && npm install

# 2. Setup environment variables
cp server/.env.example server/.env
cp client/.env.example client/.env

# 3. Update .env files with your credentials
# (See README.md for detailed setup)

# 4. Start development servers
# Terminal 1:
cd server && npm run dev

# Terminal 2:
cd client && npm run dev
```

---

## 🛠️ Project Architecture

### Frontend (React + Vite)
- **Port**: 5173 (or 5174, 5175 if busy)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with Glassmorphism
- **Editor**: Monaco Editor
- **State**: React Context API (AuthContext)

### Backend (Express + MongoDB)
- **Port**: 5000
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **AI**: Google Gemini API
- **Auth**: JWT + Google OAuth
- **Password**: bcryptjs

---

## 📂 File Structure Details

### Frontend Structure

```
client/src/
├── components/
│   ├── CodeEditor.jsx        # Monaco editor wrapper
│   ├── OutputPanel.jsx       # Result display
│   ├── LanguageSelector.jsx  # Dropdown for languages
│   ├── HistoryList.jsx       # History sidebar
│   ├── Navbar.jsx            # Top navigation
│   └── ProtectedRoute.jsx    # Auth guard
│
├── pages/
│   ├── HomePage.jsx          # Main editor
│   ├── LoginPage.jsx         # Auth
│   └── HistoryPage.jsx       # Operation history
│
├── services/
│   ├── api.js                # Axios instance + interceptors
│   ├── authService.js        # Auth API calls
│   ├── codeService.js        # Translate, analyze, etc.
│   └── historyService.js     # History API calls
│
├── context/
│   └── AuthContext.jsx       # User + auth state
│
├── constants/
│   └── languages.js          # Supported languages
│
├── styles/
│   ├── home.css              # Main page styles
│   ├── login.css             # Login page styles
│   ├── history.css           # History page styles
│   ├── output.css            # Output panel styles
│   └── index.css             # Global styles
│
├── App.jsx                   # Main app component
├── main.jsx                  # Entry point
└── index.css                 # Global styles
```

### Backend Structure

```
server/src/
├── config/
│   ├── db.config.js          # MongoDB connection
│   ├── google.config.js      # Google OAuth setup
│   └── gemini.config.js      # Gemini API setup
│
├── controllers/
│   ├── auth.controller.js    # Auth endpoints
│   ├── code.controller.js    # Code operation endpoints
│   └── history.controller.js # History endpoints
│
├── middleware/
│   ├── auth.middleware.js    # JWT verification
│   └── error.middleware.js   # Error handling
│
├── models/
│   ├── User.model.js         # User schema
│   └── History.model.js      # Operation history schema
│
├── routes/
│   ├── auth.routes.js        # Auth routes
│   ├── code.routes.js        # Code routes
│   ├── history.routes.js     # History routes
│   └── index.js              # Route aggregator
│
├── services/
│   ├── auth.service.js       # Auth logic
│   ├── translation.service.js# Translation logic
│   ├── complexity.service.js # Complexity analysis
│   ├── optimization.service.js# Code optimization
│   ├── explanation.service.js# Code explanation
│   ├── gemini.service.js     # Gemini AI wrapper
│   └── history.service.js    # History logic
│
├── utils/
│   ├── jwt.utils.js          # JWT token handling
│   └── prompts.utils.js      # AI prompts
│
├── app.js                    # Express app setup
└── server.js                 # Entry point
```

---

## 🎨 Styling System

### Design Principles
- **Color Scheme**: Pure black (#000000) & white (#ffffff)
- **Accents**: Subtle rgba() transparency
- **Font**: Google Sans (Roboto)
- **Effects**: Glassmorphism (backdrop blur)
- **Spacing**: Generous padding & margins
- **Corners**: Rounded 12px-20px

### Key CSS Classes

```css
/* Buttons */
.run-btn                /* Large action button */
.copy-btn              /* Secondary button */
.action-tab            /* Tab selection */
.clear-btn             /* Danger action */

/* Containers */
.panel                 /* Code/output panel */
.panel-header          /* Panel title bar */
.login-wrapper         /* Login form container */
.history-sidebar       /* History panel */

/* Form Elements */
.lang-select           /* Language dropdown */
.login-input           /* Text inputs */

/* States */
.active                /* Active state */
.disabled              /* Disabled state */
.loading               /* Loading state */
```

---

## 🔄 Data Flow

### Authentication Flow

```
User Login
    ↓
POST /api/auth/email-login
    ↓
Server: Hash password → Compare → Generate JWT
    ↓
Response: { token, user }
    ↓
Client: Store token → Set AuthContext
    ↓
Axios Interceptor: Add token to all requests
```

### Code Translation Flow

```
User writes code + selects language
    ↓
Click "Run"
    ↓
POST /api/code/translate (includes JWT)
    ↓
Auth Middleware: Verify token → Attach user
    ↓
Validation: Check inputs
    ↓
Translate Service: Build prompt → Call Gemini
    ↓
Response: { translatedCode, ... }
    ↓
History Service: Save to MongoDB (async)
    ↓
Response sent to client (history save happens in background)
```

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Register new account
- [ ] Login with email/password
- [ ] Login with Google
- [ ] Translate code between languages
- [ ] Analyze code complexity
- [ ] Optimize code
- [ ] Explain code
- [ ] Copy output
- [ ] View operation history
- [ ] Delete history item
- [ ] Clear all history
- [ ] Logout
- [ ] Try accessing protected routes without auth
- [ ] Verify CORS blocking is working

---

## 🐛 Debugging Tips

### Frontend Debugging

```javascript
// Enable debug logs
localStorage.setItem('debug', '*')

// Check auth context
console.log(useContext(AuthContext))

// Monitor API calls
// Open DevTools → Network tab → Monitor requests
```

### Backend Debugging

```bash
# Enable verbose logging
NODE_DEBUG=* npm run dev

# Check environment variables
console.log(process.env)

# Monitor database
# MongoDB Atlas → Collections → View documents
```

---

## 📦 Environment Variables

### Server (.env)

```env
MONGODB_URI          # MongoDB connection string
PORT                 # Server port (default: 5000)
CLIENT_URLs          # Comma-separated frontend URLs
GOOGLE_CLIENT_ID     # OAuth client ID
GEMINI_API_KEY       # Gemini API key
JWT_SECRET           # Secret for JWT signing
JWT_EXPIRES_IN       # Token expiration time
```

### Client (.env)

```env
VITE_API_URL         # Backend API URL
VITE_GOOGLE_CLIENT_ID# OAuth client ID
```

---

## 🚀 Building for Production

### Frontend

```bash
cd client
npm run build        # Creates optimized dist/ folder
npm run preview      # Preview production build
```

### Backend

```bash
cd server
npm start            # Runs src/server.js
# Or deploy to hosting (Heroku, Railway, Vercel)
```

---

## 📚 Key Dependencies

### Frontend
- **react-router-dom** — Client-side routing
- **axios** — HTTP client
- **@monaco-editor/react** — Code editor
- **@react-oauth/google** — Google OAuth widget
- **react-hot-toast** — Notifications

### Backend
- **express** — Web framework
- **mongoose** — MongoDB ODM
- **@google/genai** — Gemini API
- **google-auth-library** — OAuth verification
- **jsonwebtoken** — JWT handling
- **bcryptjs** — Password hashing
- **cors** — Cross-origin support

---

## 🤝 Contributing

When adding features:

1. Create a new branch: `git checkout -b feature/feature-name`
2. Follow existing code style
3. Test thoroughly
4. Commit with clear messages
5. Push and create Pull Request

---

## 📝 Notes

- **Never commit `.env` files** — Use `.env.example`
- **Keep secrets secure** — Rotate JWT_SECRET in production
- **Test on multiple browsers** — Chrome, Firefox, Safari, Edge
- **Monitor API rate limits** — Gemini has quotas
- **Keep dependencies updated** — Run `npm audit fix` regularly

---

**Happy coding! 🎉**
