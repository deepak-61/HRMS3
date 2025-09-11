#!/bin/bash

echo "🚀 Starting HRMS System with Sample Data"
echo "========================================"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -d "Backend" ] || [ ! -d "Frontend" ]; then
    print_error "Please run this script from the HRMS3 root directory"
    exit 1
fi

# Start backend
print_status "Starting backend server..."
cd Backend

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    print_status "Installing backend dependencies..."
    npm install
fi

# Generate Prisma client
print_status "Generating Prisma client..."
npm run db:generate

# Push database schema
print_status "Pushing database schema..."
npm run db:push

# Check if admin user exists, if not create it
print_status "Checking for admin user..."
node -e "
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function checkAdmin() {
  try {
    const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
    if (!admin) {
      console.log('Creating admin user...');
      const hashedPassword = await bcrypt.hash('admin123456', 10);
      await prisma.user.create({
        data: {
          username: 'admin',
          email: 'admin@hrms.com',
          password: hashedPassword,
          role: 'ADMIN',
          approvalStatus: 'APPROVED',
          isActive: true
        }
      });
      console.log('✅ Admin user created: admin@hrms.com / admin123456');
    } else {
      console.log('✅ Admin user already exists');
    }

    // Create HR user if doesn't exist
    const hr = await prisma.user.findFirst({ where: { role: 'HR' } });
    if (!hr) {
      console.log('Creating HR user...');
      const hashedPassword = await bcrypt.hash('hr123456', 10);
      await prisma.user.create({
        data: {
          username: 'hrmanager',
          email: 'hr@hrms.com',
          password: hashedPassword,
          role: 'HR',
          approvalStatus: 'APPROVED',
          isActive: true
        }
      });
      console.log('✅ HR user created: hr@hrms.com / hr123456');
    } else {
      console.log('✅ HR user already exists');
    }
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.\$disconnect();
  }
}

checkAdmin();
"

# Seed sample data
print_status "Seeding sample data..."
node sample-data-seed.js

# Start backend server in background
print_status "Starting backend server on port 5000..."
npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Check if backend is running
if curl -s http://localhost:5000/api/v1/health > /dev/null 2>&1; then
    print_status "✅ Backend server is running on http://localhost:5000"
else
    print_warning "Backend might be starting up, please wait..."
fi

# Start frontend
cd ../Frontend/HRMS

print_status "Starting frontend..."

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    print_status "Installing frontend dependencies..."
    npm install
fi

# Start frontend server
print_status "Starting frontend server on port 5173..."
npm run dev &
FRONTEND_PID=$!

# Wait for frontend to start
sleep 3

echo ""
echo "🎉 HRMS System Started Successfully!"
echo "====================================="
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔧 Backend API: http://localhost:5000"
echo "📚 API Documentation: http://localhost:5000/api-docs"
echo ""
echo "👤 Login Credentials:"
echo "   Admin: admin@hrms.com / admin123456"
echo "   HR: hr@hrms.com / hr123456"
echo ""
echo "📊 Sample data has been loaded:"
echo "   - 4 Departments (Engineering, HR, Marketing, Sales)"
echo "   - 5 Positions"
echo "   - 4 Employees"
echo "   - 3 Leave requests"
echo "   - 1 Company profile"
echo "   - 2 Announcements"
echo ""
echo "🛑 To stop the servers:"
echo "   Press Ctrl+C or run: kill $BACKEND_PID $FRONTEND_PID"

# Store PIDs for easy cleanup
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

# Keep script running
wait
