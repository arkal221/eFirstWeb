// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Security from './pages/Security';
import Transactions from './pages/Transactions';
import Services from './pages/Services';
import Accounts from './pages/Accounts';
import Help from './pages/Help';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Settings from './pages/Settings';
import ServiceClient from './pages/ServiceClient';
import BanqueDistance from './pages/BanqueDistance';

import Transfers from './pages/Transfers';
import TransferSuccess from './pages/TransferSuccess';
import Payments from './pages/Payments';
import Cards from './pages/Cards';
import VirtualCards from './pages/VirtualCards';
import Topup from './pages/Topup';
import StatementsDocuments from './pages/StatementsDocuments';
import GenerateStatement from './pages/GenerateStatement';
import StatementsDetail from './pages/StatementDetail';
import Loans from './pages/Loans';
import LoanDetail from './pages/LoanDetail';

import TrustedDevices from './pages/TrustedDevices';
import bgImage from './assets/background-image.jpg';
import './index.css';

import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './PrivateRoute';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* 🔓 Route publique */}
          <Route path="/login" element={<Login darkMode={darkMode} />} />

          {/* 🔒 Toutes les routes protégées partagent le même layout */}
          <Route
            element={
              <PrivateRoute>
                <AppLayout darkMode={darkMode} toggleTheme={toggleTheme} />
              </PrivateRoute>
            }
          >
            {/* Dashboard */}
            <Route path="/" element={<Dashboard />} />

            {/* Comptes / Transactions */}
            <Route path="/accounts" element={<Accounts darkMode={darkMode} />} />
            <Route path="/transactions" element={<Transactions darkMode={darkMode} />} />
            <Route
              path="/transactions/transfers"
              element={<Transfers darkMode={darkMode} />}
            />
            <Route
              path="/transfer-success"
              element={<TransferSuccess darkMode={darkMode} />}
            />

            {/* Services + sous-pages */}
            <Route path="/services" element={<Services darkMode={darkMode} />} />
            <Route
              path="/services/payments"
              element={<Payments darkMode={darkMode} />}
            />
            <Route path="/services/cards" element={<Cards darkMode={darkMode} />} />
            <Route
              path="/services/cards/virtual-cards"
              element={<VirtualCards darkMode={darkMode} />}
            />
            <Route path="/services/topup" element={<Topup darkMode={darkMode} />} />
            <Route
              path="/services/documents"
              element={<StatementsDocuments darkMode={darkMode} />}
            />
            <Route
              path="/services/statements/generate"
              element={<GenerateStatement darkMode={darkMode} />}
            />
            <Route
              path="/services/statements/detail"
              element={<StatementsDetail darkMode={darkMode} />}
            />
            <Route path="/services/loans" element={<Loans darkMode={darkMode} />} />
            <Route
              path="/services/loans/:loanId"
              element={<LoanDetail darkMode={darkMode} />}
            />
            <Route
              path="/services/security"
              element={<Security darkMode={darkMode} />}
            />
            <Route
              path="/services/support"
              element={<ServiceClient darkMode={darkMode} />}
            />
            <Route
              path="/services/digital-banking"
              element={<BanqueDistance darkMode={darkMode} />}
            />
            <Route
              path="/services/trusted-devices"
              element={<TrustedDevices darkMode={darkMode} />}
            />

            {/* Analytics / Security / Settings / Help */}
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/security" element={<Security />} />

            <Route path="/settings" element={<Settings />} />
            <Route
              path="/settings/profile"
              element={<Profile darkMode={darkMode} />}
            />
            <Route
              path="/settings/messages"
              element={<Messages darkMode={darkMode} />}
            />

            <Route path="/help" element={<Help />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

function AppLayout({ darkMode, toggleTheme }) {
  return (
    <div
      className={
        darkMode
          ? 'min-h-screen text-white transition-colors duration-300'
          : 'min-h-screen text-gray-900 transition-colors duration-300'
      }
    >
      {/* Sidebar visible sur toutes les pages protégées */}
      <Sidebar darkMode={darkMode} toggleTheme={toggleTheme} />

      {/* Zone de contenu à droite */}
      <main className="pt-16 lg:pt-0 lg:ml-64 min-h-screen">
        <div
          className="min-h-screen bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div
            className={
              'min-h-screen transition-colors duration-300 ' +
              (darkMode ? 'bg-slate-900/85' : 'bg-white/80')
            }
          >
            <div className="max-w-6xl mx-auto px-4 py-8">
              {/* 🔁 Ici React Router va rendre la page courante */}
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
