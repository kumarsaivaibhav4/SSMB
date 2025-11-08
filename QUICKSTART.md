# VidConf - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Clone the Repository
```bash
git clone https://github.com/kumarsaivaibhav4/SSMB.git
cd SSMB
```

### Step 2: Install Dependencies
```bash
npm install
# or
bun install
```

### Step 3: Environment Setup
The `.env.local` file is already configured with Firebase credentials. No additional setup needed!

### Step 4: Run Development Server
```bash
npm run dev
# or
bun run dev
```

### Step 5: Open in Browser
Navigate to: **http://localhost:3000**

---

## 📝 Test Credentials

You can create a new account or use test credentials:

**Email**: testuser@example.com
**Password**: password123

---

## 🎯 Quick Actions

### Create a Meeting
1. Click "Generate Room ID"
2. Copy the room ID
3. Click "Start Meeting"
4. Share the room ID with others

### Join a Meeting
1. Enter the room ID
2. Click "Join Meeting"
3. Allow camera/microphone permissions
4. Start conferencing!

---

## 🛠️ Available Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Format code
npm run format
```

---

## 📱 Features to Try

✅ **Sign Up** - Create a new account
✅ **Login** - Sign in with credentials
✅ **Dashboard** - View meeting options
✅ **Generate Room ID** - Create unique meeting IDs
✅ **Copy Room ID** - Share with others
✅ **Video Conference** - Start/join meetings
✅ **Mute/Unmute** - Control audio
✅ **Camera On/Off** - Control video
✅ **End Call** - Leave meeting

---

## 🔧 Troubleshooting

### Port 3000 Already in Use?
```bash
# Use a different port
npm run dev -- -p 3001
```

### Dependencies Not Installing?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Firebase Connection Error?
- Check internet connection
- Verify `.env.local` file exists
- Ensure Firebase project is active

---

## 📚 Documentation

- **README.md** - Full documentation
- **PROJECT_SUMMARY.md** - Project overview
- **Inline Comments** - Code documentation

---

## 🚀 Deploy to Production

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
See README.md for deployment options.

---

## 💡 Tips

1. **Camera Permissions** - Allow browser access to camera/microphone
2. **Room IDs** - Share room IDs via email or messaging
3. **Multiple Tabs** - Open multiple tabs to test joining
4. **Dark Mode** - App uses dark theme by default
5. **Responsive** - Works on mobile, tablet, desktop

---

## 🎓 Next Steps

1. ✅ Test the application
2. ✅ Create an account
3. ✅ Generate a room ID
4. ✅ Start a meeting
5. ✅ Deploy to production

---

## 📞 Need Help?

Check the README.md file for comprehensive documentation and troubleshooting guide.

---

**Happy Conferencing! 🎉**
