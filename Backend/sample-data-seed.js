const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting to seed the database with sample data...')

  try {
    // Create sample departments
    const departments = await Promise.all([
      prisma.department.upsert({
        where: { name: 'Engineering' },
        update: {},
        create: {
          name: 'Engineering',
          description: 'Software development and engineering team'
        }
      }),
      prisma.department.upsert({
        where: { name: 'Human Resources' },
        update: {},
        create: {
          name: 'Human Resources',
          description: 'HR and people operations'
        }
      }),
      prisma.department.upsert({
        where: { name: 'Marketing' },
        update: {},
        create: {
          name: 'Marketing',
          description: 'Marketing and growth team'
        }
      }),
      prisma.department.upsert({
        where: { name: 'Sales' },
        update: {},
        create: {
          name: 'Sales',
          description: 'Sales and business development'
        }
      })
    ])

    console.log('✅ Created departments:', departments.map(d => d.name).join(', '))

    // Create sample positions
    const positions = await Promise.all([
      prisma.position.upsert({
        where: { title: 'Software Engineer' },
        update: {},
        create: {
          title: 'Software Engineer',
          description: 'Full-stack software development'
        }
      }),
      prisma.position.upsert({
        where: { title: 'Senior Software Engineer' },
        update: {},
        create: {
          title: 'Senior Software Engineer',
          description: 'Senior level software development'
        }
      }),
      prisma.position.upsert({
        where: { title: 'HR Manager' },
        update: {},
        create: {
          title: 'HR Manager',
          description: 'Human resources management'
        }
      }),
      prisma.position.upsert({
        where: { title: 'Marketing Specialist' },
        update: {},
        create: {
          title: 'Marketing Specialist',
          description: 'Digital marketing and campaigns'
        }
      }),
      prisma.position.upsert({
        where: { title: 'Sales Representative' },
        update: {},
        create: {
          title: 'Sales Representative',
          description: 'Customer acquisition and sales'
        }
      })
    ])

    console.log('✅ Created positions:', positions.map(p => p.title).join(', '))

    // Create sample users and employees
    const hashedPassword = await bcrypt.hash('password123', 10)

    // Create employees with users
    const employeeData = [
      {
        user: {
          username: 'john.doe',
          email: 'john.doe@company.com',
          role: 'EMPLOYEE',
          approvalStatus: 'APPROVED'
        },
        employee: {
          employeeId: 'EMP001',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@company.com',
          phone: '+1-555-0101',
          address: '123 Main St, City, State 12345',
          dateOfBirth: new Date('1990-05-15'),
          hireDate: new Date('2023-01-15'),
          salary: 75000,
          departmentName: 'Engineering',
          positionTitle: 'Software Engineer'
        }
      },
      {
        user: {
          username: 'jane.smith',
          email: 'jane.smith@company.com',
          role: 'EMPLOYEE',
          approvalStatus: 'APPROVED'
        },
        employee: {
          employeeId: 'EMP002',
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'jane.smith@company.com',
          phone: '+1-555-0102',
          address: '456 Oak Ave, City, State 12345',
          dateOfBirth: new Date('1988-08-22'),
          hireDate: new Date('2022-03-10'),
          salary: 95000,
          departmentName: 'Engineering',
          positionTitle: 'Senior Software Engineer'
        }
      },
      {
        user: {
          username: 'mike.johnson',
          email: 'mike.johnson@company.com',
          role: 'EMPLOYEE',
          approvalStatus: 'APPROVED'
        },
        employee: {
          employeeId: 'EMP003',
          firstName: 'Mike',
          lastName: 'Johnson',
          email: 'mike.johnson@company.com',
          phone: '+1-555-0103',
          address: '789 Pine St, City, State 12345',
          dateOfBirth: new Date('1985-12-03'),
          hireDate: new Date('2021-06-01'),
          salary: 65000,
          departmentName: 'Marketing',
          positionTitle: 'Marketing Specialist'
        }
      },
      {
        user: {
          username: 'sarah.wilson',
          email: 'sarah.wilson@company.com',
          role: 'EMPLOYEE',
          approvalStatus: 'APPROVED'
        },
        employee: {
          employeeId: 'EMP004',
          firstName: 'Sarah',
          lastName: 'Wilson',
          email: 'sarah.wilson@company.com',
          phone: '+1-555-0104',
          address: '321 Elm St, City, State 12345',
          dateOfBirth: new Date('1992-03-18'),
          hireDate: new Date('2023-09-01'),
          salary: 60000,
          departmentName: 'Sales',
          positionTitle: 'Sales Representative'
        }
      }
    ]

    for (const data of employeeData) {
      // Create user first
      const user = await prisma.user.upsert({
        where: { email: data.user.email },
        update: {},
        create: {
          ...data.user,
          password: hashedPassword
        }
      })

      // Find department and position
      const department = departments.find(d => d.name === data.employee.departmentName)
      const position = positions.find(p => p.title === data.employee.positionTitle)

      // Create employee
      const { departmentName, positionTitle, ...employeeData } = data.employee
      await prisma.employee.upsert({
        where: { employeeId: data.employee.employeeId },
        update: {},
        create: {
          ...employeeData,
          userId: user.id,
          departmentId: department.id,
          positionId: position.id
        }
      })

      console.log(`✅ Created employee: ${data.employee.firstName} ${data.employee.lastName}`)
    }

    // Create sample leave requests
    const employees = await prisma.employee.findMany()
    
    const leaveRequests = [
      {
        employeeId: employees[0].id,
        startDate: new Date('2024-02-15'),
        endDate: new Date('2024-02-16'),
        type: 'SICK',
        reason: 'Medical appointment',
        status: 'PENDING'
      },
      {
        employeeId: employees[1].id,
        startDate: new Date('2024-02-20'),
        endDate: new Date('2024-02-22'),
        type: 'VACATION',
        reason: 'Family vacation',
        status: 'PENDING'
      },
      {
        employeeId: employees[2].id,
        startDate: new Date('2024-01-10'),
        endDate: new Date('2024-01-12'),
        type: 'PERSONAL',
        reason: 'Personal matters',
        status: 'APPROVED'
      }
    ]

    for (const leave of leaveRequests) {
      await prisma.leave.create({
        data: leave
      })
    }

    console.log('✅ Created sample leave requests')

    // Create sample company
    const existingCompany = await prisma.company.findFirst({ where: { name: 'TechCorp Solutions' } })
    if (!existingCompany) {
      await prisma.company.create({
        data: {
          name: 'TechCorp Solutions',
          address: '100 Business Park Dr, Tech City, TC 12345',
          phone: '+1-555-TECH',
          email: 'info@techcorp.com',
          website: 'https://techcorp.com',
          settings: {
            description: 'Leading technology solutions provider',
            workingHours: '9:00-17:00',
            workingDays: 'Monday-Friday',
            leavePolicy: '20 days annual leave, 10 days sick leave',
            timeZone: 'America/New_York'
          }
        }
      })
    }ith 

    console.log('✅ Created sample company')

    // Create sample announcements
    const adminUser = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    })

    if (adminUser) {
      await prisma.announcement.create({
        data: {
          title: 'Welcome to Q1 2024!',
          content: 'We are excited to start the new quarter with new goals and opportunities. Please review the updated policies in the HR portal.',
          type: 'GENERAL',
          priority: 'NORMAL',
          isActive: true,
          createdBy: adminUser.id
        }
      })

      await prisma.announcement.create({
        data: {
          title: 'System Maintenance Scheduled',
          content: 'Our HRMS system will undergo maintenance on February 25th from 2:00 AM to 4:00 AM. Please save your work before this time.',
          type: 'URGENT',
          priority: 'HIGH',
          isActive: true,
          endDate: new Date('2024-02-26'),
          createdBy: adminUser.id
        }
      })

      console.log('✅ Created sample announcements')
    }

    console.log('🎉 Sample data seeding completed successfully!')
    console.log('\n📊 Summary:')
    console.log(`- Departments: ${departments.length}`)
    console.log(`- Positions: ${positions.length}`)
    console.log(`- Employees: ${employeeData.length}`)
    console.log(`- Leave Requests: ${leaveRequests.length}`)
    console.log('- Company: 1')
    console.log('- Announcements: 2')

  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
