#!/bin/bash

echo "🛑 Stopping HRMS Servers..."

# Kill processes by PID if files exist
if [ -f ".backend.pid" ]; then
    BACKEND_PID=$(cat .backend.pid)
    echo "Stopping backend server (PID: $BACKEND_PID)..."
    kill $BACKEND_PID 2>/dev/null || echo "Backend already stopped"
    rm .backend.pid
fi

if [ -f ".frontend.pid" ]; then
    FRONTEND_PID=$(cat .frontend.pid)
    echo "Stopping frontend server (PID: $FRONTEND_PID)..."
    kill $FRONTEND_PID 2>/dev/null || echo "Frontend already stopped"
    rm .frontend.pid
fi

# Also kill by port (backup method)
echo "Stopping any remaining processes on ports 5000 and 5173..."
pkill -f "node.*5000" 2>/dev/null || true
pkill -f "vite.*5173" 2>/dev/null || true

echo "✅ All servers stopped"
