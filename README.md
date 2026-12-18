# WEENGINEERSTECH — Enterprise Platform & Management System

> **Brand**: WEENGINEERSTECH  
> **Positioning**: Modern technology company delivering reliable digital products, custom software, web applications, and business technology solutions.

A comprehensive corporate website and internal business management platform built for **WEENGINEERSTECH**.

---

## 🚀 Key Modules & Capabilities

1. **Public Corporate Website**:
   - Modern, responsive corporate identity with verified achievement placeholders and real portfolio items.
   - Dynamic service directory, case studies, technologies, and verified client review channels.
   - Public careers portal (`/careers`) with real-time job listings and applicant submission modal.
   - Public certificate verification page (`/verify` and `/verify/:certificateId`).

2. **Centralized Admin Operations Hub (`/admin`)**:
   - Live platform metrics calculated directly from database records (no hardcoded or fake statistics).
   - Instant quick-action launchpad for all core corporate workflows.

3. **Human Resources & Employee Management (`/admin/employees`)**:
   - Structured employee directory with canonical identifiers (`WTE-EMP-XXXX`).
   - Profile management, department alignment, designation, and employment status.
   - Automated corporate ID card generator with printable preview modal.

4. **Recruitment & Applicant Tracking System (`/admin/recruitment`)**:
   - Applicant pipeline: `Applied` ➔ `Screening` ➔ `Shortlisted` ➔ `Interview` ➔ `Selected` ➔ `Rejected`.
   - Candidate interview ratings, evaluation notes, and resume link verification.
   - One-click onboarding pipeline transition for selected candidates.

5. **Employee Onboarding System (`/admin/onboarding`)**:
   - Structured onboarding checklists (documents, IT setup, orientation, agreement signing).
   - Document upload verification and onboarding status monitoring.
   - One-click graduation from onboarding to active employee record.

6. **Automated Document & Letter Engine (`/admin/documents`)**:
   - Dynamic template management with placeholder substitution (`{{employeeName}}`, `{{designation}}`, `{{joiningDate}}`, `{{ctc}}`, `{{workLocation}}`).
   - Server-side vector PDF generation for official offer, joining, and appointment letters on official corporate letterhead.
   - Document tracking IDs (`WTE-DOC-2026-XXXX`) with audit logging.

7. **Internship & Project Certificate Verification (`/admin/certificates`)**:
   - Issue verifiable credentials (`WTE-CERT-2026-XXXX`) for internships, training, and project completions.
   - High-density QR code embedding encoding the public verification URL.
   - Vector landscape certificate PDF download.
   - Public verification at `/verify/:certificateId` (privacy-safe, displaying credential validity without revealing sensitive personal data).

8. **Project & Task Kanban System (`/admin/tasks`)**:
   - Projects linked to clients, budgets, managers, and status milestones.
   - Task management (`WTE-TSK-2026-XXXX`) with Kanban board and Table view.
   - Status tracking (`To Do`, `In Progress`, `In Review`, `Completed`, `Blocked`), assignees, priorities, and discussion threads.

9. **Employee Self-Service Portal (`/portal/employee`)**:
   - Daily attendance check-in and check-out with automatic hour calculation.
   - Leave request management (`WTE-LEV-2026-XXXX`) and balance tracking.
   - Assigned tasks view with status updating.
   - My issued letters & certificates with instant PDF download.

10. **Client Relationship Directory & Client Portal (`/portal/client`)**:
    - Institutional client directory (`WTE-CLI-2026-XXXX`).
    - Dedicated client login to review active project deliverables and milestones.
    - View and download invoices and track payment balances.
    - Raise and monitor support tickets.

11. **Finance & GST Invoice Generator (`/admin/finance`)**:
    - Tax invoice creation (`WTE-INV-2026-XXXX`) with line items and automatic 18% GST (CGST + SGST or IGST) calculation.
    - Payment recording with transaction reference tracking and balance status.
    - Server-side vector PDF invoice generation.

12. **Leave Management & Approvals (`/admin/leaves`)**:
    - Review leave applications with approval/rejection workflows and audit comments.

13. **Support Ticket Resolution Center (`/admin/support`)**:
    - Ticket tracking (`WTE-TCK-2026-XXXX`) with client associations, priority, resolution status, and reply threads.

14. **Role-Based Access Control (RBAC)**:
    - Centralized permission enforcement across 9 distinct roles:
      `founder`, `super_admin`, `admin`, `hr_admin`, `project_manager`, `finance_admin`, `content_manager`, `employee`, `client`.

---

## 🛠 Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, Recharts
- **Backend**: Node.js, Express, TypeScript, Mongoose (MongoDB)
- **PDF Generation**: PDFKit (server-side vector generation)
- **QR Code Engine**: QRCode (data URL & vector buffers)
- **Authentication**: JWT with HTTP-only cookies and Authorization bearer headers

---

## 📁 Repository Structure

```
weengineers-tech/
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection
│   │   ├── controllers/     # Modular business logic controllers
│   │   ├── middleware/      # Auth, RBAC, error handling, rate limiting
│   │   ├── models/          # Mongoose database models
│   │   ├── routes/          # REST API route definitions
│   │   ├── scripts/         # Database seeding script
│   │   ├── utils/           # PDFKit engine, QR generator, audit logger, JWT
│   │   └── server.ts        # Express app initialization
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components, layout, navbar, footer, modals
│   │   ├── context/         # AuthContext with RBAC support
│   │   ├── pages/
│   │   │   ├── admin/       # 11+ Admin management pages
│   │   │   ├── auth/        # Login & authentication pages
│   │   │   ├── founder/     # Founder governance pages
│   │   │   ├── portal/      # Employee and Client self-service portals
│   │   │   └── ...          # Public corporate pages
│   │   ├── services/        # Centralized typed API client
│   │   ├── types/           # Complete TypeScript interfaces
│   │   ├── App.tsx          # Application routing
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
├── package.json             # Root development and build scripts
└── README.md
```

---

## 🚦 Getting Started

### 1. Prerequisites
- **Node.js**: v18+ or v20+
- **MongoDB**: Local MongoDB instance (`mongodb://localhost:27017/weengineers`) or MongoDB Atlas URI

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment template and adjust values if needed
cp .env.example .env

# Build backend
npm run build

# Seed database with initial departments, templates, verified credentials, and admin user
npm run seed

# Start backend server
npm run dev
```

### 3. Frontend Setup
```bash
# In a new terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Build frontend to verify types and assets
npm run build

# Start frontend development server
npm run dev
```

### 4. Unified Scripts from Root
You can also run commands directly from the project root:
```bash
npm run dev:backend    # Runs backend in dev mode
npm run dev:frontend   # Runs frontend in dev mode
npm run build          # Builds both backend and frontend
npm run seed           # Seeds database
```

---

## 🔐 Default Seed Credentials

When `npm run seed` is executed, the following seed accounts are created:

| Role | Email | Password | Access Area |
| :--- | :--- | :--- | :--- |
| **Founder** | `founder@weengineers.tech` | `Admin@12345` | `/founder/*`, `/admin/*` |
| **Admin** | `admin@weengineers.tech` | `Admin@12345` | `/admin/*` |
| **Employee** | `rajesh.kumar@weengineers.tech` | `Admin@12345` | `/portal/employee` |
| **Client** | `contact@acmedigital.com` | `Admin@12345` | `/portal/client` |

> *Note: For production deployments, change all passwords immediately via the profile settings or backend environment variables.*

---

## 📄 License & Ownership
Copyright © 2026 **WEENGINEERSTECH**. All rights reserved.

