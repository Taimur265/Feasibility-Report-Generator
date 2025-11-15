# Installation Guide

## Quick Start

### Prerequisites Check

Before installation, ensure you have:

```bash
# Check Node.js version (should be v14+)
node --version

# Check npm version
npm --version

# Optional: Check MongoDB (if using database)
mongod --version
```

### One-Command Installation

```bash
# Clone, install, and start
git clone https://github.com/yourusername/feasibility-report-generator.git
cd feasibility-report-generator
npm run install-all
cp .env.example .env
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Detailed Installation Steps

### 1. System Requirements

**Minimum Requirements:**
- Node.js: v14.0.0 or higher
- npm: v6.0.0 or higher
- RAM: 2GB minimum
- Disk Space: 500MB

**Optional:**
- MongoDB: v4.0 or higher (for data persistence)

### 2. Installing Node.js

#### Windows
1. Download from [nodejs.org](https://nodejs.org/)
2. Run the installer
3. Verify installation:
```bash
node --version
npm --version
```

#### macOS
```bash
# Using Homebrew
brew install node

# Verify
node --version
```

#### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node --version
```

### 3. Installing MongoDB (Optional)

#### Windows
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer
3. Start MongoDB service

#### macOS
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu)
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

### 4. Project Installation

```bash
# 1. Clone repository
git clone https://github.com/yourusername/feasibility-report-generator.git
cd feasibility-report-generator

# 2. Install all dependencies (root + client)
npm run install-all

# Alternative: Install separately
npm install              # Backend dependencies
cd client && npm install # Frontend dependencies
cd ..

# 3. Configure environment
cp .env.example .env
```

### 5. Environment Configuration

Edit `.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration (Optional)
MONGODB_URI=mongodb://localhost:27017/feasibility-reports

# For MongoDB Atlas (cloud database)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/feasibility-reports
```

### 6. Running the Application

#### Development Mode
```bash
# Start both frontend and backend
npm run dev

# Or start separately:
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

#### Production Mode
```bash
# Build React app
npm run build

# Start production server
npm start
```

## Verification

### Test Backend Server

```bash
# Test API endpoint
curl http://localhost:5000/api/reports

# Expected response:
{"success":true,"reports":[]}
```

### Test Frontend

1. Open browser to http://localhost:3000
2. You should see the Feasibility Report Generator homepage
3. Try filling out the form

## Common Installation Issues

### Issue 1: Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Find process using port 5000
lsof -ti:5000

# Kill the process
lsof -ti:5000 | xargs kill -9

# Or change port in .env
PORT=5001
```

### Issue 2: Module Not Found

**Error:** `Error: Cannot find module 'express'`

**Solution:**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue 3: MongoDB Connection Failed

**Error:** `MongoNetworkError: failed to connect`

**Solution:**
- Ensure MongoDB is running: `sudo systemctl start mongod`
- Check MongoDB URI in `.env`
- Or comment out MONGODB_URI to run without database

### Issue 4: React Build Errors

**Error:** Build fails during `npm run build`

**Solution:**
```bash
# Clear React cache
cd client
rm -rf node_modules package-lock.json build
npm install
npm run build
```

### Issue 5: Permission Errors

**Error:** `EACCES: permission denied`

**Solution:**
```bash
# Fix npm permissions (Linux/Mac)
sudo chown -R $USER:$USER ~/.npm
sudo chown -R $USER:$USER node_modules

# Or use sudo (not recommended)
sudo npm install
```

## Docker Installation (Alternative)

### Using Docker Compose

1. Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/feasibility-reports
    depends_on:
      - mongo

  mongo:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

2. Create `Dockerfile`:

```dockerfile
FROM node:16-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source
COPY . .

# Build React app
WORKDIR /app/client
RUN npm install && npm run build

# Start server
WORKDIR /app
EXPOSE 5000
CMD ["npm", "start"]
```

3. Run:

```bash
docker-compose up -d
```

## Platform-Specific Notes

### Windows
- Use Git Bash or PowerShell
- MongoDB runs as a Windows Service
- Firewall may block ports - add exceptions

### macOS
- Use Terminal
- May need Xcode Command Line Tools: `xcode-select --install`
- Use Homebrew for package management

### Linux
- Use native terminal
- May need sudo for some commands
- Check firewall: `sudo ufw allow 5000`

## Next Steps

After successful installation:

1. **Read the User Guide**: See README.md for usage instructions
2. **Configure Settings**: Adjust `.env` as needed
3. **Test the Application**: Create a sample feasibility report
4. **Explore the Code**: Check out the project structure

## Getting Help

If you encounter issues:

1. Check this installation guide
2. Review error messages carefully
3. Search GitHub issues
4. Create a new issue with:
   - Your OS and version
   - Node.js version
   - Error messages
   - Steps to reproduce

## Uninstallation

```bash
# Stop the application
# Press Ctrl+C in terminal

# Remove project files
cd ..
rm -rf feasibility-report-generator

# Remove MongoDB (optional)
# Windows: Uninstall via Control Panel
# macOS: brew uninstall mongodb-community
# Linux: sudo apt-get remove mongodb-org
```

---

**Happy Analyzing! 📊**
