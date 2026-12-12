import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SETTINGS } from '../config/eventConfig';
import { publicApi } from '../services/api';

const EventContext = createContext(null);

export function EventProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [announcements, setAnnouncements] = useState([]);
  const [eventLoaded, setEventLoaded] = useState(false);

  const refreshEvent = useCallback(async () => {
    try {
      const data = await publicApi.getEvent();
      if (data.settings) {
        setSettings((prev) => ({ ...prev, ...data.settings }));
      }
      if (Array.isArray(data.announcements)) {
        setAnnouncements(data.announcements);
      }
    } catch {
      // Keep default editable placeholders if offline
    } finally {
      setEventLoaded(true);
    }
  }, []);

  useEffect(() => {
    refreshEvent();
  }, [refreshEvent]);

  return (
    <EventContext.Provider value={{ settings, announcements, eventLoaded, refreshEvent }}>
      {children}
    </EventContext.Provider>
  );
}

export function useEvent() {
  const ctx = useContext(EventContext);
  if (!ctx) throw new Error('useEvent must be used inside EventProvider');
  return ctx;
}
