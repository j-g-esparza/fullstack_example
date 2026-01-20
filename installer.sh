#!/bin/bash
# Simple installer script for setting up the fullstack-example project

echo "Starting installation..."
# CD into the frontend directory and install dependencies
echo "Installing frontend dependencies..."
cd frontend && npm install
echo "Frontend dependencies installed."

# CD into the backend directory and install dependencies
echo "Installing backend dependencies..."
cd ../backend && npm install
echo "Backend dependencies installed."

echo "Installation complete. You can now start the development servers."