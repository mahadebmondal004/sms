# EduCore Enterprise - Multi-Branch SaaS School Management ERP
## Built with the MERN Stack (React, Tailwind CSS, Node.js, Express, MongoDB)

EduCore Enterprise is a state-of-the-art, fully dynamic, multi-tenant and multi-branch School Management ERP designed to run on a modern cloud-native stack. It migrates the complete feature set of Laravel-based InstiKit ERP into a high-performance MERN architecture with absolute logical data isolation, robust role-based access control, dynamic custom field configuration, and premium glassmorphic visual aesthetics.

---

## 🚀 Key Features

* **Logical Multi-Tenant Data Isolation**: Implements a Single-Database Shared-Schema architecture where every document is logically isolated at the Mongoose level using dynamic indexes on `tenantId` and `branchId` filters.
* **Dynamic Custom Attributes Schema**: Create custom fields dynamically for students or staff on the SaaS Admin Console; Mongoose automatically validates and saves the dynamic data without requiring manual migrations.
* **Granular SaaS RBAC Model**: Fully supports 14 roles spanning Platform Admins, Tenant Admins, Branch Admins, Academics, Cashiers/Accountants, Teachers, Librarians, Transport, Inventory, Students, Parents, and Recruiters.
* **Cashier Day Closure Ledger**: Secures accounts ledger records by locking transactions on counter checkouts, checking for daily double-entries and balance reconciliations.
* **Real-time Campus Activity Feed**: Interactive wall feed supporting pinned posts, event schedulers, likes, comment logs, and quick announcements.

---

## 📁 Repository Structure

```
mern-sms/
├── backend/
│   ├── src/
│   │   ├── config/              # MongoDB Connection config
│   │   ├── middleware/          # Tenant logical resolution filter
│   │   ├── models/              # Tenant, Branch, User, Student schemas
│   │   ├── routes/              # Express API Endpoint router maps
│   │   └── app.ts               # Express bootloader entrypoint
│   ├── package.json             # Backend dependencies configuration
│   └── tsconfig.json            # TypeScript compiler options
└── frontend/
    ├── src/
    │   ├── App.jsx              # Main premium glassmorphism dashboard (Interactive Sandbox)
    │   ├── index.css            # Custom CSS themes & glow animations
    │   └── main.jsx             # React bootstrapper
    ├── index.html               # Vite HTML entrypoint with modern fonts
    ├── tailwind.config.js       # Custom Tailwind CSS v3 setup
    ├── vite.config.js           # Vite development server config
    └── package.json             # Frontend packages definition
```

---

## 🛠️ Installation & Setup

### Prerequisites
* Node.js v18+ 
* MongoDB Cluster connection URI (Local or Atlas)

### 🚀 Simplified Root Workspace Commands
You can orchestrate both folders directly from the `mern-sms/` root directory:
1. **Install all dependencies** (Backend & Frontend):
   ```bash
   npm run install:all
   ```
2. **Compile and build all packages**:
   ```bash
   npm run build:all
   ```

---

### 1. Manual Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the backend root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/educore_sms
   JWT_SECRET=super_secret_auth_token_key_2026
   ```
4. Seed the database with high-fidelity Multi-Branch SaaS data:
   ```bash
   npm run seed
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```

---

### 2. Manual Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Boot the development server:
   ```bash
   npm run dev
   ```
4. Open the displayed URL in your browser (defaults to `http://localhost:3000`).

---

## 💎 Design System & UX Standards

* **Glassmorphism Panels**: UI cards use absolute glass backdrops with fine borders (`border-white/6`) and high blur values (`backdrop-blur-xl`) to look premium and high-fidelity.
* **Unified Accent Palette**: The system uses HSL variables to map vibrant violet-to-pink gradients (`from-purple-600 to-pink-500`) against a sleek deep-space dark background.
* **Micro-Animations**: All button presses, tab shifts, and list operations feature animated transitions.
