import React from "react";
import { Link } from "react-router-dom";
import { 
  FaMoneyBillWave, 
  FaClock, 
  FaCheckCircle,
  FaTimesCircle,
  FaHandshake,
  FaArrowRight
} from "react-icons/fa";

const RefundPolicyPage = () => {
  const lastUpdated = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const refundScenarios = [
    {
      title: "Eligible for Full Refund",
      items: [
        "Request made within 7 days of purchase",
        "No more than 20% of course content accessed",
        "Technical issues preventing course access (if unresolved within 48 hours)",
        "Duplicate payment made by mistake"
      ],
      icon: <FaCheckCircle className="text-green-500" />,
      color: "border-green-500/30"
    },
    {
      title: "Not Eligible for Refund",
      items: [
        "More than 20% of course content accessed",
        "Request made after 7 days of purchase",
        "Change of mind after significant course progress",
        "Inability to complete course due to personal circumstances",
        "Dissatisfaction with market performance (trading results)"
      ],
      icon: <FaTimesCircle className="text-red-500" />,
      color: "border-red-500/30"
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Submit Request",
      description: "Send refund request to refunds@tradingmaster.com with your purchase details",
      time: "Within 7 days of purchase"
    },
    {
      step: "2",
      title: "Review Period",
      description: "Our team reviews your request and course usage data",
      time: "2-3 business days"
    },
    {
      step: "3",
      title: "Decision & Processing",
      description: "We notify you of the decision and process refund if approved",
      time: "7-10 business days for bank transfer"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black pt-24 px-4 sm:px-6 py-12">
      <div className="max-w-4xl mx-auto bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl shadow-amber-500/10">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-amber-400 mb-4">
            <FaMoneyBillWave className="inline mr-3 mb-1" />
            Refund Policy
          </h1>
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-4 py-2 rounded-full text-sm font-semibold">
            <FaClock />
            <span>Last Updated: {lastUpdated}</span>
          </div>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-gradient-to-b from-gray-900 to-black p-6 rounded-xl border border-amber-500/30">
            <div className="flex items-start gap-4">
              <div className="bg-amber-500/20 p-3 rounded-lg">
                <FaHandshake className="text-amber-400 text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-amber-300 mb-3">Our Refund Policy</h2>
                <p className="text-gray-300 leading-relaxed">
                  At TradingMaster Academy, we strive to provide the highest quality trading education. 
                  We understand that sometimes circumstances change, and we have designed this refund 
                  policy to be fair to both our students and our educational institution.
                </p>
              </div>
            </div>
          </section>

          {/* Refund Scenarios */}
          <div className="grid md:grid-cols-2 gap-6">
            {refundScenarios.map((scenario, index) => (
              <div 
                key={index} 
                className={`bg-gradient-to-b from-gray-900 to-black p-6 rounded-xl border ${scenario.color}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  {scenario.icon}
                  <h3 className="text-xl font-semibold text-white">{scenario.title}</h3>
                </div>
                <ul className="space-y-3">
                  {scenario.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Refund Process */}
          <section className="bg-gradient-to-b from-gray-900 to-black p-6 rounded-xl border border-gray-800">
            <h2 className="text-2xl font-semibold text-amber-300 mb-6">Refund Process</h2>
            <div className="space-y-6">
              {processSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-6 p-4 rounded-lg bg-gray-900/50">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-600 to-yellow-700 flex items-center justify-center text-white font-bold text-lg">
                      {step.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-1">{step.title}</h4>
                    <p className="text-gray-300 mb-2">{step.description}</p>
                    <div className="flex items-center gap-2 text-sm text-amber-300">
                      <FaClock />
                      <span>{step.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Important Notes */}
          <section className="bg-gradient-to-r from-amber-600/10 to-yellow-700/10 border border-amber-500/30 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-amber-300 mb-4">Important Notes</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <div className="bg-amber-500/20 p-1 rounded mr-3 mt-1">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                </div>
                <span>Refunds are processed to the original payment method</span>
              </li>
              <li className="flex items-start">
                <div className="bg-amber-500/20 p-1 rounded mr-3 mt-1">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                </div>
                <span>Bank processing times may vary (typically 7-14 business days)</span>
              </li>
              <li className="flex items-start">
                <div className="bg-amber-500/20 p-1 rounded mr-3 mt-1">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                </div>
                <span>Course access is revoked immediately upon refund approval</span>
              </li>
              <li className="flex items-start">
                <div className="bg-amber-500/20 p-1 rounded mr-3 mt-1">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                </div>
                <span>All refund decisions are final and at the discretion of TradingMaster Academy</span>
              </li>
            </ul>
          </section>

          {/* Refund Request Form Info */}
          <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-700">
            <h3 className="text-lg font-semibold text-amber-300 mb-3">Request a Refund</h3>
            <p className="text-gray-300 mb-4">
              To request a refund, please email us at <strong className="text-amber-300">refunds@tradingmaster.com</strong> with the following information:
            </p>
            <ul className="space-y-2 text-gray-400 ml-4">
              <li>• Your full name and registered email address</li>
              <li>• Course name and purchase date</li>
              <li>• Reason for refund request</li>
              <li>• Transaction ID or receipt number</li>
            </ul>
          </div>

          {/* Contact Support */}
          <div className="text-center p-6 bg-gradient-to-r from-amber-600/20 to-yellow-700/20 rounded-xl border border-amber-500/30">
            <h3 className="text-xl font-semibold text-amber-300 mb-3">Need Help?</h3>
            <p className="text-gray-300 mb-4">
              For any questions regarding our refund policy, contact our support team:
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:support@xylos.world" 
                className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 font-semibold py-3 px-6 rounded-lg transition-all duration-300"
              >
                Email Support
              </a>
              <a 
                href="tel:+1 5814242757" 
                className="inline-flex items-center gap-2 border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 font-semibold py-3 px-6 rounded-lg transition-all duration-300"
              >
                Call Support
              </a>
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center pt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-700 hover:from-amber-700 hover:to-yellow-800 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300"
            >
              <FaArrowRight />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicyPage;