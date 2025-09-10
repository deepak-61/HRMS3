const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database with sample data...');
    
    // Clear existing data
    console.log('Clearing existing data...');
    await prisma.attendance.deleteMany();
    await prisma.leave.deleteMany();
    await prisma.employee.deleteMany();
    await prisma.position.deleteMany();
    await prisma.department.deleteMany();
    
    // Create departments
    console.log('Creating departments...');
    const departments = await Promise.all([
      prisma.department.create({
        data: {
          name: 'Human Resources',
          description: 'Manages employee relations, recruitment, and HR policies'
        }
      }),
      prisma.department.create({
        data: {
          name: 'Engineering',
          description: 'Software development and technical solutions'
        }
      }),
      prisma.department.create({
        data: {
          name: 'Marketing',
          description: 'Brand management and marketing strategies'
        }
      }),
      prisma.department.create({
        data: {
          name: 'Finance',
          description: 'Financial planning and accounting'
        }
      })
    ]);
    
    console.log(`✅ Created ${departments.length} departments`);
    
    // Create positions
    console.log('Creating positions...');
    const positions = await Promise.all([
      prisma.position.create({
        data: {
          title: 'Software Engineer',
          description: 'Develops and maintains software applications',
          level: 3
        }
      }),
      prisma.position.create({
        data: {
          title: 'Senior Software Engineer',
          description: 'Leads technical projects and mentors junior developers',
          level: 4
        }
      }),
      prisma.position.create({
        data: {
          title: 'HR Manager',
          description: 'Manages human resources operations',
          level: 4
        }
      }),
      prisma.position.create({
        data: {
          title: 'Marketing Specialist',
          description: 'Develops and executes marketing campaigns',
          level: 2
        }
      }),
      prisma.position.create({
        data: {
          title: 'Financial Analyst',
          description: 'Analyzes financial data and prepares reports',
          level: 3
        }
      })
    ]);
    
    console.log(`✅ Created ${positions.length} positions`);
    
    // Create employees
    console.log('Creating employees...');
    const employees = await Promise.all([
      prisma.employee.create({
        data: {
          employeeId: 'EMP001',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@company.com',
          phone: '+1-555-0123',
          address: '123 Main St, City, State',
          dateOfBirth: new Date('1990-05-15'),
          salary: 75000,
          departmentId: departments[1].id, // Engineering
          positionId: positions[0].id // Software Engineer
        }
      }),
      prisma.employee.create({
        data: {
          employeeId: 'EMP002',
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'jane.smith@company.com',
          phone: '+1-555-0124',
          address: '456 Oak Ave, City, State',
          dateOfBirth: new Date('1988-03-22'),
          salary: 85000,
          departmentId: departments[1].id, // Engineering
          positionId: positions[1].id // Senior Software Engineer
        }
      }),
      prisma.employee.create({
        data: {
          employeeId: 'EMP003',
          firstName: 'Mike',
          lastName: 'Johnson',
          email: 'mike.johnson@company.com',
          phone: '+1-555-0125',
          address: '789 Pine St, City, State',
          dateOfBirth: new Date('1985-11-10'),
          salary: 70000,
          departmentId: departments[0].id, // HR
          positionId: positions[2].id // HR Manager
        }
      }),
      prisma.employee.create({
        data: {
          employeeId: 'EMP004',
          firstName: 'Sarah',
          lastName: 'Wilson',
          email: 'sarah.wilson@company.com',
          phone: '+1-555-0126',
          address: '321 Elm St, City, State',
          dateOfBirth: new Date('1992-07-08'),
          salary: 60000,
          departmentId: departments[2].id, // Marketing
          positionId: positions[3].id // Marketing Specialist
        }
      }),
      prisma.employee.create({
        data: {
          employeeId: 'EMP005',
          firstName: 'David',
          lastName: 'Brown',
          email: 'david.brown@company.com',
          phone: '+1-555-0127',
          address: '654 Maple Dr, City, State',
          dateOfBirth: new Date('1987-12-03'),
          salary: 65000,
          departmentId: departments[3].id, // Finance
          positionId: positions[4].id // Financial Analyst
        }
      })
    ]);
    
    console.log(`✅ Created ${employees.length} employees`);
    
    // Create sample leaves
    console.log('Creating sample leaves...');
    const leaves = await Promise.all([
      prisma.leave.create({
        data: {
          type: 'VACATION',
          startDate: new Date('2024-01-15'),
          endDate: new Date('2024-01-20'),
          reason: 'Family vacation',
          status: 'APPROVED',
          employeeId: employees[0].id
        }
      }),
      prisma.leave.create({
        data: {
          type: 'SICK',
          startDate: new Date('2024-01-10'),
          endDate: new Date('2024-01-10'),
          reason: 'Flu symptoms',
          status: 'APPROVED',
          employeeId: employees[1].id
        }
      }),
      prisma.leave.create({
        data: {
          type: 'PERSONAL',
          startDate: new Date('2024-02-01'),
          endDate: new Date('2024-02-02'),
          reason: 'Personal matters',
          status: 'PENDING',
          employeeId: employees[2].id
        }
      })
    ]);
    
    console.log(`✅ Created ${leaves.length} leave requests`);
    
    // Create sample attendance records
    console.log('Creating sample attendance records...');
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const attendances = await Promise.all([
      prisma.attendance.create({
        data: {
          date: yesterday,
          checkIn: new Date(yesterday.setHours(9, 0, 0, 0)),
          checkOut: new Date(yesterday.setHours(17, 30, 0, 0)),
          hoursWorked: 8.5,
          status: 'PRESENT',
          employeeId: employees[0].id
        }
      }),
      prisma.attendance.create({
        data: {
          date: today,
          checkIn: new Date(today.setHours(8, 45, 0, 0)),
          checkOut: new Date(today.setHours(17, 15, 0, 0)),
          hoursWorked: 8.5,
          status: 'PRESENT',
          employeeId: employees[0].id
        }
      }),
      prisma.attendance.create({
        data: {
          date: yesterday,
          checkIn: new Date(yesterday.setHours(9, 15, 0, 0)),
          checkOut: new Date(yesterday.setHours(18, 0, 0, 0)),
          hoursWorked: 8.75,
          status: 'LATE',
          notes: 'Traffic delay',
          employeeId: employees[1].id
        }
      })
    ]);
    
    console.log(`✅ Created ${attendances.length} attendance records`);
    
    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`- Departments: ${departments.length}`);
    console.log(`- Positions: ${positions.length}`);
    console.log(`- Employees: ${employees.length}`);
    console.log(`- Leave requests: ${leaves.length}`);
    console.log(`- Attendance records: ${attendances.length}`);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedDatabase();
