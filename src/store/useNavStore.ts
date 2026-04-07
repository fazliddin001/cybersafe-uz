'use client';
import { create } from 'zustand';

export type ActiveTab = 'bosh' | 'himoya' | 'live' | 'ai' | 'more';

interface NavStore {
  activeTab: ActiveTab;
  isMoreMenuOpen: boolean;
  isNotificationOpen: boolean;
  isProfileOpen: boolean;
  isSecurityCenterOpen: boolean;
  isSessionsOpen: boolean;
  isSettingsOpen: boolean;
  isSearchOpen: boolean;
  isSecuritySettingsOpen: boolean;
  isMobileNavOpen: boolean;
  isSafetyVideoOpen: boolean;

  setActiveTab: (tab: ActiveTab) => void;
  openMoreMenu: () => void;
  closeMoreMenu: () => void;
  toggleMoreMenu: () => void;

  openNotifications: () => void;
  closeNotifications: () => void;
  openProfile: () => void;
  closeProfile: () => void;
  toggleProfile: () => void;
  openSecurityCenter: () => void;
  closeSecurityCenter: () => void;
  openSessions: () => void;
  closeSessions: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openSecuritySettings: () => void;
  closeSecuritySettings: () => void;

  openMobileNav: () => void;
  closeMobileNav: () => void;
  toggleMobileNav: () => void;

  openSafetyVideo: () => void;
  closeSafetyVideo: () => void;

  closeAll: () => void;
}

export const useNavStore = create<NavStore>((set) => ({
  activeTab: 'bosh',
  isMoreMenuOpen: false,
  isNotificationOpen: false,
  isProfileOpen: false,
  isSecurityCenterOpen: false,
  isSessionsOpen: false,
  isSettingsOpen: false,
  isSearchOpen: false,
  isSecuritySettingsOpen: false,
  isMobileNavOpen: false,
  isSafetyVideoOpen: false,

  setActiveTab: (tab) => set({ activeTab: tab }),
  openMoreMenu: () => set({ isMoreMenuOpen: true }),
  closeMoreMenu: () => set({ isMoreMenuOpen: false }),
  toggleMoreMenu: () => set((s) => ({ isMoreMenuOpen: !s.isMoreMenuOpen })),

  openNotifications: () => set({ isNotificationOpen: true, isProfileOpen: false, isMoreMenuOpen: false }),
  closeNotifications: () => set({ isNotificationOpen: false }),
  openProfile: () => set({ isProfileOpen: true, isNotificationOpen: false }),
  closeProfile: () => set({ isProfileOpen: false }),
  toggleProfile: () => set((s) => ({ isProfileOpen: !s.isProfileOpen, isNotificationOpen: false })),
  openSecurityCenter: () => set({ isSecurityCenterOpen: true, isMoreMenuOpen: false }),
  closeSecurityCenter: () => set({ isSecurityCenterOpen: false }),
  openSessions: () => set({ isSessionsOpen: true, isMoreMenuOpen: false, isProfileOpen: false }),
  closeSessions: () => set({ isSessionsOpen: false }),
  openSettings: () => set({ isSettingsOpen: true, isMoreMenuOpen: false }),
  closeSettings: () => set({ isSettingsOpen: false }),
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  openSecuritySettings: () => set({ isSecuritySettingsOpen: true, isSettingsOpen: false, isMoreMenuOpen: false }),
  closeSecuritySettings: () => set({ isSecuritySettingsOpen: false }),

  openMobileNav: () => set({ isMobileNavOpen: true }),
  closeMobileNav: () => set({ isMobileNavOpen: false }),
  toggleMobileNav: () => set((s) => ({ isMobileNavOpen: !s.isMobileNavOpen })),

  openSafetyVideo: () => set({ isSafetyVideoOpen: true }),
  closeSafetyVideo: () => set({ isSafetyVideoOpen: false }),

  closeAll: () =>
    set({
      isMoreMenuOpen: false,
      isNotificationOpen: false,
      isProfileOpen: false,
      isSecurityCenterOpen: false,
      isSessionsOpen: false,
      isSettingsOpen: false,
      isSearchOpen: false,
      isSecuritySettingsOpen: false,
      isMobileNavOpen: false,
    }),
}));
