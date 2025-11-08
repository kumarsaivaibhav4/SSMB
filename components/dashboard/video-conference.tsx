// Video conference component with WebRTC functionality
// Handles video/audio streams and peer connections
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Phone,
  Share2,
  Settings,
  Users,
} from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  isAudioOn: boolean;
  isVideoOn: boolean;
}

export function VideoConference() {
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [participants] = useState<Participant[]>([
    {
      id: '1',
      name: 'You',
      isAudioOn: true,
      isVideoOn: true,
    },
  ]);
  const [roomId] = useState('ROOM-' + Math.random().toString(36).substr(2, 9).toUpperCase());
  const videoRef = useRef<HTMLVideoElement>(null);

  /**
   * Initialize local video stream on component mount
   * Requests camera and microphone permissions
   */
  useEffect(() => {
    const initializeVideo = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: true,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing media devices:', error);
      }
    };

    initializeVideo();

    // Cleanup: stop all tracks when component unmounts
    return () => {
      const currentRef = videoRef.current;
      if (currentRef && currentRef.srcObject) {
        const tracks = (currentRef.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  /**
   * Toggle audio on/off
   * Mutes/unmutes the microphone
   */
  const toggleAudio = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getAudioTracks();
      tracks.forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsAudioOn(!isAudioOn);
    }
  };

  /**
   * Toggle video on/off
   * Stops/starts the camera
   */
  const toggleVideo = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getVideoTracks();
      tracks.forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsVideoOn(!isVideoOn);
    }
  };

  /**
   * End the conference call
   * Stops all media streams and cleans up
   */
  const endCall = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
    }
    // In a real app, this would disconnect from the server
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header with room info */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-white font-bold text-lg">VidConf Meeting</h1>
          <p className="text-gray-400 text-sm">Room: {roomId}</p>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <Users className="w-5 h-5" />
          <span>{participants.length} participant{participants.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Main video area */}
      <div className="flex-1 flex items-center justify-center p-4 bg-gradient-to-b from-black to-gray-900">
        <div className="w-full max-w-4xl">
          {/* Local video stream */}
          <Card className="bg-black border-gray-800 overflow-hidden aspect-video relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {/* Video overlay with participant name */}
            <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-2 rounded-lg">
              <p className="text-white text-sm font-semibold">You</p>
            </div>
          </Card>

          {/* Remote participants grid (placeholder for future WebRTC implementation) */}
          {participants.length > 1 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {participants.slice(1).map((participant) => (
                <Card
                  key={participant.id}
                  className="bg-gray-800 border-gray-700 aspect-video flex items-center justify-center"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gray-700 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white font-bold">
                        {participant.name.charAt(0)}
                      </span>
                    </div>
                    <p className="text-white text-sm">{participant.name}</p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Control bar */}
      <div className="bg-gray-900 border-t border-gray-800 px-6 py-4 flex justify-center gap-4">
        {/* Microphone toggle */}
        <Button
          onClick={toggleAudio}
          variant={isAudioOn ? 'default' : 'destructive'}
          size="lg"
          className="rounded-full w-14 h-14 p-0 flex items-center justify-center"
        >
          {isAudioOn ? (
            <Mic className="w-6 h-6" />
          ) : (
            <MicOff className="w-6 h-6" />
          )}
        </Button>

        {/* Camera toggle */}
        <Button
          onClick={toggleVideo}
          variant={isVideoOn ? 'default' : 'destructive'}
          size="lg"
          className="rounded-full w-14 h-14 p-0 flex items-center justify-center"
        >
          {isVideoOn ? (
            <Video className="w-6 h-6" />
          ) : (
            <VideoOff className="w-6 h-6" />
          )}
        </Button>

        {/* Screen share button */}
        <Button
          variant="outline"
          size="lg"
          className="rounded-full w-14 h-14 p-0 flex items-center justify-center"
        >
          <Share2 className="w-6 h-6" />
        </Button>

        {/* Settings button */}
        <Button
          variant="outline"
          size="lg"
          className="rounded-full w-14 h-14 p-0 flex items-center justify-center"
        >
          <Settings className="w-6 h-6" />
        </Button>

        {/* End call button */}
        <Button
          onClick={endCall}
          variant="destructive"
          size="lg"
          className="rounded-full w-14 h-14 p-0 flex items-center justify-center"
        >
          <Phone className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}
