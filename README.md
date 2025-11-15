# 🚀 BNPL AI – Smart Credit Limit Scoring Frontend  
AI-powered Buy-Now-Pay-Later Limit Checker • Modern UI • Fintech

---

## 🌟 Overview
**BNPL AI** is a modern, high-performance frontend application designed to provide users with **instant, AI-powered BNPL credit-limit evaluations**.

Users can:
- Register & log in  
- Request a BNPL credit amount  
- View AI-simulated approval/denial  
- See recommended safe limits  
- Enjoy smooth, gamified, animated UX  

This project is ideal for **MVPs, hackathons, fintech demos, and investor pitches**.

---

## 🧠 Key Features

### 🔐 Authentication & Onboarding
- Animated **login** & **register** modal  
- Full onboarding fields:  
  **Full name, Email/Phone, Password, Category, Age, Gender**  
- Tab switching with smooth Framer Motion transitions  
- Loading states after form submission  

### 🤖 AI-Simulated Credit Decision Modal
- Multi-step flow:
  1. Intro explanation  
  2. User enters requested amount  
  3. AI loading spinner (2 seconds)  
  4. Approval or rejection result  
- Rejected users get a **lower safe recommended limit**  
- Approved users see both requested & max available limit  

### 🎨 Premium UI/UX
- TailwindCSS + custom gradients  
- Framer Motion animations everywhere  
- Floating particles, glowing icons, layered effects  
- Fully responsive for mobile, tablet, desktop  

### 🧩 Modular Architecture
Organized into clean folders:
src/
├── layouts/
│   ├── Header.tsx
│   └── Footer.tsx
│
├── pages/
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── Benefits.tsx
│   ├── Gamification.tsx
│   ├── Insights.tsx
│   └── CallToAction.tsx
│
├── components/
│   ├── LoginModal.tsx
│   └── CreditCheckModal.tsx
│
├── types/
│   └── callToAction.type.ts
│
├── App.tsx
└── main.tsx


---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | **React + TypeScript** |
| Styling | **TailwindCSS** |
| Animations | **Framer Motion** |
| Icons | Lucide React & React Icons |
| State | React Hooks |
| Build Tool | Vite / CRA |

---

## 📂 Project Structure
src/
│
├── layouts/
│   ├── Header.tsx        
│   └── Footer.tsx        
│
├── pages/
│   ├── Hero.tsx          
│   ├── HowItWorks.tsx    
│   ├── Benefits.tsx      
│   ├── Gamification.tsx  
│   ├── Insights.tsx      
│   └── CallToAction.tsx  
│
├── components/
│   ├── LoginModal.tsx        
│   └── CreditCheckModal.tsx  
│
├── types/
│   └── callToAction.type.ts  
│
├── App.tsx                
└── main.tsx              

---

## ⚙️ Installation
```bash
git clone https://github.com/yourname/bnpl-frontend
cd bnpl-frontend
npm install
npm run dev
