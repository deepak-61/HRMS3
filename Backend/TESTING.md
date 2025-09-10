# Backend Testing Guide

This guide will help you test the HRMS backend API to ensure everything is working correctly.

## Prerequisites

1. **PostgreSQL Database**: Make sure PostgreSQL is running and accessible
2. **Database Setup**: The database `hrms` should exist with the user `hrmsUser`
3. **Node.js**: Ensure Node.js is installed

## Step-by-Step Testing

### 1. Install Dependencies

```bash
cd /home/deep/HRMS3/Backend
npm install
```

### 2. Setup Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push
```

### 3. Seed Database with Sample Data

```bash
# Add sample data to test the API
npm run seed
```

### 4. Test Database Connection

```bash
# Test if database connection works
npm run test
```

### 5. Start the Server

```bash
# Start the development server
npm run dev
```

The server should start on `http://localhost:5000`

### 6. Test API Endpoints

In a new terminal window:

```bash
# Test all API endpoints
npm run test:api
```

## Manual API Testing

### Health Check
```bash
curl http://localhost:5000/health
```

### Get All Departments
```bash
curl http://localhost:5000/api/v1/departments
```

### Get All Positions
```bash
curl http://localhost:5000/api/v1/positions
```

### Get All Employees
```bash
curl http://localhost:5000/api/v1/employees
```

### Get All Leaves
```bash
curl http://localhost:5000/api/v1/leaves
```

### Get All Attendances
```bash
curl http://localhost:5000/api/v1/attendances
```

## Create New Data

### Create a New Department
```bash
curl -X POST http://localhost:5000/api/v1/departments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sales",
    "description": "Sales and customer relations"
  }'
```

### Create a New Position
```bash
curl -X POST http://localhost:5000/api/v1/positions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Sales Manager",
    "description": "Manages sales team and strategies",
    "level": 4
  }'
```

### Create a New Employee
```bash
curl -X POST http://localhost:5000/api/v1/employees \
  -H "Content-Type: application/json" \
  -d '{
    "employeeId": "EMP006",
    "firstName": "Alice",
    "lastName": "Johnson",
    "email": "alice.johnson@company.com",
    "phone": "+1-555-0128",
    "salary": 70000,
    "departmentId": "DEPARTMENT_ID_HERE",
    "positionId": "POSITION_ID_HERE"
  }'
```

## API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:5000/api-docs
- **Health Check**: http://localhost:5000/health

## Expected Results

After running the tests, you should see:

1. ✅ Database connection successful
2. ✅ Sample data created (5 departments, 5 positions, 5 employees, 3 leaves, 3 attendance records)
3. ✅ All API endpoints responding correctly
4. ✅ Swagger documentation accessible
5. ✅ Error handling working properly

## Troubleshooting

### Database Connection Issues
- Check if PostgreSQL is running
- Verify database credentials in `prisma/schema.prisma`
- Ensure the `hrms` database exists

### Port Already in Use
- Change the port in `config.env` file
- Kill any process using port 5000: `lsof -ti:5000 | xargs kill -9`

### Prisma Issues
- Run `npm run db:generate` to regenerate Prisma client
- Run `npm run db:push` to sync schema with database

## Next Steps

Once all tests pass:
1. ✅ Backend is ready for frontend integration
2. ✅ Ready to add more features
3. ✅ Ready for microservices refactoring
4. ✅ Ready for Docker containerization
