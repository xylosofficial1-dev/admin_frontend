// src/pages/PrivacyPolicy.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Shield, ArrowLeft } from "lucide-react";
import { FaArrowRight } from "react-icons/fa";

const PrivacyPolicy = () => {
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
          {/* Policy Card */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-8 sm:p-10 border border-amber-500/30 shadow-2xl shadow-amber-500/10">
            
            {/* Header with Icon */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-800">
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-600/20">
                <Shield className="w-8 h-8 text-amber-400" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-amber-400">
                Privacy Policy
              </h1>
            </div>

            {/* Policy Content */}
            <div className="space-y-8 text-gray-300">
              
              {/* Introduction */}
              <section>
                <p className="text-gray-300 leading-relaxed">
                  Your privacy is important to us. This Privacy Policy explains how our application collects, uses, and protects user information.
                </p>
              </section>

              {/* Information We Collect */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Information We Collect</h2>
                <p className="text-gray-300 mb-3">
                  The application may collect limited information necessary to operate the simulator platform, including:
                </p>
                <ul className="space-y-2 pl-6">
                  {[
                    "Basic account information such as email address or username",
                    "Device information required for app functionality",
                    "Activity logs related to simulator usage",
                    "Optional information provided through support requests"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-amber-500 mt-1">•</span>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-gray-300 mt-3">
                  We do not collect financial account information, bank details, or cryptocurrency wallet credentials within the application.
                </p>
              </section>

              {/* How We Use Information */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">How We Use Information</h2>
                <p className="text-gray-300 mb-3">
                  Collected information may be used to:
                </p>
                <ul className="space-y-2 pl-6">
                  {[
                    "Provide access to the simulator platform",
                    "Maintain user accounts and activity records",
                    "Improve app functionality and performance",
                    "Provide customer support",
                    "Prevent misuse or abuse of the platform"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-amber-500 mt-1">•</span>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Data Security */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Data Security</h2>
                <p className="text-gray-300 leading-relaxed">
                  We implement reasonable security measures to protect user data. However, no online platform can guarantee complete security of data transmission or storage.
                </p>
              </section>

              {/* Third-Party Services */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Third-Party Services</h2>
                <p className="text-gray-300 leading-relaxed">
                  The application may use third-party services such as analytics or crash reporting tools to improve stability and user experience. These services may collect limited technical information according to their own privacy policies.
                </p>
              </section>

              {/* Children's Privacy */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Children's Privacy</h2>
                <p className="text-gray-300 leading-relaxed">
                  This application is not intended for children under the age of 13. We do not knowingly collect personal information from children.
                </p>
              </section>

              {/* Virtual Credit Disclaimer */}
              <section className="bg-amber-600/10 border border-amber-500/30 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-amber-300 mb-3">Virtual Credit Disclaimer</h2>
                <p className="text-gray-300">
                  All balances and credits displayed in the app are virtual and exist only within the simulator environment. The application does not process real-money transactions.
                </p>
              </section>

              {/* Changes to This Policy */}
              <section>
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Changes to This Policy</h2>
                <p className="text-gray-300 leading-relaxed">
                  We may update this Privacy Policy from time to time. Users will be notified of significant updates through the application.
                </p>
              </section>

              {/* Contact */}
              <section className="bg-gradient-to-r from-amber-600/10 to-yellow-600/10 border border-amber-500/30 rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-amber-300 mb-4">Contact</h2>
                <p className="text-gray-300 mb-4">
                  If you have any questions regarding this Privacy Policy, please contact support through the application's support section.
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-400">Email:</span>
                  <a href="mailto:support@xylos.world" className="text-amber-400 hover:underline">
                    support@xylos.world
                  </a>
                </div>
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

export default PrivacyPolicy;