// src/components/Sidebar.jsx
import React, { useState } from 'react';
import {
  Menu,
  X,
  Home,
  User,
  Settings,
  HelpCircle,
  LogOut,
  Mail,
  Sun,
  Moon,
  ChevronUp,
  ChevronDown,
  CreditCard,
  ArrowLeftRight,
  Grid2X2,
  ShieldCheck,
} from 'lucide-react';
import { NavLink, useLocation,useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const primaryMenu = [
  { name: 'Dashboard', icon: Home, href: '/' },
  { name: 'Mes comptes', icon: CreditCard, href: '/accounts' },
  { name: 'Transactions', icon: ArrowLeftRight, href: '/transactions' },
  { name: 'Services', icon: Grid2X2, href: '/services' },
];

const settingsSubmenu = [
  { name: 'Profile', icon: User, href: '/settings/profile' },
  { name: 'Sécurité', icon: ShieldCheck, href: '/services/security' },
  { name: 'Messages', icon: Mail, href: '/settings/messages' },
];

// Rouge principal
const accentColor = '#c8102e';
const activeBg = '#fde8ea';

const Sidebar = ({ darkMode, toggleTheme }) => {

  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();                         // on nettoie le token + state
    navigate('/login', { replace: true }); // on renvoie à la page de login
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const location = useLocation();

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  const sidebarBase =
    'fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 ease-in-out';

  const sidebarTheme = darkMode
    ? 'bg-gray-900 text-white'
    : 'bg-white text-gray-900 border-r border-gray-200';

  const borderColor = darkMode ? 'border-gray-800' : 'border-gray-200';

  const itemBase =
    'flex items-center gap-4 py-3 px-4 rounded-lg mb-2 transition border-l-4';

  const itemInactive = darkMode
    ? 'border-transparent text-gray-300 hover:bg-gray-800'
    : 'border-transparent text-gray-700 hover:bg-gray-100';

  const logoutBgHover = darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100';
  const dropdownBg = darkMode
    ? 'bg-gray-900 border-gray-700'
    : 'bg-white border-gray-200';
  const dropdownHover = darkMode ? 'hover:bg-gray-800/70' : 'hover:bg-gray-100';

  // Settings actif si on est sur un de ses sous-menus
  const settingsPaths = ['/settings', '/profile', '/analytics', '/security', '/messages'];
  const isSettingsSectionActive = settingsPaths.includes(location.pathname);

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold text-gray-800">eFirst</h1>
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md hover:bg-gray-100 transition"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`${sidebarBase} ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 ${sidebarTheme}`}
      >
        {/* Logo + theme toggle */}
        <div
          className={`px-6 pt-6 pb-4 flex items-center justify-between border-b ${borderColor}`}
        >
          <div className="flex-1 flex justify-center">
            <img src={require('../assets/logo_efirst.png')} alt="eFirst" className="h-10 object-contain" />
          </div>

          <button
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-full border border-gray-300 hover:border-indigo-400 hover:bg-indigo-500/10 transition hidden lg:inline-flex"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Fermer mobile */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-1 ml-2 rounded hover:bg-gray-200"
          >
            <X size={20} />
          </button>
        </div>

        {/* Profil */}
        <div className="px-6 mt-4 mb-2">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white shadow-md"
              style={{ backgroundColor: accentColor }}
            >
              AK
            </div>
            <div className="leading-4">
              <p className="text-sm font-semibold">Arnold Kalunda</p>
              <p className="text-xs text-gray-400">Ingénieur développeur</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="px-6">
          <div className={`border-b ${borderColor} mt-3 mb-4`} />
        </div>

        {/* Menu principal */}
        <nav className="px-6">
          {primaryMenu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                end={item.href === '/'}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `${itemBase} ${isActive ? 'font-semibold' : ''} ${
                    isActive ? '' : itemInactive
                  }`
                }
                style={({ isActive }) =>
                  isActive
                    ? {
                        borderLeftColor: accentColor,
                        backgroundColor: activeBg,
                        color: accentColor,
                      }
                    : {}
                }
              >
                <Icon size={22} style={{ color: accentColor }} />
                <span className="font-medium">{item.name}</span>
              </NavLink>
            );
          })}

          {/* Settings + sous-menus */}
          <div className="mt-2">
            <button
              type="button"
              onClick={() => setIsSettingsOpen((prev) => !prev)}
              className={
                `${itemBase} w-full justify-between text-sm ` +
                (isSettingsSectionActive ? 'font-semibold' : '') +
                ' ' +
                (isSettingsSectionActive ? '' : itemInactive)
              }
              style={
                isSettingsSectionActive
                  ? {
                      borderLeftColor: accentColor,
                      backgroundColor: activeBg,
                      color: accentColor,
                    }
                  : {}
              }
            >
              <div className="flex items-center gap-4">
                <Settings size={22} style={{ color: accentColor }} />
                <span className="font-medium">Settings</span>
              </div>
              {isSettingsOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </button>

            {isSettingsOpen && (
              <div className="mt-1 mb-2">
                {settingsSubmenu.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      onClick={closeSidebar}
                      className={({ isActive }) =>
                        `${itemBase} pl-10 py-2 text-sm ${
                          isActive ? 'font-semibold' : ''
                        } ${isActive ? '' : itemInactive}`
                      }
                      style={({ isActive }) =>
                        isActive
                          ? {
                              borderLeftColor: accentColor,
                              backgroundColor: activeBg,
                              color: accentColor,
                            }
                          : {}
                      }
                    >
                      <Icon size={18} style={{ color: accentColor }} />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>

          {/* Help */}
          <NavLink
            to="/help"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `${itemBase} mt-1 ${isActive ? 'font-semibold' : ''} ${
                isActive ? '' : itemInactive
              }`
            }
            style={({ isActive }) =>
              isActive
                ? {
                    borderLeftColor: accentColor,
                    backgroundColor: activeBg,
                    color: accentColor,
                  }
                : {}
            }
          >
            <HelpCircle size={22} style={{ color: accentColor }} />
            <span className="font-medium">Help</span>
          </NavLink>
        </nav>

        {/* Logout + dropdown */}
        <div className={`absolute bottom-0 left-0 right-0 p-6 border-t ${borderColor}`}>
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsLogoutOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between gap-3 py-3 px-4 rounded-lg text-sm font-medium transition ${logoutBgHover} ${
                darkMode ? 'text-red-300' : 'text-red-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <LogOut size={20} />
                <span>Logout</span>
              </div>
              {isLogoutOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
            </button>

            {isLogoutOpen && (
              <div
                className={`absolute bottom-14 left-0 w-full rounded-lg shadow-lg border text-sm ${dropdownBg}`}
              >
                <button
                  className={`block w-full text-left px-4 py-2 ${dropdownHover} text-red-400`}
                  type="button"
                  onClick={() => {
                    handleLogout();
                    setIsLogoutOpen(false);
                  }}
                >
                  Se déconnecter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={closeSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;
