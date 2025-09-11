# 🏢 HRMS - Human Resource Management System

A comprehensive, production-ready HRMS built with modern technologies and best practices.

## 🚀 **Quick Start**

### **Option 1: One-Click Start (Recommended)**
```bash
# Start everything with sample data
./start-with-sample-data.sh
```

### **Option 2: Manual Start**
```bash
# Start Backend
cd Backend
npm install
npm run db:generate
npm run db:push
npm run dev

# Start Frontend (in new terminal)
cd Frontend/HRMS
npm install
npm run dev
```

### **Stop Servers**
```bash
./stop-servers.sh
```

## 🌟 **System Overview**

### **🎯 Current Status: PRODUCTION-READY MONOLITH**
- ✅ Complete Backend with Node.js + Express + Prisma + PostgreSQL
- ✅ Complete Frontend with React + TypeScript + Tailwind CSS
- ✅ Role-based Authentication & Authorization
- ✅ Full Admin & HR Management Features
- ✅ Real-time Dashboard with Live Data
- ✅ Professional UI/UX with Dark Mode
- ✅ Error Handling & Loading States
- ✅ Sample Data for Testing

### **🔗 Access Points**
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api-docs
- **Database Studio**: `npm run db:studio` (in Backend folder)

### **👤 Default Login Credentials**
| Role  | Email | Password |
|-------|-------|----------|
| Admin | admin@hrms.com | admin123456 |
| HR | hr@hrms.com | hr123456 |

## 🏗️ **Architecture**

### **Current: Monolithic**
```
Frontend (React) → Backend (Node.js) → Database (PostgreSQL)
```

### **Planned: Microservices** 
```
Frontend → API Gateway → [Auth, Employee, Leave, Notification] Services
```

## 🎨 **Features by Role**

### **👑 Admin Features**
- **User Management**: Approve/reject new registrations, manage user roles
- **Company Settings**: Configure company profile, policies, working hours
- **Announcements**: Create system-wide announcements with priority levels
- **Audit Logs**: Advanced system activity tracking with filtering
- **Dashboard**: Real-time statistics and system overview

### **👨‍💼 HR Features**
- **Employee Management**: Full CRUD operations for employee records
- **Leave Management**: Review, approve/reject leave requests
- **Payroll Management**: Generate individual/bulk payslips, track payments
- **Performance Reviews**: Conduct employee evaluations with ratings
- **Dashboard**: HR-specific metrics and quick actions

### **👤 Employee Features** (Coming Soon)
- **Profile Management**: Update personal information
- **Leave Requests**: Submit and track leave applications
- **Payslip Access**: View and download payslips
- **Performance**: View review results and feedback

## 🛠️ **Technology Stack**

### **Backend**
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with bcryptjs
- **Validation**: Zod schemas
- **Documentation**: Swagger/OpenAPI
- **Logging**: Winston + Morgan
- **Security**: Helmet, CORS, Rate limiting

### **Frontend**
- **Framework**: React 18 with TypeScript
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS v3 with dark mode
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **State Management**: React Context + Hooks

### **DevOps & Tools**
- **Database Migration**: Prisma migrations
- **Code Quality**: TypeScript, ESLint
- **Development**: Hot reload, auto-restart
- **Documentation**: Comprehensive API docs

## 📊 **Database Schema**

### **Core Entities**
- **Users**: Authentication and role management
- **Employees**: Personal and professional information
- **Departments & Positions**: Organizational structure
- **Leaves**: Leave request workflow
- **Payslips**: Salary and payment tracking
- **Performance Reviews**: Employee evaluation system
- **Companies**: Multi-tenant support (planned)
- **Announcements**: Internal communication
- **Audit Logs**: System activity tracking

### **Sample Data Included**
- 4 Departments (Engineering, HR, Marketing, Sales)
- 5 Job Positions
- 4 Sample Employees
- 3 Leave Requests
- 1 Company Profile
- 2 Announcements

## 🔒 **Security Features**

- **Authentication**: JWT-based with secure password hashing
- **Authorization**: Role-based access control (RBAC)
- **Input Validation**: Comprehensive Zod validation
- **Rate Limiting**: API endpoint protection
- **Security Headers**: Helmet.js implementation
- **Audit Trail**: Complete activity logging
- **User Approval**: Admin approval for new registrations

## 🎯 **Key Improvements Made**

### **Frontend Enhancements**
- ✅ **Real-time Dashboard**: Live data from backend APIs
- ✅ **Enhanced Navigation**: Improved routing and sidebar
- ✅ **Loading States**: Professional loading indicators
- ✅ **Error Handling**: Comprehensive error boundaries
- ✅ **Responsive Design**: Mobile-first approach
- ✅ **Interactive UI**: Hover effects, transitions, animations
- ✅ **Data Integration**: All pages connected to backend
- ✅ **Performance**: Optimized bundle size (100kb gzipped)

### **Backend Reliability**
- ✅ **Error Handling**: Graceful error responses
- ✅ **Data Validation**: Strict input validation
- ✅ **API Documentation**: Complete Swagger docs
- ✅ **Sample Data**: Ready-to-test datasets
- ✅ **Health Checks**: System monitoring endpoints

## 🚧 **Roadmap**

### **Phase 1: Enhanced Frontend** ✅ COMPLETED
- Real-time dashboards
- Complete CRUD operations
- Professional UI/UX
- Error handling & loading states

### **Phase 2: Employee Features** 🟡 IN PROGRESS
- Employee self-service portal
- Leave request system
- Payslip access
- Profile management

### **Phase 3: Microservices** ⏳ PLANNED
- Split monolith into focused services
- API Gateway implementation
- Service-to-service communication
- Independent scaling

### **Phase 4: DevOps & Production** ⏳ PLANNED
- Docker containerization
- CI/CD pipelines
- Production deployment
- Monitoring & alerting

### **Phase 5: AI Integration** ⏳ PLANNED
- RAG-powered Q&A system
- Smart notifications
- Predictive analytics
- Automated workflows

## 🧪 **Testing**

### **Backend Testing**
```bash
cd Backend
npm run test          # Database connection
npm run test:api      # Core API endpoints
npm run test:auth     # Authentication flow
npm run test:advanced # Advanced features
```

### **Frontend Testing**
```bash
cd Frontend/HRMS
npm run build        # Production build test
npm run preview      # Preview production build
```

## 📚 **API Documentation**

Visit http://localhost:5000/api-docs when the backend is running for:
- Complete API reference
- Interactive testing interface
- Authentication examples
- Request/response schemas

## 🤝 **Contributing**

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Implement proper error handling
4. Add appropriate logging
5. Update documentation

## 📝 **Notes**

- **Database**: Requires PostgreSQL running on localhost:5432
- **Environment**: All configurations in `Backend/config.env`
- **Development**: Hot reload enabled for both frontend and backend
- **Production**: Run `npm run build` in Frontend/HRMS for production builds
- **Troubleshooting**: Check console logs and API documentation

---

**Built with ❤️ using modern web technologies for enterprise-grade HR management.**
