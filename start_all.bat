@echo off
echo Starting Project...
echo ========================================
echo NOTE: Since MongoDB is not installed, an in-memory database will be used.
echo Data will be reset when you stop this script.
echo ========================================

cd backend
start /B node server.js
cd ..
cd frontend
echo Starting Frontend...
call ng serve
