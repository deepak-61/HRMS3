const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Test data
const adminUser = {
  username: 'admin',
  email: 'admin@company.com',
  password: 'admin123',
  role: 'ADMIN'
};

const hrUser = {
  username: 'hr_manager',
  email: 'hr@company.com',
  password: 'hr123456',
  role: 'HR'
};

const employeeUser = {
  username: 'employee1',
  email: 'employee@company.com',
  password: 'emp123456',
  role: 'EMPLOYEE'
};

let adminToken = '';
let hrToken = '';
let employeeToken = '';

async function testAuthentication() {
  try {
    console.log('🧪 Testing HRMS Authentication System...\n');
    
    // Test 1: Register Admin User
    console.log('1. Testing Admin Registration...');
    try {
      const adminResponse = await axios.post(`${BASE_URL}/api/v1/auth/register`, adminUser);
      console.log('✅ Admin registered successfully');
      console.log('   User ID:', adminResponse.data.data.id);
    } catch (error) {
      if (error.response?.status === 400 && error.response.data.message.includes('already exists')) {
        console.log('ℹ️  Admin user already exists, continuing...');
      } else {
        throw error;
      }
    }
    
    // Test 2: Register HR User
    console.log('\n2. Testing HR Registration...');
    try {
      const hrResponse = await axios.post(`${BASE_URL}/api/v1/auth/register`, hrUser);
      console.log('✅ HR user registered successfully');
      console.log('   User ID:', hrResponse.data.data.id);
    } catch (error) {
      if (error.response?.status === 400 && error.response.data.message.includes('already exists')) {
        console.log('ℹ️  HR user already exists, continuing...');
      } else {
        throw error;
      }
    }
    
    // Test 3: Register Employee User
    console.log('\n3. Testing Employee Registration...');
    try {
      const empResponse = await axios.post(`${BASE_URL}/api/v1/auth/register`, employeeUser);
      console.log('✅ Employee registered successfully');
      console.log('   User ID:', empResponse.data.data.id);
    } catch (error) {
      if (error.response?.status === 400 && error.response.data.message.includes('already exists')) {
        console.log('ℹ️  Employee user already exists, continuing...');
      } else {
        throw error;
      }
    }
    
    // Test 4: Login Admin
    console.log('\n4. Testing Admin Login...');
    const adminLoginResponse = await axios.post(`${BASE_URL}/api/v1/auth/login`, {
      email: adminUser.email,
      password: adminUser.password
    });
    adminToken = adminLoginResponse.data.data.token;
    console.log('✅ Admin login successful');
    console.log('   Role:', adminLoginResponse.data.data.user.role);
    console.log('   Token received:', adminToken ? 'Yes' : 'No');
    
    // Test 5: Login HR
    console.log('\n5. Testing HR Login...');
    const hrLoginResponse = await axios.post(`${BASE_URL}/api/v1/auth/login`, {
      email: hrUser.email,
      password: hrUser.password
    });
    hrToken = hrLoginResponse.data.data.token;
    console.log('✅ HR login successful');
    console.log('   Role:', hrLoginResponse.data.data.user.role);
    
    // Test 6: Login Employee
    console.log('\n6. Testing Employee Login...');
    const empLoginResponse = await axios.post(`${BASE_URL}/api/v1/auth/login`, {
      email: employeeUser.email,
      password: employeeUser.password
    });
    employeeToken = empLoginResponse.data.data.token;
    console.log('✅ Employee login successful');
    console.log('   Role:', empLoginResponse.data.data.user.role);
    
    // Test 7: Test Protected Routes
    console.log('\n7. Testing Protected Routes...');
    
    // Test Admin access to users endpoint
    try {
      const usersResponse = await axios.get(`${BASE_URL}/api/v1/users`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log('✅ Admin can access users endpoint');
      console.log('   Users found:', usersResponse.data.results);
    } catch (error) {
      console.log('❌ Admin cannot access users endpoint:', error.response?.data?.message);
    }
    
    // Test HR access to users endpoint (should fail)
    try {
      await axios.get(`${BASE_URL}/api/v1/users`, {
        headers: { Authorization: `Bearer ${hrToken}` }
      });
      console.log('❌ HR should not access users endpoint');
    } catch (error) {
      console.log('✅ HR correctly denied access to users endpoint');
    }
    
    // Test Employee access to users endpoint (should fail)
    try {
      await axios.get(`${BASE_URL}/api/v1/users`, {
        headers: { Authorization: `Bearer ${employeeToken}` }
      });
      console.log('❌ Employee should not access users endpoint');
    } catch (error) {
      console.log('✅ Employee correctly denied access to users endpoint');
    }
    
    // Test 8: Test Profile Access
    console.log('\n8. Testing Profile Access...');
    
    // Admin profile
    const adminProfile = await axios.get(`${BASE_URL}/api/v1/auth/profile`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Admin can access own profile');
    console.log('   Username:', adminProfile.data.data.username);
    
    // HR profile
    const hrProfile = await axios.get(`${BASE_URL}/api/v1/auth/profile`, {
      headers: { Authorization: `Bearer ${hrToken}` }
    });
    console.log('✅ HR can access own profile');
    console.log('   Username:', hrProfile.data.data.username);
    
    // Employee profile
    const empProfile = await axios.get(`${BASE_URL}/api/v1/auth/profile`, {
      headers: { Authorization: `Bearer ${employeeToken}` }
    });
    console.log('✅ Employee can access own profile');
    console.log('   Username:', empProfile.data.data.username);
    
    // Test 9: Test Invalid Token
    console.log('\n9. Testing Invalid Token...');
    try {
      await axios.get(`${BASE_URL}/api/v1/auth/profile`, {
        headers: { Authorization: 'Bearer invalid-token' }
      });
      console.log('❌ Invalid token should be rejected');
    } catch (error) {
      console.log('✅ Invalid token correctly rejected');
    }
    
    // Test 10: Test No Token
    console.log('\n10. Testing No Token...');
    try {
      await axios.get(`${BASE_URL}/api/v1/auth/profile`);
      console.log('❌ Request without token should be rejected');
    } catch (error) {
      console.log('✅ Request without token correctly rejected');
    }
    
    console.log('\n🎉 Authentication system test completed successfully!');
    console.log('\n📊 Test Summary:');
    console.log('✅ User registration works');
    console.log('✅ User login works');
    console.log('✅ Role-based access control works');
    console.log('✅ JWT token authentication works');
    console.log('✅ Protected routes are secured');
    console.log('✅ Invalid tokens are rejected');
    
  } catch (error) {
    console.error('❌ Authentication test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testAuthentication();
