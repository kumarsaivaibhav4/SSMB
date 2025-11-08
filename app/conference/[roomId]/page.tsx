// Conference page for video meetings
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { VideoConference } from '@/components/dashboard/video-conference';
import { Loader2 } from 'lucide-react';

interface ConferencePageProps {
  params: {
    roomId: string;
  };
}

export default function ConferencePage({ params }: ConferencePageProps) {
  const router = useRouter();
  const { user, loading } = useAuth();

  /**
   * Redirect to login if user is not authenticated
   */
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-white animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading conference...</p>
        </div>
      </div>
    );
  }

  // Only render conference if user is authenticated
  if (!user) {
    return null;
  }

  return <VideoConference />;
}
