// Dashboard home page component
// Shows meeting options and recent meetings
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Plus,
  Video,
  Users,
  Settings,
  LogOut,
  Copy,
  Check,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export function DashboardHome() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [roomId, setRoomId] = useState('');
  const [copied, setCopied] = useState(false);
  const [newRoomId, setNewRoomId] = useState('');

  /**
   * Generate a new meeting room ID
   * Creates a unique identifier for the conference
   */
  const generateNewMeeting = () => {
    const id = 'ROOM-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    setNewRoomId(id);
  };

  /**
   * Start a new meeting
   * Navigates to the video conference page
   */
  const startMeeting = () => {
    if (newRoomId) {
      router.push(`/conference/${newRoomId}`);
    }
  };

  /**
   * Join an existing meeting
   * Validates room ID and navigates to conference
   */
  const joinMeeting = () => {
    if (roomId.trim()) {
      router.push(`/conference/${roomId}`);
    }
  };

  /**
   * Copy room ID to clipboard
   * Shows confirmation feedback
   */
  const copyToClipboard = () => {
    navigator.clipboard.writeText(newRoomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /**
   * Handle user logout
   * Signs out from Firebase and redirects to login
   */
  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Navigation header */}
      <nav className="bg-gray-900/50 backdrop-blur border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-black font-black text-lg">VC</span>
            </div>
            <h1 className="text-white font-black text-xl">VidConf</h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-sm">{user?.email}</span>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome section */}
        <div className="mb-12">
          <h2 className="text-4xl font-black text-white mb-2">
            Welcome back, {user?.email?.split('@')[0]}!
          </h2>
          <p className="text-gray-400">
            Start a new meeting or join an existing one
          </p>
        </div>

        {/* Main action cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Start new meeting card */}
          <Card className="bg-gray-900/50 backdrop-blur border-gray-800 p-8 hover:border-gray-700 transition-all">
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <Plus className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Start a Meeting</h3>
            <p className="text-gray-400 text-sm mb-6">
              Create a new meeting room and invite others to join
            </p>

            {newRoomId ? (
              <div className="space-y-4">
                <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                  <code className="text-white font-mono text-sm">{newRoomId}</code>
                  <Button
                    onClick={copyToClipboard}
                    size="sm"
                    variant="ghost"
                    className="gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                <Button
                  onClick={startMeeting}
                  className="w-full bg-white text-black font-bold hover:bg-gray-100"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Start Meeting
                </Button>
              </div>
            ) : (
              <Button
                onClick={generateNewMeeting}
                className="w-full bg-white text-black font-bold hover:bg-gray-100"
              >
                <Plus className="w-4 h-4 mr-2" />
                Generate Room ID
              </Button>
            )}
          </Card>

          {/* Join meeting card */}
          <Card className="bg-gray-900/50 backdrop-blur border-gray-800 p-8 hover:border-gray-700 transition-all">
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Join a Meeting</h3>
            <p className="text-gray-400 text-sm mb-6">
              Enter a room ID to join an existing meeting
            </p>

            <div className="space-y-4">
              <Input
                placeholder="Enter room ID (e.g., ROOM-ABC123)"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
              <Button
                onClick={joinMeeting}
                disabled={!roomId.trim()}
                className="w-full bg-white text-black font-bold hover:bg-gray-100 disabled:opacity-50"
              >
                <Users className="w-4 h-4 mr-2" />
                Join Meeting
              </Button>
            </div>
          </Card>
        </div>

        {/* Features section */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <Card className="bg-gray-900/50 backdrop-blur border-gray-800 p-6">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mb-4">
              <Video className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-white font-bold mb-2">HD Video</h4>
            <p className="text-gray-400 text-sm">
              Crystal clear video quality up to 1080p
            </p>
          </Card>

          {/* Feature 2 */}
          <Card className="bg-gray-900/50 backdrop-blur border-gray-800 p-6">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-white font-bold mb-2">Multi-Party</h4>
            <p className="text-gray-400 text-sm">
              Connect with multiple participants simultaneously
            </p>
          </Card>

          {/* Feature 3 */}
          <Card className="bg-gray-900/50 backdrop-blur border-gray-800 p-6">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center mb-4">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-white font-bold mb-2">Easy Controls</h4>
            <p className="text-gray-400 text-sm">
              Simple and intuitive meeting controls
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
