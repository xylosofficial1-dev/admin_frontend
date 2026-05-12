// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import RefundPolicyPage from './pages/RefundPolicyPage';
import TermsConditions from './pages/TermsConditions';
import AccountDeleteRequest from "./pages/AccountDeleteRequest";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
        <Route path="/account-delete-request" element={<AccountDeleteRequest />} />
      </Routes>
    </Router>
  );
}

export default App;