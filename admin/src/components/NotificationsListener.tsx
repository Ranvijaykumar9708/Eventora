'use client';

import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { toast } from 'sonner';

export default function NotificationsListener() {
  useEffect(() => {
    // Connect to the NestJS WebSocket Gateway (port 3000)
    const socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000');

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('admin-updates', (data: { title: string; message: string }) => {
      // Display a beautiful toast notification when an event is received
      toast.success(data.title, {
        description: data.message,
        duration: 5000,
        position: 'top-right',
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return null; // This component doesn't render anything visible
}
