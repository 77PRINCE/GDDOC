import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import { Animated, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// ─── Types ────────────────────────────────────────────────────────────────────
type NotificationType = 'success' | 'info' | 'warning';

type Notification = {
  id: number;
  message: string;
  type: NotificationType;
  icon: string;
};

type NotificationContextType = {
  notify: (message: string, type?: NotificationType, icon?: string) => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotification must be used inside NotificationProvider');
  return ctx;
}

// ─── Individual Toast ─────────────────────────────────────────────────────────
function Toast({ notification, onDone }: { notification: Notification; onDone: () => void }) {
  const slideY = useRef(new Animated.Value(-80)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    // Slide in
    Animated.parallel([
      Animated.spring(slideY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 16,
        stiffness: 160,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();

    // Hold, then slide out
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(slideY, {
          toValue: -80,
          duration: 280,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 280,
          useNativeDriver: true,
        }),
      ]).start(() => onDone());
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const bg: Record<NotificationType, string> = {
    success: '#1E1E1E',
    info:    '#1E1E1E',
    warning: '#1E1E1E',
  };

  const accent: Record<NotificationType, string> = {
    success: '#34C759',
    info:    '#0a7ea4',
    warning: '#FF9500',
  };

  return (
    <Animated.View
      style={[
        styles.toast,
        { backgroundColor: bg[notification.type], transform: [{ translateY: slideY }], opacity },
      ]}
    >
      <View style={[styles.toastIconBg, { backgroundColor: accent[notification.type] + '22' }]}>
        <Ionicons
          name={notification.icon as any}
          size={18}
          color={accent[notification.type]}
        />
      </View>
      <Text style={styles.toastText}>{notification.message}</Text>
      <View style={[styles.toastAccentBar, { backgroundColor: accent[notification.type] }]} />
    </Animated.View>
  );
}

// ─── Provider ─────────────────────────────────────────────────────────────────
let _idCounter = 0;

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<Notification[]>([]);

  const notify = useCallback(
    (message: string, type: NotificationType = 'info', icon = 'notifications-outline') => {
      const id = ++_idCounter;
      setQueue((prev) => [...prev, { id, message, type, icon }]);
    },
    []
  );

  const remove = useCallback((id: number) => {
    setQueue((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      {/* Toast overlay — always on top */}
      <View pointerEvents="none" style={styles.overlay}>
        {queue.map((n) => (
          <Toast key={n.id} notification={n} onDone={() => remove(n.id)} />
        ))}
      </View>
    </NotificationContext.Provider>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 52,
    left: 16,
    right: 16,
    zIndex: 9999,
    gap: 8,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 14,
    overflow: 'hidden',
    gap: 12,
  },
  toastIconBg: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastText: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  toastAccentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: 14,
    borderBottomLeftRadius: 14,
  },
});
