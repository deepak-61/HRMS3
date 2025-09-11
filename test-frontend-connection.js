const axios = require('axios');

async function testFrontendConnection() {
  const baseURL = 'http://localhost:5000';
  
  try {
    console.log('🧪 Testing Frontend-Backend Connection...\n');
    
    // Test 1: Health Check
    console.log('1. Testing Health Check...');
    const healthResponse = await axios.get(`${baseURL}/health`);
    console.log('✅ Health Check:', healthResponse.data.message);
    
    // Test 2: HR Login
    console.log('\n2. Testing HR Login...');
    const loginResponse = await axios.post(`${baseURL}/api/v1/auth/login`, {
      email: 'hr@hrms.com',
      password: 'hr123456'
    });
    const token = loginResponse.data.data.token;
    console.log('✅ HR Login successful');
    
    // Test 3: Get Employees
    console.log('\n3. Testing Employees API...');
    const employeesResponse = await axios.get(`${baseURL}/api/v1/employees`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`✅ Employees API: ${employeesResponse.data.results} employees found`);
    
    // Test 4: Get Leaves
    console.log('\n4. Testing Leaves API...');
    const leavesResponse = await axios.get(`${baseURL}/api/v1/leaves`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`✅ Leaves API: ${leavesResponse.data.results} leaves found`);
    
    // Test 5: Get Performance Reviews
    console.log('\n5. Testing Performance Reviews API...');
    const reviewsResponse = await axios.get(`${baseURL}/api/v1/performance-reviews`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`✅ Performance Reviews API: ${reviewsResponse.data.results} reviews found`);
    
    // Test 6: Get Payslips
    console.log('\n6. Testing Payslips API...');
    const payslipsResponse = await axios.get(`${baseURL}/api/v1/payslips`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`✅ Payslips API: ${payslipsResponse.data.results} payslips found`);
    
    console.log('\n🎉 All API endpoints are working correctly!');
    console.log('\n📊 Dashboard Data Summary:');
    console.log(`   - Total Employees: ${employeesResponse.data.results}`);
    console.log(`   - Total Leaves: ${leavesResponse.data.results}`);
    console.log(`   - Total Performance Reviews: ${reviewsResponse.data.results}`);
    console.log(`   - Total Payslips: ${payslipsResponse.data.results}`);
    
  } catch (error) {
    console.error('❌ Error testing APIs:', error.response?.data || error.message);
  }
}

testFrontendConnection();
