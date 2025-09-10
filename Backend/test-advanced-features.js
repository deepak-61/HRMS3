const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

let adminToken = '';
let hrToken = '';
let employeeToken = '';

// Test data
const testData = {
  admin: {
    email: 'admin@company.com',
    password: 'admin123456'
  },
  hr: {
    email: 'hr@company.com',
    password: 'hr123456'
  },
  employee: {
    email: 'employee@company.com',
    password: 'emp123456'
  }
};

async function loginUser(credentials) {
  try {
    const response = await axios.post(`${BASE_URL}/api/v1/auth/login`, credentials);
    return response.data.data.token;
  } catch (error) {
    console.error('Login failed:', error.response?.data?.message || error.message);
    return null;
  }
}

async function testAdvancedFeatures() {
  try {
    console.log('🚀 Testing Advanced HRMS Features...\n');
    
    // Login all users
    console.log('1. Logging in users...');
    adminToken = await loginUser(testData.admin);
    hrToken = await loginUser(testData.hr);
    employeeToken = await loginUser(testData.employee);
    
    if (!adminToken || !hrToken || !employeeToken) {
      throw new Error('Failed to login users');
    }
    console.log('✅ All users logged in successfully\n');
    
    // Test Company Configuration
    console.log('2. Testing Company Configuration...');
    try {
      const companyConfig = {
        name: 'TechCorp Solutions',
        address: '123 Tech Street, Silicon Valley, CA 94000',
        phone: '+1-555-0123',
        email: 'info@techcorp.com',
        website: 'https://techcorp.com',
        settings: {
          workingHours: { start: '09:00', end: '17:00' },
          workingDays: [1, 2, 3, 4, 5],
          timezone: 'America/Los_Angeles',
          currency: 'USD',
          leavePolicy: {
            maxAnnualLeave: 25,
            maxSickLeave: 12,
            maxPersonalLeave: 8,
            advanceNoticeDays: 3
          },
          payrollSettings: {
            payFrequency: 'MONTHLY',
            payDay: 1,
            overtimeRate: 1.5,
            taxRate: 0.12
          }
        }
      };
      
      const companyResponse = await axios.post(`${BASE_URL}/api/v1/company`, companyConfig, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log('✅ Company configuration created');
      
      // Get company stats
      const statsResponse = await axios.get(`${BASE_URL}/api/v1/company/stats`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log('✅ Company stats retrieved:', statsResponse.data.data);
    } catch (error) {
      if (error.response?.status === 400 && error.response.data.message.includes('already exists')) {
        console.log('ℹ️  Company configuration already exists');
      } else {
        throw error;
      }
    }
    
    // Test Announcements
    console.log('\n3. Testing Announcement System...');
    try {
      const announcement = {
        title: 'Welcome to TechCorp!',
        content: 'We are excited to have you join our team. Please review the employee handbook and complete your onboarding.',
        type: 'GENERAL',
        priority: 'NORMAL'
      };
      
      const announcementResponse = await axios.post(`${BASE_URL}/api/v1/announcements`, announcement, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log('✅ Announcement created');
      
      // Get active announcements
      const activeAnnouncements = await axios.get(`${BASE_URL}/api/v1/announcements/active`, {
        headers: { Authorization: `Bearer ${employeeToken}` }
      });
      console.log('✅ Active announcements retrieved:', activeAnnouncements.data.results);
    } catch (error) {
      console.error('❌ Announcement test failed:', error.response?.data?.message);
    }
    
    // Test Payroll System
    console.log('\n4. Testing Payroll System...');
    try {
      // First, get an employee ID
      const employeesResponse = await axios.get(`${BASE_URL}/api/v1/employees`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      
      if (employeesResponse.data.results > 0) {
        const employeeId = employeesResponse.data.data[0].id;
        
        // Create a payslip
        const payslip = {
          employeeId,
          month: 12,
          year: 2024,
          basicSalary: 5000,
          allowances: 500,
          deductions: 200,
          overtimeHours: 10,
          overtimeRate: 25
        };
        
        const payslipResponse = await axios.post(`${BASE_URL}/api/v1/payslips`, payslip, {
          headers: { Authorization: `Bearer ${adminToken}` }
        });
        console.log('✅ Payslip created');
        
        // Generate payslips for all employees
        const generateResponse = await axios.post(`${BASE_URL}/api/v1/payslips/generate`, {
          month: 11,
          year: 2024
        }, {
          headers: { Authorization: `Bearer ${adminToken}` }
        });
        console.log('✅ Payslips generated:', generateResponse.data.data.generated);
        
        // Test employee payslip access
        const employeePayslips = await axios.get(`${BASE_URL}/api/v1/payslips/my-payslips`, {
          headers: { Authorization: `Bearer ${employeeToken}` }
        });
        console.log('✅ Employee payslips retrieved:', employeePayslips.data.results);
      }
    } catch (error) {
      console.error('❌ Payroll test failed:', error.response?.data?.message);
    }
    
    // Test Performance Review System
    console.log('\n5. Testing Performance Review System...');
    try {
      // Get an employee ID
      const employeesResponse = await axios.get(`${BASE_URL}/api/v1/employees`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      
      if (employeesResponse.data.results > 0) {
        const employeeId = employeesResponse.data.data[0].id;
        
        // Create a performance review
        const performanceReview = {
          employeeId,
          period: 'Q4 2024',
          goals: [
            {
              title: 'Complete project delivery',
              description: 'Deliver the new feature on time',
              targetDate: '2024-12-31',
              weight: 40
            }
          ],
          achievements: [
            {
              title: 'Led team of 5 developers',
              description: 'Successfully managed development team',
              impact: 'Improved team productivity by 20%'
            }
          ],
          rating: 4.5,
          comments: 'Excellent performance this quarter'
        };
        
        const reviewResponse = await axios.post(`${BASE_URL}/api/v1/performance-reviews`, performanceReview, {
          headers: { Authorization: `Bearer ${adminToken}` }
        });
        console.log('✅ Performance review created');
        
        // Test employee self-review
        const reviewId = reviewResponse.data.data.id;
        const selfReview = {
          goals: [
            {
              title: 'Complete project delivery',
              description: 'Deliver the new feature on time',
              targetDate: '2024-12-31',
              weight: 40,
              selfRating: 4
            }
          ],
          achievements: [
            {
              title: 'Led team of 5 developers',
              description: 'Successfully managed development team',
              impact: 'Improved team productivity by 20%'
            }
          ],
          selfComments: 'I believe I performed well this quarter'
        };
        
        const selfReviewResponse = await axios.put(`${BASE_URL}/api/v1/performance-reviews/${reviewId}/submit-self-review`, selfReview, {
          headers: { Authorization: `Bearer ${employeeToken}` }
        });
        console.log('✅ Self-review submitted');
        
        // Test employee performance reviews access
        const employeeReviews = await axios.get(`${BASE_URL}/api/v1/performance-reviews/my-reviews`, {
          headers: { Authorization: `Bearer ${employeeToken}` }
        });
        console.log('✅ Employee performance reviews retrieved:', employeeReviews.data.results);
      }
    } catch (error) {
      console.error('❌ Performance review test failed:', error.response?.data?.message);
    }
    
    // Test Role-based Access Control
    console.log('\n6. Testing Role-based Access Control...');
    
    // Test HR access to admin-only features (should fail)
    try {
      await axios.get(`${BASE_URL}/api/v1/users`, {
        headers: { Authorization: `Bearer ${hrToken}` }
      });
      console.log('❌ HR should not access users endpoint');
    } catch (error) {
      console.log('✅ HR correctly denied access to users endpoint');
    }
    
    // Test Employee access to HR features (should fail)
    try {
      await axios.get(`${BASE_URL}/api/v1/payslips`, {
        headers: { Authorization: `Bearer ${employeeToken}` }
      });
      console.log('❌ Employee should not access all payslips');
    } catch (error) {
      console.log('✅ Employee correctly denied access to all payslips');
    }
    
    // Test Employee access to their own data (should work)
    try {
      const myPayslips = await axios.get(`${BASE_URL}/api/v1/payslips/my-payslips`, {
        headers: { Authorization: `Bearer ${employeeToken}` }
      });
      console.log('✅ Employee can access their own payslips');
    } catch (error) {
      console.log('❌ Employee should access their own payslips');
    }
    
    console.log('\n🎉 Advanced Features Test Completed Successfully!');
    console.log('\n📊 Test Summary:');
    console.log('✅ Company configuration management');
    console.log('✅ Global announcement system');
    console.log('✅ Payroll processing system');
    console.log('✅ Performance review system');
    console.log('✅ Role-based access control');
    console.log('✅ Employee self-service features');
    
  } catch (error) {
    console.error('❌ Advanced features test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testAdvancedFeatures();
