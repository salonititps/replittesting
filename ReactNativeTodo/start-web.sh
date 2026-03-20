#!/bin/bash
set -e

# Start the proxy on port 5000 → 19006
node proxy.js &
PROXY_PID=$!

# Wait for proxy to be ready
sleep 1

# Start Expo web on port 19006
DANGEROUSLY_DISABLE_HOST_CHECK=true npx expo start --web

# Cleanup proxy on exit
kill $PROXY_PID 2>/dev/null || true
