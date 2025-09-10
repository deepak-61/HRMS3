const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testBackend() {
  try {
    console.log('🔍 Testing backend setup...');
    
    // Test database connection
    console.log('1. Testing database connection...');
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Test if we can query the database
    console.log('2. Testing database queries...');
    const departments = await prisma.department.findMany();
    console.log(`✅ Found ${departments.length} departments`);
    
    const positions = await prisma.position.findMany();
    console.log(`✅ Found ${positions.length} positions`);
    
    const employees = await prisma.employee.findMany();
    console.log(`✅ Found ${employees.length} employees`);
    
    console.log('🎉 Backend test completed successfully!');
    
  } catch (error) {
    console.error('❌ Backend test failed:', error.message);
    console.error('Full error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testBackend();
