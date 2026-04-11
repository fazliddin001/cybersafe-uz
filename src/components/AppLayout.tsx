'use client';
import React from 'react';
import Sidebar from './Sidebar';
import MobileBottomNav from './Layout/MobileBottomNav';
import SearchModal from '@/components/Dashboard/SearchModal';
import NotificationDrawer from '@/components/Dashboard/NotificationDrawer';
import SecurityCenter from '@/components/Dashboard/SecurityCenter';
import ActiveSessions from '@/components/Dashboard/ActiveSessions';
import SettingsModal from '@/components/Dashboard/SettingsModal';
import SecuritySettingsModal from '@/components/Dashboard/SecuritySettingsModal';
import SafetyVideoModal from '@/components/UI/SafetyVideoModal';
import AppTopbar from './AppTopbar';
import { useNavStore } from '@/store/useNavStore';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const {
    isSearchOpen,
    isNotificationOpen,
    isSecurityCenterOpen,
    isProfileOpen,
    isSessionsOpen,
    isSettingsOpen,
    isSecuritySettingsOpen,
    openSearch,
    closeSearch,
    openNotifications,
    closeNotifications,
    openSecurityCenter,
    closeSecurityCenter,
    toggleProfile,
    closeProfile,
    openSessions,
    closeSessions,
    closeSettings,
    closeSecuritySettings,
  } = useNavStore();

  const { isOnline } = useOnlineStatus();
  // When offline, the banner (28px) + topbar (64px) = 92px total offset
  const mainTopOffset = isOnline ? 'mt-16' : 'mt-[92px]';

  return (
    <div
      className="min-h-screen min-h-dvh overflow-x-hidden"
      style={{ background: 'linear-gradient(180deg, #030712 0%, #07111F 50%, #0A1628 100%)' }}
    >
      <AppTopbar
        onOpenSearch={openSearch}
        onOpenNotifications={openNotifications}
        onOpenSecurity={openSecurityCenter}
        onOpenProfile={toggleProfile}
        onOpenSessions={openSessions}
        notifOpen={isNotificationOpen}
        profileOpen={isProfileOpen}
        securityOpen={isSecurityCenterOpen}
        onCloseProfile={closeProfile}
      />
      <div className="flex">
        <Sidebar />
        {/* 
          On mobile: no left margin (sidebar is hidden), bottom padding for the floating handle area.
          On desktop (lg+): left margin for sidebar, no bottom padding needed.
          pb-20 on mobile = safe space so content isn't hidden behind floating handle / any bottom element
        */}
        <main
          className={`flex-1 w-full min-w-0 lg:ml-64 ${mainTopOffset} pb-20 lg:pb-8`}
          style={{
            /* Extra bottom padding to account for iOS home bar */
            paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 80px)',
          }}
        >
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-16 py-5 lg:py-8">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Navigation (floating handle + drawer) */}
      <MobileBottomNav />

      {/* Shared modals/drawers */}
      <SearchModal isOpen={isSearchOpen} onClose={closeSearch} />
      <NotificationDrawer isOpen={isNotificationOpen} onClose={closeNotifications} />
      <SecurityCenter isOpen={isSecurityCenterOpen} onClose={closeSecurityCenter} />
      <ActiveSessions isOpen={isSessionsOpen} onClose={closeSessions} />
      <SettingsModal isOpen={isSettingsOpen} onClose={closeSettings} />
      <SecuritySettingsModal isOpen={isSecuritySettingsOpen} onClose={closeSecuritySettings} />
      <SafetyVideoModal />
    </div>
  );
}
