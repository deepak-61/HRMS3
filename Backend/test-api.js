const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testAPI() {
  try {
    console.log('🧪 Testing HRMS API endpoints...');
    
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check:', healthResponse.data);
    
    // Test departments endpoint
    console.log('2. Testing departments endpoint...');
    const departmentsResponse = await axios.get(`${BASE_URL}/api/v1/departments`);
    console.log(`✅ Departments: ${departmentsResponse.data.results} found`);
    
    // Test positions endpoint
    console.log('3. Testing positions endpoint...');
    const positionsResponse = await axios.get(`${BASE_URL}/api/v1/positions`);
    console.log(`✅ Positions: ${positionsResponse.data.results} found`);
    
    // Test employees endpoint
    console.log('4. Testing employees endpoint...');
    const employeesResponse = await axios.get(`${BASE_URL}/api/v1/employees`);
    console.log(`✅ Employees: ${employeesResponse.data.results} found`);
    
    console.log('🎉 API tests completed successfully!');
    
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ Server is not running. Please start the server first with: npm run dev');
    } else {
      console.error('❌ API test failed:', error.message);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
    }
  }
}

testAPI();
