# AI Health Assistant 🚀

A comprehensive **full-stack AI-powered health management platform** built with modern web technologies. Combines symptom checking, AI chatbot, health scoring, mental health tracking, diet planning, e-pharmacy, and appointment booking in a beautiful, responsive interface.

[![Health Assistant Demo](https://via.placeholder.com/1200x600/4F46E5/FFFFFF?text=AI+Health+Assistant)](https://ai-health-assistant.vercel.app) *(Live Demo)*

## 🌟 Key Features

| Feature | Description |
|---------|-------------|
| **Symptom Checker** | Voice-enabled symptom selector + AI diagnosis with match % + pharmacy links |
| **AI Chatbot** | Rule-based health advice (fever/stress/headache) + category responses |
| **Health Score** | Weighted calculator (BMI/sleep/exercise/stress/mood) + personalized tips |
| **Dashboard** | Health metrics cards, QR scanner, mood prediction, risk assessment |
| **Mental Health** | Mood/energy/stress tracking with charts |
| **Diet Planner** | Personalized meal suggestions |
| **Pharmacy** | Medicine cart + orders with auth |
| **Appointments** | Doctor booking form |
| **Auth System** | Login/Signup + protected routes |

## 📱 Basic Layout & Navigation

```
HealthHub (Gradient Sidebar w/ Icons)
├── 🏠 Dashboard (Cards: Health Score, Mood, Recommendations, Risk)
├── 🩺 Symptom Checker (Search/Voice → Conditions/Meds)
├── 🧠 Mental Health (Mood Chart)
├── 💬 AI Chatbot (ChatUI + Quick Questions)
├── 📊 Health Score (Calculator + Tips)
├── 🍎 Diet Planner
├── 🛒 Pharmacy (Cart/Orders)
├── 📅 Book Appointment
├── ℹ️ About
└── 🚪 Logout/Emergency
```

- **Responsive**: Mobile hamburger → Desktop fixed sidebar
- **Protected**: All pages require mock auth (login/signup)
- **Animations**: Framer Motion (hover/scroll effects)
- **Background**: Sparkle + Gradients + Blur effects

## 🛠 Tech Stack

### Frontend
```
React 18 + Vite + Tailwind CSS + React Router + Framer Motion + Chart.js + Axios
```
- **Port**: 5173 (`npm run dev`)
- **Build**: `npm run build`

### Backend
```
Node.js + Express + MongoDB (Mongoose) + CORS + JWT/Bcrypt (auth)
```
- **APIs**: `/api/symptoms`, `/api/chatbot`, `/api/healthscore`, `/api/auth/cart/order`
- **Port**: 5001 (env PORT || 5001)
- **Data**: symptom-disease.json (fallback)

### Tools
- **Ngrok**: Tunnel port 3000 for public access
- **QR Scanner**: Component for mobile linking

## 🚀 Quick Start (Windows)

### 1. Backend
```cmd
cd backend
npm install
npm start
```
*→ http://localhost:5001/api/health*

### 2. Frontend (New Terminal)
```cmd
cd frontend
npm install
npm run dev
```
*→ http://localhost:5173*

### 3. Ngrok (Optional Public URL)
```
tools/ngrok.exe http 5173
```

**Batch Scripts Ready**: `start-backend.bat`, `start-frontend.bat`, `start-ngrok.bat`

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/symptoms/symptoms` | All symptoms |
| POST | `/api/symptoms/check` | Diagnose symptoms |
| POST | `/api/chatbot/message` | AI response |
| POST | `/api/healthscore/calculate` | Score + factors |
| GET | `/api/healthscore/tips` | Category tips |
| `/api/auth/*` | User auth |
| `/api/cart/*` | Pharmacy cart |
| `/api/order/*` | Orders |

## ✅ Pros
- **Modern UI/UX**: Stunning gradients, animations, responsive design
- **Full-Stack Ready**: Auth, DB models, APIs working
- **AI Features**: Symptom AI, Chatbot rules, Score algo
- **Voice Support**: Symptom checker speech-to-text
- **E-commerce**: Pharmacy integration
- **Charts/QR**: Advanced components
- **Fast**: Vite + optimized Tailwind

## ❌ Cons
- **Mock Auth**: No real JWT/backend login (frontend state only)
- **Rule-Based AI**: Chatbot/symptoms not true ML (JSON/rules)
- **No Real DB Data**: Symptom fallback in frontend if API down
- **Incomplete Pages**: Diet/Mental partial impl
- **No Tests**: Unit/E2E missing
- **Hardcoded**: Ports/DB config could be .env better
- **Disclaimer Needed**: Medical advice warnings inline

## 💡 Key Factors to Make Better

### 1. **AI/ML Upgrade** (High Impact)
```
- Integrate OpenAI/Groq for real chatbot/symptom analysis
- ML model for health score prediction
- NLP for voice symptom extraction
```

### 2. **Real Backend Auth/DB**
```
- Implement JWT + MongoDB users
- Persist carts/orders/symptom history
- Add doctor profiles/availability
```

### 3. **Mobile/PWA**
```
- Service Worker + Manifest
- Capacitor for iOS/Android
- Push notifications for reminders
```

### 4. **Data & Integrations**
```
- Real medical APIs (Symptomate, WebMD)
- Wearables (Fitbit/Apple Health)
- Telemedicine (Zoom/Video)
- Payment (Stripe for pharmacy)
```

### 5. **Advanced Features**
```
- Personalization: User profiles/health history
- Analytics: Usage dashboard
- Multi-language
- Offline mode
- AR symptom scanner
```

### 6. **Production Ready**
```
- Docker compose
- CI/CD (GitHub Actions)
- Monitoring (Sentry)
- Security audit
- HIPAA compliance
```

### 7. **Performance/SEO**
```
- SSR (Next.js migration)
- Image optimization
- Lazy loading + Skeleton screens
- Lighthouse 100/100
```

## 📄 License & Disclaimer
**Demo Only** - Not medical advice. Consult professionals. Built with ❤️ by AI-Health team.

## 🤝 Contributing
1. Fork → Clone → Install
2. `npm run dev` both frontend/backend
3. PR to `main`

**Star this repo!** 🌟

---

*Updated: Comprehensive analysis complete. Ready for production enhancements.*

