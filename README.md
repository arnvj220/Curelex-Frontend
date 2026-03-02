# Curelex — Healthcare Platform Frontend

A professional, responsive healthcare platform built with **Vite + React + Tailwind CSS**.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### 3. Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
Curelex/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Sticky responsive navbar
│   │   └── Footer.jsx         # Site footer
│   ├── pages/
│   │   ├── HomePage.jsx       # Full homepage (Hero, About, Services, Partners, Contact)
│   │   ├── LoginPage.jsx      # Dual login selection (Patient / Doctor)
│   │   ├── PatientSignUp.jsx  # 3-step patient registration
│   │   ├── PatientSignIn.jsx  # Patient login
│   │   ├── PatientDashboard.jsx # Full patient dashboard with timeline
│   │   └── DoctorSignUp.jsx   # 3-step doctor registration with file upload
│   ├── App.jsx                # Router + auth state
│   ├── index.css              # Tailwind + custom styles
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## 🗂 Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | HomePage | Full homepage |
| `/login` | LoginPage | Choose Patient or Doctor |
| `/patient/signup` | PatientSignUp | Multi-step patient registration |
| `/patient/signin` | PatientSignIn | Patient login |
| `/patient/dashboard` | PatientDashboard | Protected dashboard |
| `/doctor/signup` | DoctorSignUp | Doctor registration with file uploads |

---

## ✨ Features

### Homepage
- 🎯 Hero section with animated health dashboard mockup
- 📖 About Us with vision, mission & service overview
- 🏥 6-feature services grid
- 🤝 Supported By section (IIIT Allahabad, SIC United University, AIT)
- 📬 Contact section with form, Google Maps embed, and social links

### Authentication
- **Patient**: 3-step sign-up, sign-in with forgot password, protected dashboard
- **Doctor**: 3-step registration with file uploads, admin approval workflow

### Patient Dashboard
- Summary cards (symptoms, prescriptions, follow-ups)
- Medical history **timeline**
- Current symptoms with severity badges
- Past prescriptions with medicines list
- Follow-up history + current appointment status
- Responsive sidebar navigation

---

## 🔌 Backend Integration

On every registration, the frontend calls:
```
POST /api/notify-registration
Content-Type: application/json (patient) | multipart/form-data (doctor)
```

The backend should send a structured email to the company's official email ID.

---

## 🎨 Design System

- **Colors**: Green (#16a34a primary) + White
- **Fonts**: Playfair Display (headings) + DM Sans (body)
- **Theme**: Professional medical — clean, trustworthy, accessible

---

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.22.0",
  "lucide-react": "^0.263.1",
  "tailwindcss": "^3.4.1"
}
```
