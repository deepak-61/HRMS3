# Frontend Setup Guide

## Environment Configuration

Create a `.env.local` file in the frontend directory with:

```env
VITE_API_URL=http://localhost:5000
VITE_APP_NAME=HRMS
```

## Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Features Implemented

✅ **Tailwind CSS** - Styled with responsive design
✅ **React Router** - Protected routes with role-based access
✅ **Authentication** - JWT-based auth with admin approval flow
✅ **Role-based Dashboards** - Admin, HR, Employee specific views
✅ **Shared Layout** - Sidebar navigation and topbar
✅ **Error Pages** - 404 and error handling
✅ **Environment Config** - Centralized API URL management

## Role-based Access

- **Admin**: Full system access, user management, announcements
- **HR**: Employee management, leave approval, payroll
- **Employee**: Self-service features, leave requests, payslips

## Backend Integration

The frontend connects to the backend API at `http://localhost:5000` by default. Make sure the backend is running before starting the frontend.

## Login Flow

1. Users register with email/password
2. New users require admin approval
3. After approval, users can login and are redirected based on role
4. Pending users see "Your account is pending admin approval" message
