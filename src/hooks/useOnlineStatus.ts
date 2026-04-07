'use client';
import { useState, useEffect } from 'react';

interface OnlineStatus {
  isOnline: boolean;
  lastOnlineTime: number | null;
}

export function useOnlineStatus(): OnlineStatus {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [lastOnlineTime, setLastOnlineTime] = useState<number | null>(
    typeof navigator !== 'undefined' && navigator.onLine ? Date.now() : null
  );

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
      setLastOnlineTime(Date.now());
    }

    function handleOffline() {
      setIsOnline(false);
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return { isOnline, lastOnlineTime };
}
