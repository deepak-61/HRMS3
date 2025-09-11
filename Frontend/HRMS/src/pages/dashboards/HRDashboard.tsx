import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '../../state/useAuth.tsx'
import axios from 'axios'
import { config } from '../../config/env.ts'

type DashboardStats = {
  totalEmployees: number
  pendingLeaves: number
  payrollTasks: number
  performanceReviews: number
}

type LeaveRequest = {
  id: string
  startDate: string
  endDate: string
  type: string
  status: string
  employee: {
    firstName: string
    lastName: string
  }
}

export default function HRDashboard() {
  const { token } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    totalEmployees: 0,
    pendingLeaves: 0,
    payrollTasks: 0,
    performanceReviews: 0
  })
  const [recentLeaves, setRecentLeaves] = useState<LeaveRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const api = axios.create({
    baseURL: config.apiUrl,
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  useEffect(() => {
    loadDashboardData()
  }, [])

  async function loadDashboardData() {
    try {
      setLoading(true)
      setError(null)

      // Fetch all data in parallel
      const [employeesRes, leavesRes, performanceRes] = await Promise.all([
        api.get('/api/v1/employees').catch(() => ({ data: { data: [] } })),
        api.get('/api/v1/leaves?status=PENDING').catch(() => ({ data: { data: [] } })),
        api.get('/api/v1/performance-reviews?status=PENDING').catch(() => ({ data: { data: [] } }))
      ])

      const employees = employeesRes.data.data || []
      const pendingLeaves = leavesRes.data.data || []
      const draftReviews = performanceRes.data.data || []

      setStats({
        totalEmployees: employees.filter((emp: any) => emp.isActive).length,
        pendingLeaves: pendingLeaves.length,
        payrollTasks: 0, // Will be calculated based on current month
        performanceReviews: draftReviews.length
      })

      // Set recent leave requests (last 5)
      setRecentLeaves(pendingLeaves.slice(0, 5))

    } catch (error) {
      console.error('Failed to load dashboard data:', error)
      setError('Failed to load dashboard data. Please check if the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
              <button 
                onClick={loadDashboardData}
                className="mt-2 text-sm bg-red-100 dark:bg-red-800 hover:bg-red-200 dark:hover:bg-red-700 px-3 py-1 rounded transition-colors"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }


  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">HR Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Manage employees, leaves, payroll, and performance</p>
          </div>
          <div className="hidden md:flex items-center space-x-3">
            <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg border shadow-sm">
              <span className="text-sm text-gray-500 dark:text-gray-400">Last updated:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white ml-1">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
            <button 
              onClick={loadDashboardData}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card 
          title="Total Employees" 
          value={stats.totalEmployees.toString()} 
          subtitle="Active employees" 
          icon="👥"
          color="blue"
        />
        <Card 
          title="Pending Leaves" 
          value={stats.pendingLeaves.toString()} 
          subtitle="Awaiting approval" 
          icon="📅"
          color="yellow"
        />
        <Card 
          title="Payroll Tasks" 
          value={stats.payrollTasks.toString()} 
          subtitle="This month" 
          icon="💰"
          color="green"
        />
        <Card 
          title="Performance Reviews" 
          value={stats.performanceReviews.toString()} 
          subtitle="Due this quarter" 
          icon="⭐"
          color="purple"
        />
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Leave Requests</h3>
            <Link 
              to="/hr/leave" 
              className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
            >
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentLeaves.length === 0 ? (
              <div className="text-sm text-gray-600 dark:text-gray-400 text-center py-4">
                No pending requests
              </div>
            ) : (
              recentLeaves.map((leave) => (
                <div key={leave.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {leave.employee.firstName} {leave.employee.lastName}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {leave.type} • {new Date(leave.startDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded-full">
                    {leave.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Link
              to="/hr/employees"
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm block transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
            >
              <div className="flex items-center">
                <span className="mr-3">👥</span>
                <div>
                  <div className="font-medium">Manage Employees</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Add, edit, or view employee records</div>
                </div>
              </div>
            </Link>
            <Link
              to="/hr/leave"
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm block transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
            >
              <div className="flex items-center">
                <span className="mr-3">📅</span>
                <div>
                  <div className="font-medium">Review Leave Requests</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Approve or reject employee leave requests</div>
                </div>
              </div>
            </Link>
            <Link
              to="/hr/payroll"
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm block transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
            >
              <div className="flex items-center">
                <span className="mr-3">💰</span>
                <div>
                  <div className="font-medium">Generate Payslips</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Create and manage employee payslips</div>
                </div>
              </div>
            </Link>
            <Link
              to="/hr/reviews"
              className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm block transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
            >
              <div className="flex items-center">
                <span className="mr-3">⭐</span>
                <div>
                  <div className="font-medium">Performance Reviews</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Conduct employee performance evaluations</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
      
    </div>
  )
}

function Card({ 
  title, 
  value, 
  subtitle, 
  icon, 
  color = 'blue' 
}: { 
  title: string
  value: string
  subtitle?: string
  icon?: string
  color?: 'blue' | 'yellow' | 'green' | 'purple' | 'red'
}) {
  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/30 border-blue-200 dark:border-blue-700',
    yellow: 'bg-gradient-to-br from-yellow-50 to-orange-100 dark:from-yellow-900/20 dark:to-orange-800/30 border-yellow-200 dark:border-yellow-700',
    green: 'bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-800/30 border-green-200 dark:border-green-700',
    purple: 'bg-gradient-to-br from-purple-50 to-indigo-100 dark:from-purple-900/20 dark:to-indigo-800/30 border-purple-200 dark:border-purple-700',
    red: 'bg-gradient-to-br from-red-50 to-pink-100 dark:from-red-900/20 dark:to-pink-800/30 border-red-200 dark:border-red-700'
  }

  const textColors = {
    blue: 'text-blue-600 dark:text-blue-400',
    yellow: 'text-yellow-600 dark:text-yellow-400',
    green: 'text-green-600 dark:text-green-400',
    purple: 'text-purple-600 dark:text-purple-400',
    red: 'text-red-600 dark:text-red-400'
  }

  return (
    <div className={`rounded-xl border p-6 shadow-sm hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{title}</p>
          <p className={`text-4xl font-bold mt-3 ${textColors[color]} tracking-tight`}>
            {value}
          </p>
          {subtitle && <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">{subtitle}</p>}
        </div>
        {icon && (
          <div className="ml-4 bg-white dark:bg-gray-700 p-3 rounded-full shadow-sm">
            <span className="text-3xl">{icon}</span>
          </div>
        )}
      </div>
    </div>
  )
}


