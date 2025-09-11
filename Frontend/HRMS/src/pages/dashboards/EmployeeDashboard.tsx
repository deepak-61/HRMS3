import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useAuth } from '../../state/useAuth.tsx'
import axios from 'axios'
import { config } from '../../config/env.ts'

type EmployeeStats = {
  totalLeaves: number
  pendingLeaves: number
  approvedLeaves: number
  totalPayslips: number
}

export default function EmployeeDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState<EmployeeStats>({
    totalLeaves: 0,
    pendingLeaves: 0,
    approvedLeaves: 0,
    totalPayslips: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadDashboardData()
  }, [])

  async function loadDashboardData() {
    try {
      setLoading(true)
      setError(null)

      // Fetch employee data
      const [leavesRes, payslipsRes] = await Promise.all([
        axios.get(`${config.apiUrl}/api/v1/leaves`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }).catch(() => ({ data: { data: [] } })),
        axios.get(`${config.apiUrl}/api/v1/payslips`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }).catch(() => ({ data: { data: [] } }))
      ])

      const leaves = leavesRes.data.data || []
      const payslips = payslipsRes.data.data || []

      setStats({
        totalLeaves: leaves.length,
        pendingLeaves: leaves.filter((l: any) => l.status === 'PENDING').length,
        approvedLeaves: leaves.filter((l: any) => l.status === 'APPROVED').length,
        totalPayslips: payslips.length
      })
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
      setError('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl border p-6">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                Error loading dashboard
              </h3>
              <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                {error}
              </div>
              <div className="mt-4">
                <button
                  onClick={loadDashboardData}
                  className="bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200 px-3 py-2 rounded-md text-sm font-medium hover:bg-red-200 dark:hover:bg-red-700"
                >
                  Try again
                </button>
              </div>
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Employee Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back, {user?.username}!</p>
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
          title="Total Leaves" 
          value={stats.totalLeaves.toString()} 
          subtitle="All time"
          icon="📅"
          color="blue"
        />
        <Card 
          title="Pending Leaves" 
          value={stats.pendingLeaves.toString()} 
          subtitle="Awaiting approval"
          icon="⏳"
          color="yellow"
        />
        <Card 
          title="Approved Leaves" 
          value={stats.approvedLeaves.toString()} 
          subtitle="This year"
          icon="✅"
          color="green"
        />
        <Card 
          title="Payslips" 
          value={stats.totalPayslips.toString()} 
          subtitle="Available"
          icon="💰"
          color="purple"
        />
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/employee/profile"
              className="flex items-center p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 text-lg">👤</span>
                </div>
              </div>
              <div className="ml-4">
                <div className="text-sm font-medium text-gray-900 dark:text-white">Update Profile</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Manage your personal information</div>
              </div>
            </Link>
            
            <Link
              to="/employee/leaves"
              className="flex items-center p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 text-lg">📝</span>
                </div>
              </div>
              <div className="ml-4">
                <div className="text-sm font-medium text-gray-900 dark:text-white">Request Leave</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Submit a new leave request</div>
              </div>
            </Link>
            
            <Link
              to="/employee/payslips"
              className="flex items-center p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600 dark:text-purple-400 text-lg">💳</span>
                </div>
              </div>
              <div className="ml-4">
                <div className="text-sm font-medium text-gray-900 dark:text-white">View Payslips</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Download your salary slips</div>
              </div>
            </Link>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
              <span>Welcome to your employee dashboard!</span>
            </div>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
              <span>Your profile is set up and ready to use.</span>
            </div>
            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
              <span>You can now request leaves and view payslips.</span>
            </div>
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
  color 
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
    <div className={`rounded-xl border p-6 shadow-sm hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 ${colorClasses[color || 'blue']}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{title}</p>
          <p className={`text-4xl font-bold mt-3 ${textColors[color || 'blue']} tracking-tight`}>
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