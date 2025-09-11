export const config = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  appName: import.meta.env.VITE_APP_NAME || 'HRMS',
} as const
