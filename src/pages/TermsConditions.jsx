// src/pages/TermsConditions.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FileText, ArrowLeft } from "lucide-react";
import { FaArrowRight } from "react-icons/fa";

const TermsConditions = () => {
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
          {/* Terms Card */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-8 sm:p-10 border border-amber-500/30 shadow-2xl shadow-amber-500/10">
            
            {/* Header with Icon */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-800">
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-600/20">
                <FileText className="w-8 h-8 text-amber-400" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-amber-400">
                Terms and Conditions
              </h1>
            </div>

            {/* Terms Content */}
            <div className="space-y-8 text-gray-300">
              
              {/* Introduction */}
              <section>
                <p className="text-gray-300 leading-relaxed font-medium">
                  By using this application, you agree to the following terms and conditions.
                </p>
              </section>

              {/* Use of the Application */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Use of the Application</h2>
                <p className="text-gray-300 leading-relaxed mb-3">
                  This application provides a simulated trading environment designed for educational and practice purposes. Users may allocate virtual credits, simulate strategy execution, and track performance results within the platform.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  All balances, portfolio values, and results shown in the application are based on virtual credits and are intended only for simulation and educational use.
                </p>
              </section>

              {/* No Financial Services - IMPORTANT */}
              <section className="bg-amber-600/10 border border-amber-500/30 rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">No Financial Services</h2>
                <p className="text-gray-300 leading-relaxed mb-3">
                  The application does not provide financial services, investment services, brokerage services, or cryptocurrency exchange services. The platform does not process deposits, withdrawals, or real-money transactions.
                </p>
                <p className="text-gray-300 leading-relaxed font-medium">
                  Users should not interpret simulator outcomes as financial advice or guaranteed financial results.
                </p>
              </section>

              {/* User Responsibility */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">User Responsibility</h2>
                <p className="text-gray-300 leading-relaxed">
                  Users are responsible for maintaining the security of their account credentials. Any activity performed under a user account is considered the responsibility of the account holder.
                </p>
              </section>

              {/* Platform Modifications */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Platform Modifications</h2>
                <p className="text-gray-300 leading-relaxed">
                  We reserve the right to modify, update, or discontinue any feature of the platform at any time to improve functionality or comply with platform policies.
                </p>
              </section>

              {/* Account Suspension */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Account Suspension</h2>
                <p className="text-gray-300 leading-relaxed">
                  Accounts may be suspended or terminated if users violate platform rules, misuse the simulator system, or engage in harmful or abusive behavior.
                </p>
              </section>

              {/* Limitation of Liability */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Limitation of Liability</h2>
                <p className="text-gray-300 leading-relaxed">
                  The simulator is provided for educational purposes only. We are not responsible for any decisions made by users outside the application based on simulated results.
                </p>
              </section>

              {/* Updates to Terms */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Updates to Terms</h2>
                <p className="text-gray-300 leading-relaxed">
                  These Terms and Conditions may be updated periodically. Continued use of the application indicates acceptance of the latest version of the terms.
                </p>
              </section>

              {/* Contact */}
              <section className="bg-gradient-to-r from-amber-600/10 to-yellow-600/10 border border-amber-500/30 rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Contact</h2>
                <p className="text-gray-300 mb-4">
                  For questions regarding these terms, users may contact support through the application's support section.
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-400">Email:</span>
                  <a href="mailto:support@xylos.world" className="text-amber-400 hover:underline">
                    support@xylos.world
                  </a>
                </div>
              </section>

              {/* Acceptance Statement */}
              <section className="text-center pt-6 border-t border-gray-800">
                <p className="text-gray-400 text-sm">
                  By continuing to use Xylos, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
                </p>
              </section>

              {/* Back Button */}
              <div className="text-center pt-6">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-700 hover:from-amber-700 hover:to-yellow-800 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Simulator
                </Link>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center text-sm text-gray-500 mt-8">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Footer - matching main site style */}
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
            © {new Date().getFullYear()} Xylos | Educational Practice Platform. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TermsConditions;