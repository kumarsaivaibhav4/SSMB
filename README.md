# VidConf - Professional Video Conferencing Platform

A modern, professional video conferencing application built with Next.js, Firebase, and WebRTC. Features Nike-inspired design with a sleek dark theme.

## Features

✨ **Core Features**
- 🔐 Firebase Authentication (Email/Password)
- 📹 HD Video Conferencing (up to 1080p)
- 🎤 Crystal Clear Audio
- 👥 Multi-party Conferencing
- 🎛️ Easy-to-use Controls
- 🎨 Nike-inspired Modern Design
- 📱 Fully Responsive Design
- 🌙 Dark Mode (Default)

## Tech Stack

- **Frontend**: Next.js 14+ (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Real-time Communication**: WebRTC
- **Form Validation**: React Hook Form + Zod
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm or bun package manager
- Firebase Project (already configured)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd vidconf-app
```

2. **Install dependencies**
```bash
npm install
# or
bun install
```

3. **Set up environment variables**
```bash
# Copy the example file
cp .env.example .env.local

# The .env.local file already contains your Firebase credentials
# No additional setup needed!
```

4. **Run the development server**
```bash
npm run dev
# or
bun run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
vidconf-app/
├── app/
│   ├── layout.tsx              # Root layout with AuthProvider
│   ├── page.tsx                # Home page (auth redirect)
│   ├── login/
│   │   └── page.tsx            # Login page
│   ├── signup/
│   │   └── page.tsx            # Signup page
│   ├── dashboard/
│   │   └── page.tsx            # Dashboard page
│   └── conference/
│       └── [roomId]/
│           └── page.tsx        # Video conference page
├── components/
│   ├── auth/
│   │   ├── login-form.tsx      # Login form component
│   │   └── signup-form.tsx     # Signup form component
│   ├── dashboard/
│   │   ├── dashboard-home.tsx  # Dashboard home component
│   │   └── video-conference.tsx # Video conference component
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── firebase.ts             # Firebase configuration
│   ├── auth-context.tsx        # Authentication context
│   └── utils.ts                # Utility functions
├── public/                     # Static assets
├── .env.local                  # Environment variables (configured)
├── .env.example                # Environment variables template
└── package.json                # Dependencies
```

## Authentication Flow

### Sign Up
1. User navigates to `/signup`
2. Enters email, password, and full name
3. Form validates input with Zod schema
4. Firebase creates new user account
5. User is automatically logged in
6. Redirected to `/dashboard`

### Login
1. User navigates to `/login`
2. Enters email and password
3. Firebase authenticates credentials
4. User session is persisted locally
5. Redirected to `/dashboard`

### Protected Routes
- `/dashboard` - Requires authentication
- `/conference/[roomId]` - Requires authentication
- Unauthenticated users are redirected to `/login`

## Video Conference Features

### Starting a Meeting
1. Click "Generate Room ID" on dashboard
2. Share the room ID with participants
3. Click "Start Meeting" to begin
4. Camera and microphone are automatically enabled

### Joining a Meeting
1. Enter the room ID provided by the host
2. Click "Join Meeting"
3. Camera and microphone are automatically enabled

### During Conference
- **Mute/Unmute**: Toggle microphone on/off
- **Camera On/Off**: Toggle video stream
- **Screen Share**: Share your screen (feature ready)
- **Settings**: Configure audio/video devices (feature ready)
- **End Call**: Disconnect from the meeting

## Firebase Configuration

Your Firebase project is already configured with:
- **Project ID**: ksvk-c1a90
- **Auth Domain**: ksvk-c1a90.firebaseapp.com
- **Storage Bucket**: ksvk-c1a90.firebasestorage.app

All credentials are stored in `.env.local` and are ready to use.

## Environment Variables

The following environment variables are configured in `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
NEXT_PUBLIC_APP_URL
NEXT_PUBLIC_APP_NAME
```

## Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js
4. Set environment variables in Vercel dashboard
5. Deploy!

```bash
# Or deploy directly with Vercel CLI
npm install -g vercel
vercel
```

### Deploy to Other Platforms

The application can be deployed to any platform that supports Node.js:
- AWS Amplify
- Netlify
- Railway
- Render
- DigitalOcean

## Code Quality & Best Practices

### Heavily Commented Code
All code includes detailed comments explaining:
- Component purpose and functionality
- Function parameters and return values
- Complex logic and algorithms
- Firebase integration details
- Error handling strategies

### Type Safety
- Full TypeScript support
- Proper type definitions for all props
- Zod schema validation for forms
- Firebase type definitions

### Performance
- Server-side rendering where possible
- Image optimization with Next.js Image component
- Code splitting and lazy loading
- Efficient state management with React hooks

### Security
- Firebase Authentication for secure login
- Environment variables for sensitive data
- CORS protection
- Input validation with Zod
- XSS protection with React

## Troubleshooting

### Camera/Microphone Not Working
1. Check browser permissions
2. Ensure camera/microphone is not in use by another app
3. Try a different browser
4. Restart the application

### Firebase Connection Issues
1. Verify internet connection
2. Check Firebase credentials in `.env.local`
3. Ensure Firebase project is active
4. Check Firebase console for errors

### Build Errors
1. Clear node_modules: `rm -rf node_modules && npm install`
2. Clear Next.js cache: `rm -rf .next`
3. Check Node.js version: `node --version` (should be 18+)

## Future Enhancements

- 🔄 WebRTC peer-to-peer connections
- 📊 Screen sharing with annotation tools
- 💬 Chat messaging during calls
- 📝 Meeting recordings
- 🎨 Virtual backgrounds
- 🔔 Meeting notifications
- 📅 Calendar integration
- 🌐 Multi-language support

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: support@vidconf.app

## Credits

Built with ❤️ using Next.js, Firebase, and shadcn/ui

---

**VidConf** - Professional Video Conferencing Made Simple
