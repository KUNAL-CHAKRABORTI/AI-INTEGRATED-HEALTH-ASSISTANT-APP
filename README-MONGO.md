# MongoDB Setup & Troubleshooting Guide 🗄️

Complete guide for **MongoDB connection** in AI Health Assistant backend. Covers failures, fixes, and reconnection steps.

## 🔍 ALL MongoDB Code Files (Complete Reference)

### 1. Connection (`backend/config/db.js`)
```js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
```
**Called**: `server.js`

### 2. Models

**User (`backend/models/User.js`)**
```js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, minlength: 6, select: false }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

**Cart (`backend/models/Cart.js`)**
```js
const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{
    productName: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Cart', cartSchema);
```

**Order (`backend/models/Order.js`)**
```js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{ productName: String, price: Number, quantity: Number }],
  totalPrice: { type: Number, required: true },
  orderStatus: { type: String, enum: ['pending','confirmed','shipped','delivered','cancelled'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
```

### 3. Auth Middleware (`backend/middleware/auth.js`)
```js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'No token' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Token failed' });
  }
};
```

### 4. Auth Routes (`backend/routes/authRoutes.js`) - Uses User Model
```js
// POST /api/auth/signup - Creates User + JWT
// POST /api/auth/login - User.findOne + matchPassword
// Full code in file
```


**Test Script**: `backend/test-insert.js` (inserts test User/Cart/Order)

## ❌ Common Failure Reasons

| Error | Cause | Fix |
|-------|-------|-----|
| `MONGO_URI undefined` | No `.env` or missing `MONGO_URI=` | Create `.env` (see below) |
| `Authentication failed` | Wrong Atlas username/password | Reset Atlas DB user |
| `ENOTFOUND / connect ECONNREFUSED` | Invalid cluster URL / Network | Check Atlas network access |
| `MongooseServerSelectionError` | IP not whitelisted / Paused cluster | Add `0.0.0.0/0` to Atlas Network |
| `Too many connections` | Max pool exceeded | Add `?retryWrites=true&w=majority` |
| `process.exit(1)` | Server crashes on connect fail | Fix URI first |

## 📋 Step-by-Step Fix & Reconnect (TESTED - CURRENT STATUS)

### ❌ CURRENT DIAGNOSIS (Live Check):
- ✅ `backend/config/db.js` correct
- ❌ **No `backend/.env`** → MONGO_URI=undefined 
- ❌ `node test-insert.js` fails (no URI)
- Backend will **crash** on `npm start`

### 1. **IMMEDIATE FIX: Create backend/.env** 
```
**Windows CMD (in backend/):**
echo MONGO_URI=your_mongo_atlas_uri_here > .env
echo PORT=5001 >> .env
echo JWT_SECRET=supersecretkey >> .env
```

**Get FREE Atlas URI:**
1. https://cloud.mongodb.com → New Cluster (Free M0)
2. Create User + Add IP 0.0.0.0/0
3. Copy: `mongodb+srv://user:pass@cluster0.abcde.mongodb.net/healthassistant`

**Never commit `.env`** - Add to `.gitignore`

### 2. **Get New MongoDB Atlas URI**
```
1. Sign up: https://cloud.mongodb.com
2. Create Free Cluster (M0 Sandbox)
3. Create DB User: Network Access → Username/Pass
4. Network Access → Add IP: 0.0.0.0/0 (Allow All - Dev Only)
5. Connect → Drivers → Copy Connection String
6. Replace `<username>`, `<password>`, DB name: `healthassistant`
```

**Example URI**:
```
mongodb+srv://myuser:mypass@cluster0.abcde.mongodb.net/healthassistant?retryWrites=true&w=majority
```

### 3. **Test Connection**
```bash
cd backend
node test-insert.js
```
**Success**: `Connected to MongoDB Atlas` + `User/Cart/Order saved`
**Fail**: Check error → Fix URI/IP

### 4. **Run Backend**
```bash
cd backend
npm start
```
**Success**: `Server running on http://localhost:5001` + `MongoDB Connected: cluster0.xxxxx.mongodb.net`

### 5. **Verify API**
```bash
curl http://localhost:5001/api/health
```
**Response**: `{"status":"ok","message":"AI Health Assistant API is running with MongoDB"}`

## 🛠 Advanced Troubleshooting

### Network/Firewall Issues
```
# Test connectivity
npx mongo-connect mongodb+srv://user:pass@cluster...

# Windows Firewall → Allow Node.js
# VPN/Proxy → Disable for Atlas
```

### Mongoose Options (Update `db.js`)
```js
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
});
```

### Local MongoDB (Alternative)
```
# Install MongoDB Community
# Run: mongod
MONGO_URI=mongodb://localhost:27017/healthassistant
```

### Atlas Cluster Issues
```
1. Resume paused cluster (Free tier pauses after inactivity)
2. Upgrade to M2/M5 if limits hit
3. Check Atlas logs: Clusters → Logs
```

## 🔄 Reconnection Steps (If Crashes)
1. Kill Node processes: `taskkill /IM node.exe /F`
2. Verify `.env` URI
3. `node test-insert.js`
4. `npm start`

## 📊 Models Created
- **User**: name, email, password (bcrypt)
- **Cart**: userId, products[]
- **Order**: userId, products[], totalPrice

## 🚀 Production Tips
```
# Use secrets manager (not .env)
# Connection pooling
# Read Replicas
# Backup automation
# Monitoring (Atlas Charts)
```

**Status**: Ready to connect! Run `node test-insert.js` first.

---
*Created for AI Health Assistant troubleshooting*

