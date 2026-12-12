# RAJENDRA PHARMA
## AI-Powered Healthcare, Pharmacy & Doctor Appointment Ecosystem
**Tagline:** *"Your Healthcare, Just a Click Away."*

---

### 1. Overview
**RAJENDRA PHARMA** is a comprehensive, production-ready, cloud-managed healthcare ecosystem connecting patients, verified doctors, polyclinics, retail pharmacies, and diagnostic laboratories through one unified digital platform across Odisha (Bhubaneswar, Cuttack, Puri, Berhampur) and scalable throughout India.

### 2. Core Functional Modules
- **Doctor Discovery & Profile System**: Search by medical specialization, qualifications, MCI/Odisha Medical Council registration number, consultation fees, and spoken languages (English, Odia, Hindi).
- **3-Step Doctor Appointment Booking**: Server-side slot locking, double-booking prevention, real-time live availability, unique appointment IDs (`RP-APT-XXXX`), cancellation & refund management.
- **Interactive Pharmacy & Clinic Locator**: Geolocation API integration, Haversine formula distance calculation, Google Maps directions, 24/7 filter, telephone & WhatsApp links.
- **Medicine Catalog & Inventory Management**: Search by brand name, generic composition, or manufacturer; store-level batch availability; prescription upload & AI enquiry triage.
- **Diagnostic Packages & Lab Booking**: Full-body checkup packages, home sample collection by certified phlebotomists, fasting instructions, and digital report status.
- **Razorpay Payment Gateway**: Integration with UPI (GPay, PhonePe, Paytm, QR scan), Debit/Credit Cards (Visa, MC, RuPay), NetBanking (SBI, HDFC, ICICI, Utkal Grameen), and Wallets. Server-side HMAC SHA256 signature verification and refund APIs.
- **RAJENDRA AI ASSISTANT (Powered by Google Gemini 3.8 Flash)**: Floating intelligent assistant with voice speech-to-text, text-to-speech audio synthesis, symptom-to-specialist routing, and strict medical safety guardrails.
- **n8n Cloud Automation Hub**: 12 configured workflows for booking confirmation, slot reminders, cancellation refunds, payment receipts, low inventory alerts, and daily executive digests.
- **Multi-Role Portals**: Dedicated operational dashboards for Patients, Doctors, Pharmacy Owners, and Super Administrators.
- **Login History & Security Audit Logs**: Active sessions, device fingerprints, IP logging, and session revocation.
- **PostgreSQL & Supabase Architecture**: Complete production SQL schema (`supabase_schema.sql`) covering 38 normalized entities with Row Level Security (RLS).

---

### 3. Technology Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons, Canvas Confetti.
- **Backend**: Express.js server (`server.ts`) hosting server-side Gemini AI SDK endpoints, Razorpay orders, n8n webhook dispatcher, and Vite middleware.
- **AI Engine**: `@google/genai` (Gemini 3.8 Flash).
- **Payment Engine**: Razorpay Indian Payment Gateway.
- **Database & Storage**: PostgreSQL / Supabase with Row Level Security (RLS).
- **Automation**: n8n Cloud Webhooks.

---

### 4. Environment Variables Configuration (`.env`)
Create a `.env` file in the project root:
```env
# Google Gemini API (Server-side)
GEMINI_API_KEY="your-gemini-api-key"

# App URL
APP_URL="https://your-domain.com"

# Supabase (PostgreSQL & Auth)
VITE_SUPABASE_URL="https://your-project.supabase.co"
VITE_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# Razorpay Payment Gateway
VITE_RAZORPAY_KEY_ID="rzp_test_sample123456"
RAZORPAY_KEY_SECRET="your-razorpay-secret"

# n8n Automation Webhook
N8N_WEBHOOK_URL="https://your-n8n.app.n8n.cloud/webhook/rajendra-pharma"
```

---

### 5. Running the Application Locally
```bash
# 1. Install dependencies
npm install

# 2. Run the Full-Stack Dev Server (Express + Vite)
npm run dev

# 3. Build for Production
npm run build
```

---

### 6. Production Deployment Guide
1. **Frontend Hosting (Netlify / Vercel)**:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
2. **Backend Server (Cloud Run / Node Managed Hosting)**:
   - Start Command: `node server.ts` or `tsx server.ts`
   - Set environment variables in Cloud Run / hosting settings.
3. **Database Setup (Supabase)**:
   - Open Supabase SQL Editor.
   - Run the contents of `supabase_schema.sql` to generate all 38 tables, relations, and RLS policies.
4. **n8n Automation Setup**:
   - In n8n Cloud, go to **Workflows > Import from File / JSON**.
   - Import the workflows exported from the Super Admin Portal.

---

### 7. Regulatory Compliance & Disclaimers
- Medical consultations adhere to the **Telemedicine Practice Guidelines 2020** issued by the Ministry of Health and Family Welfare, Government of India.
- Prescription drug dispensing adheres to the **Drugs and Cosmetics Act, 1940**.
- Patient personal data processing complies with the **Digital Personal Data Protection Act, 2023 (DPDP Act)**.
