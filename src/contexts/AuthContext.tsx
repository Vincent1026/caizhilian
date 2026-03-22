import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Favorite, BrowseHistory, Notification } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (profile: Partial<User>) => Promise<void>;
  // 收藏
  favorites: Favorite[];
  addFavorite: (favorite: Omit<Favorite, 'id' | 'userId' | 'createdAt'>) => void;
  removeFavorite: (targetType: string, targetId: string) => void;
  isFavorited: (targetType: string, targetId: string) => boolean;
  // 浏览历史
  history: BrowseHistory[];
  addHistory: (item: Omit<BrowseHistory, 'id' | 'userId' | 'visitedAt'>) => void;
  clearHistory: () => void;
  // 通知
  notifications: Notification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [history, setHistory] = useState<BrowseHistory[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // 从本地存储恢复用户会话
    const storedUser = localStorage.getItem('user');
    const storedFavorites = localStorage.getItem('favorites');
    const storedHistory = localStorage.getItem('history');
    const storedNotifications = localStorage.getItem('notifications');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockUser: User = {
        id: '1',
        name: email.split('@')[0],
        email,
        role: 'user',
        createdAt: new Date().toISOString(),
        membershipLevel: 'free',
      };

      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      // 模拟加载通知
      const mockNotifications: Notification[] = [
        {
          id: '1',
          userId: '1',
          type: 'system',
          title: '欢迎加入材智链',
          content: '感谢您注册材智链，开始探索新材料行业吧！',
          isRead: false,
          createdAt: new Date().toISOString(),
        },
      ];
      setNotifications(mockNotifications);
      localStorage.setItem('notifications', JSON.stringify(mockNotifications));
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockUser: User = {
        id: Date.now().toString(),
        name,
        email,
        role: 'user',
        createdAt: new Date().toISOString(),
        membershipLevel: 'free',
      };

      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setFavorites([]);
    setHistory([]);
    localStorage.removeItem('user');
    localStorage.removeItem('favorites');
    localStorage.removeItem('history');
  };

  const updateProfile = async (profile: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...profile };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  // 收藏功能
  const addFavorite = (favorite: Omit<Favorite, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return;
    const newFavorite: Favorite = {
      ...favorite,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString(),
    };
    const updated = [newFavorite, ...favorites];
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  const removeFavorite = (targetType: string, targetId: string) => {
    const updated = favorites.filter(
      (f) => !(f.targetType === targetType && f.targetId === targetId)
    );
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  const isFavorited = (targetType: string, targetId: string) => {
    return favorites.some(
      (f) => f.targetType === targetType && f.targetId === targetId
    );
  };

  // 浏览历史
  const addHistory = (item: Omit<BrowseHistory, 'id' | 'userId' | 'visitedAt'>) => {
    if (!user) return;
    // 移除重复的历史记录
    const filtered = history.filter(
      (h) => !(h.targetType === item.targetType && h.targetId === item.targetId)
    );
    const newHistory: BrowseHistory = {
      ...item,
      id: Date.now().toString(),
      userId: user.id,
      visitedAt: new Date().toISOString(),
    };
    const updated = [newHistory, ...filtered].slice(0, 50); // 最多保留50条
    setHistory(updated);
    localStorage.setItem('history', JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('history');
  };

  // 通知功能
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markNotificationRead = (id: string) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, isRead: true } : n
    );
    setNotifications(updated);
    localStorage.setItem('notifications', JSON.stringify(updated));
  };

  const markAllNotificationsRead = () => {
    const updated = notifications.map((n) => ({ ...n, isRead: true }));
    setNotifications(updated);
    localStorage.setItem('notifications', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        favorites,
        addFavorite,
        removeFavorite,
        isFavorited,
        history,
        addHistory,
        clearHistory,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};