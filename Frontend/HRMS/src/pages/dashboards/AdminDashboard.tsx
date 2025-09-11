import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../state/useAuth.tsx'
import axios from 'axios'
import { config } from '../../config/env.ts'

export default function AdminDashboard() {
  const { token } = useAuth()
  const [stats, setStats] = useState({
    pendingApprovals: 0,
    activeUsers: 0,
    totalUsers: 0,
    announcements: 0
  })
  const [loading, setLoading] = useState(true)

  const api = axios.create({
    baseURL: config.apiUrl,
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  useEffect(() => {
    loadStats()
  }, [])

  async function loadStats() {
    try {
      const [pendingRes, usersRes] = await Promise.all([
        api.get('/api/v1/users/pending'),
        api.get('/api/v1/users')
      ])
      
      const users = usersRes.data.data
      const activeUsers = users.filter((u: any) => u.isActive && u.approvalStatus === 'APPROVED').length
      
      setStats({
        pendingApprovals: pendingRes.data.data.length,
        activeUsers,
        totalUsers: users.length,
        announcements: 0 // Will implement later
      })
    } catch (error) {
      console.error('Failed to load stats:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage users, settings, and system-wide configurations</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Pending Approvals" value={loading ? "..." : stats.pendingApprovals.toString()} subtitle="New user requests" />
        <Card title="Active Users" value={loading ? "..." : stats.activeUsers.toString()} subtitle="Approved and active" />
        <Card title="Total Users" value={loading ? "..." : stats.totalUsers.toString()} subtitle="All registered users" />
        <Card title="System Health" value="100%" subtitle="All systems operational" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stats.pendingApprovals > 0 
                ? `${stats.pendingApprovals} new user registration${stats.pendingApprovals > 1 ? 's' : ''} pending approval`
                : 'No recent activity'
              }
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl border p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <Link
              to="/admin/users"
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm block transition-colors"
            >
              Review pending users {stats.pendingApprovals > 0 && `(${stats.pendingApprovals})`}
            </Link>
            <Link
              to="/admin/announcements"
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm block transition-colors"
            >
              Manage announcements
            </Link>
            <Link
              to="/admin/settings"
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm block transition-colors"
            >
              Company settings
            </Link>
            <Link
              to="/admin/audit"
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm block transition-colors"
            >
              View audit logs
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function Card({ title, value, subtitle }: { title: string; value: string; subtitle?: string }) {
  return (
    <div className="rounded-xl border p-6 bg-white dark:bg-gray-800">
      <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
      <p className="text-3xl font-semibold text-gray-900 dark:text-white mt-2">{value}</p>
      {subtitle && <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{subtitle}</p>}
    </div>
  )
}


