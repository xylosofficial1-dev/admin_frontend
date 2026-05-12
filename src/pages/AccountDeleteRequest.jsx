// src/pages/AccountDeletion.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ArrowLeft, Mail, Clock, Shield, AlertCircle, Copy } from "lucide-react";

const AccountDeleteRequest = () => {
  // Function to copy email to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here if you have one
    alert("Email address copied to clipboard!");
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 to-black text-gray-200 font-sans min-h-screen">
      {/* Global Educational Banner */}
      <div className="fixed top-0 left-0 w-full z-[60] bg-amber-600/20 backdrop-blur-md border-b border-amber-500/30 py-2">
        <p className="text-center text-xs sm:text-sm text-amber-300">
          ⚡ Educational Practice Simulator • All balances are virtual credits • No real money or financial services
        </p>
      </div>

      {/* Navbar - matching main site */}
      <nav className="fixed top-8 left-0 w-full z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-800 shadow-lg shadow-amber-500/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden">
              <img
                src="/assets/logo.png"
                alt="Logo"
                className="w-12 h-12 object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
              Xylos
            </h1>
          </Link>
          
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Deletion Request Card */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-8 sm:p-10 border border-amber-500/30 shadow-2xl shadow-amber-500/10">
            
            {/* Header with Icon */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-800">
              <div className="p-4 rounded-xl bg-gradient-to-r from-red-500/20 to-amber-600/20">
                <Trash2 className="w-8 h-8 text-red-400" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-amber-400">
                  Account Deletion Request
                </h1>
                <p className="text-gray-400 mt-2">
                  App Name: xylos | Developer: xylos Corporation
                </p>
              </div>
            </div>

            {/* Warning Box */}
            <div className="mb-8 p-4 bg-red-600/10 border border-red-500/30 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-300">
                This action is permanent and cannot be undone. All your virtual credits, simulation history, and account data will be permanently deleted.
              </p>
            </div>

            {/* Content */}
            <div className="space-y-8 text-gray-300">
              
              {/* Request to Delete Section */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Request to Delete Your Account</h2>
                <p className="text-gray-300 leading-relaxed">
                  If you want to delete your account and associated data from the xylos app, you can request account deletion by following the steps below.
                </p>
              </section>

              {/* How to Request - INSTRUCTIONS ONLY, NO BUTTON */}
              <section className="bg-gradient-to-r from-amber-600/10 to-yellow-600/10 border border-amber-500/30 rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-amber-300 mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  How to Request Account Deletion
                </h2>
                
                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-amber-400 font-bold">1</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-300 mb-2">Open your email application and compose a new email to:</p>
                      <div className="flex items-center gap-2 p-3 bg-gray-800/50 rounded-lg">
                        <Mail className="w-4 h-4 text-amber-400" />
                        <span className="text-amber-400 font-mono">support@xylos.com</span>
                        <button
                          onClick={() => copyToClipboard("support@xylos.com")}
                          className="ml-auto text-gray-400 hover:text-amber-400 transition-colors"
                          title="Copy to clipboard"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-amber-400 font-bold">2</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-300 mb-2">Use this exact subject line:</p>
                      <div className="p-3 bg-gray-800/50 rounded-lg font-mono text-amber-400 border border-gray-700">
                        Account Deletion Request – xylos
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-amber-400 font-bold">3</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-300 mb-2">Include this information in your email:</p>
                      <ul className="space-y-2 pl-6">
                        {[
                          "Your registered email address (the one you use to log in)"
                        ].map((item, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="text-amber-500 mt-1">•</span>
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-sm text-gray-400 mt-2">
                        Note: Your email address is your account identifier. No account ID is needed.
                      </p>
                    </div>
                  </div>

                  {/* Email Template */}
                  <div className="mt-4 p-4 bg-gray-800/30 rounded-lg border border-gray-700">
                    <p className="text-sm text-gray-400 mb-2">Email template:</p>
                    <div className="text-sm text-gray-300 font-mono bg-gray-900/50 p-3 rounded">
                      To: support@xylos.com<br/>
                      Subject: Account Deletion Request – xylos<br/>
                      <br/>
                      Please delete my xylos account.<br/>
                      <br/>
                      My registered email address is: [your email address]
                    </div>
                  </div>

                  <p className="text-gray-300 mt-4">
                    Our support team will review your request and process the deletion within 7 business days.
                  </p>
                </div>
              </section>

              {/* What Data Will Be Deleted */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">What Data Will Be Deleted</h2>
                <p className="text-gray-300 mb-3">
                  When your account is deleted, the following data will be permanently removed:
                </p>
                <ul className="space-y-2 pl-6">
                  {[
                    "Your user account information",
                    "Profile details",
                    "App activity data linked to your account",
                    "Virtual credit balance",
                    "Simulation history and performance records"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-red-400 mt-1">✓</span>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Data That May Be Retained */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Data That May Be Retained
                </h2>
                <p className="text-gray-300 mb-3">
                  Some information may be retained for a limited time if required for:
                </p>
                <ul className="space-y-2 pl-6">
                  {[
                    "Legal obligations",
                    "Fraud prevention",
                    "Security purposes"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-amber-500 mt-1">•</span>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-gray-300 mt-3">
                  Any retained data will be automatically deleted within 30–90 days.
                </p>
              </section>

              {/* Processing Time */}
              <section className="flex items-start gap-4 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
                <Clock className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-semibold text-amber-300 mb-2">Processing Time</h2>
                  <p className="text-gray-300">
                    Account deletion requests are usually processed within <span className="text-amber-400 font-semibold">7 business days</span> after receiving your email.
                  </p>
                </div>
              </section>

              {/* Contact */}
              <section className="bg-gradient-to-r from-amber-600/10 to-yellow-600/10 border border-amber-500/30 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-amber-300 mb-4">Need Help?</h2>
                <p className="text-gray-300 mb-4">
                  If you have any questions about the account deletion process, please contact us at:
                </p>
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                  <Mail className="w-5 h-5 text-amber-400" />
                  <a href="mailto:support@xylos.com" className="text-amber-400 font-mono hover:underline">
                    support@xylos.com
                  </a>
                  <span className="text-gray-400 text-sm ml-auto">Support</span>
                </div>
              </section>

              {/* Action Buttons - Only Cancel Button Remains */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Link
                  to="/"
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 text-center"
                >
                  Cancel and Return to Home
                </Link>
              </div>

              {/* Instruction Note */}
              <p className="text-sm text-gray-500 text-center">
                After sending the deletion request email, please allow up to 7 business days for processing.
              </p>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center text-sm text-gray-500 mt-8">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-10 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-8 p-4 bg-amber-600/5 border border-amber-500/20 rounded-xl">
            <p className="text-xs text-center text-amber-300/70">
              ⚡ This application is a trading practice simulator designed for educational purposes. 
              All balances, credits, and performance results displayed inside the app are virtual. 
              The app does not process real-money transactions or provide financial services. 
              Performance results are variable and not guaranteed.
            </p>
          </div>

          <div className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} xylos | Educational Practice Platform. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AccountDeleteRequest;