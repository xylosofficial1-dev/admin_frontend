// src/pages/LandingPage.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Shield, FileText, RefreshCw } from "lucide-react";
import { 
  FaChartLine, 
  FaGraduationCap, 
  FaBook, 
  FaVideo, 
  FaLaptopCode,
  FaUserFriends,
  FaTrophy,
  FaDollarSign,
  FaShieldAlt,
  FaLightbulb,
  FaMobileAlt,
  FaGlobe,
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaBars, 
  FaTimes,
  FaCheck,
  FaArrowRight,
  FaPlay,
  FaStar,
  FaClock,
  FaUsers,
  FaCertificate,
  FaCreditCard,
  FaProjectDiagram,
  FaSeedling,
  FaHandsHelping,
  FaTractor,
  FaGift
} from "react-icons/fa";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

// ============ SUPPORTING PAGES COMPONENTS ============

const TradingCoursesPage = () => (
  <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black pt-24 px-4 sm:px-6 py-12">
    <div className="max-w-6xl mx-auto bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl shadow-amber-500/10">
      {/* Educational Banner */}
      <div className="mb-8 bg-amber-600/10 border border-amber-500/30 rounded-xl p-4">
        <p className="text-amber-300 text-sm text-center">
          ⚡ Educational Practice Simulator • All balances are virtual credits • No real money or financial services
        </p>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold text-amber-400 mb-8 text-center">
        <FaGraduationCap className="inline mr-3 mb-1" />
        Simulator Training Programs
      </h1>
      
      <div className="space-y-8">
        <section className="bg-gradient-to-r from-amber-600/10 to-yellow-600/10 border border-amber-500/30 rounded-xl p-6 mb-6">
          <p className="text-amber-300 font-semibold text-center text-lg">
            Learn to use our trading simulation platform effectively
          </p>
        </section>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              level: "Getting Started",
              title: "Simulator Basics",
              price: "Free",
              features: [
                "Platform navigation tutorial",
                "Virtual credit system explained",
                "Basic simulation exercises",
                "Practice dashboard overview",
                "First simulation setup"
              ],
              color: "from-amber-500 to-yellow-600",
              popular: true
            },
            {
              level: "Intermediate",
              title: "Strategy Simulation",
              price: "49.99 Credits",
              features: [
                "Multi-asset simulations",
                "Strategy backtesting practice",
                "Performance analysis tools",
                "Risk simulation exercises",
                "Portfolio tracking"
              ],
              color: "from-yellow-600 to-amber-700"
            },
            {
              level: "Advanced",
              title: "Master Simulator",
              price: "99.99 Credits",
              features: [
                "Complex scenario modeling",
                "Algorithmic simulation",
                "Advanced analytics practice",
                "Custom simulation builder",
                "Mentor-guided practice"
              ],
              color: "from-amber-700 to-yellow-800"
            }
          ].map((course, index) => (
            <div key={index} className={`bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl border ${course.popular ? 'border-amber-500 shadow-lg shadow-amber-500/20' : 'border-gray-800'} relative`}>
              {course.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-600 to-yellow-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  FREE STARTER
                </div>
              )}
              <div className="text-center mb-6">
                <span className="inline-block px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-sm font-semibold">
                  {course.level}
                </span>
                <h3 className="text-xl font-bold text-white mt-4">{course.title}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-amber-400">{course.price}</span>
                  {course.price !== "Free" && <span className="text-gray-400 text-sm ml-1">credits</span>}
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {course.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <FaCheck className="text-amber-500 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
             
            </div>
          ))}
        </div>

        <div className="text-center pt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-700 hover:from-amber-700 hover:to-yellow-800 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300"
          >
            <FaArrowRight />
            Back to Simulator Home
          </Link>
        </div>
      </div>
    </div>
  </div>
);

const AboutUsPage = () => (
  <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black pt-24 px-4 sm:px-6 py-12">
    <div className="max-w-4xl mx-auto bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl shadow-amber-500/10">
      {/* Educational Banner */}
      <div className="mb-8 bg-amber-600/10 border border-amber-500/30 rounded-xl p-4">
        <p className="text-amber-300 text-sm text-center">
          ⚡ Educational Practice Simulator • All balances are virtual credits • No real money or financial services
        </p>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold text-amber-400 mb-8 text-center">
        About Practice Trading Simulator
      </h1>
      
      <div className="space-y-8 text-gray-300">
        <section className="text-center">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-amber-600 to-yellow-700 flex items-center justify-center">
            <FaChartLine className="text-5xl text-white" />
          </div>
          <p className="text-lg leading-relaxed">
            Welcome to our Trading Practice Simulator – an educational platform designed to help users 
            explore and understand trading strategies in a completely virtual environment. All activities 
            use virtual credits for simulation purposes only.
          </p>
        </section>

        <section>
          <h3 className="text-2xl font-semibold text-amber-300 mb-6 text-center">Our Educational Mission</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Learn by Doing", desc: "Practice strategies risk-free with virtual credits" },
              { title: "Understand Markets", desc: "Simulate market behavior without real money" },
              { title: "Test Strategies", desc: "Experiment with different approaches safely" },
              { title: "Educational Focus", desc: "Pure learning environment, no financial services" },
            ].map((item, index) => (
              <div key={index} className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-amber-500/30 transition-all">
                <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-r from-amber-600/20 to-yellow-700/20 p-8 rounded-xl border border-amber-500/30">
          <h3 className="text-2xl font-semibold text-amber-300 mb-4 text-center">Simulator Features</h3>
          <div className="space-y-6">
            {[
              { icon: "🎓", title: "Training Modules", desc: "Learn to use the simulator effectively" },
              { icon: "📊", title: "Market Simulation", desc: "Practice with realistic price behavior" },
              { icon: "🤝", title: "Community Practice", desc: "Learn with other simulator users" },
              { icon: "📱", title: "Mobile Access", desc: "Practice anytime, anywhere" },
              { icon: "🏆", title: "Learning Achievements", desc: "Track your simulator progress" },
            ].map((project, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="text-2xl mt-1">{project.icon}</div>
                <div>
                  <h4 className="text-lg font-semibold text-white">{project.title}</h4>
                  <p className="text-gray-400">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Disclaimer */}
        <section className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
          <h4 className="text-lg font-semibold text-amber-300 mb-2">Important Notice</h4>
          <p className="text-sm text-gray-400">
            This application is a trading practice simulator designed for educational purposes. 
            All balances, credits, and performance results displayed inside the app are virtual. 
            The app does not process real-money transactions or provide financial services. 
            Performance results are variable and not guaranteed.
          </p>
        </section>

        <div className="text-center pt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-600 to-yellow-700 hover:from-amber-700 hover:to-yellow-800 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300"
          >
            <FaArrowRight />
            Try the Simulator
          </Link>
        </div>
      </div>
    </div>
  </div>
);

// ============ MAIN LANDING PAGE COMPONENT ============

const LandingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Simulator Training Modules
  const courses = [
    {
      icon: <FaChartLine className="text-3xl" />,
      title: "Simulator Basics",
      description: "Learn to navigate the practice platform and use virtual credits",
      duration: "Self-paced",
      level: "Beginner",
      color: "from-amber-500 to-yellow-600"
    },
    {
      icon: <FaDollarSign className="text-3xl" />,
      title: "Virtual Credit System",
      description: "Understand how to use virtual credits for practice simulations",
      duration: "Self-paced",
      level: "Beginner",
      color: "from-yellow-600 to-amber-700"
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: "Risk Simulation",
      description: "Practice risk management concepts through virtual scenarios",
      duration: "Self-paced",
      level: "All Levels",
      color: "from-amber-700 to-yellow-800"
    },
    {
      icon: <FaLaptopCode className="text-3xl" />,
      title: "Strategy Testing",
      description: "Practice different trading approaches in a risk-free environment",
      duration: "Self-paced",
      level: "Intermediate",
      color: "from-amber-600 to-yellow-700"
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: "Group Practice",
      description: "Simulate market scenarios with other learners",
      duration: "Self-paced",
      level: "All Levels",
      color: "from-yellow-700 to-amber-800"
    },
    {
      icon: <FaTrophy className="text-3xl" />,
      title: "Advanced Simulation",
      description: "Master complex simulation techniques for experienced users",
      duration: "Self-paced",
      level: "Advanced",
      color: "from-amber-800 to-yellow-900"
    },
  ];

  // Benefits of Learning
  const benefits = [
    "Risk-free practice environment",
    "Virtual credits for learning",
    "No real money required",
    "Educational focus only",
    "Learn at your own pace",
    "Track your simulation progress",
    "Test multiple strategies safely",
    "Understand market concepts",
    "Build confidence through practice",
    "Free starter module included"
  ];

  // Features
  const features = [
    {
      icon: <FaVideo className="text-2xl" />,
      title: "Video Tutorials",
      description: "Step-by-step guides for using the simulator platform"
    },
    {
      icon: <FaBook className="text-2xl" />,
      title: "Practice Materials",
      description: "Exercises and scenarios for hands-on learning"
    },
    {
      icon: <FaMobileAlt className="text-2xl" />,
      title: "Mobile Practice",
      description: "Access your simulator on all devices"
    },
    {
      icon: <FaCertificate className="text-2xl" />,
      title: "Progress Tracking",
      description: "Monitor your learning achievements"
    }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
      
      setTimeout(() => {
        setStatus("");
      }, 3000);
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setIsMenuOpen(false);
      }
    }
  };

  useEffect(() => {
    if (location.pathname !== '/') return;

    const handleScroll = () => {
      const sections = ["home", "courses", "benefits", "contact"];
      const scrollY = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollY >= element.offsetTop && scrollY < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // Render supporting pages if not on home
  if (location.pathname !== '/') {
    return (
      <Routes>
        <Route path="/courses" element={<TradingCoursesPage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
      </Routes>
    );
  }

  return (
    <div className="bg-gradient-to-b from-gray-900 to-black text-gray-200 font-sans">
      {/* Global Educational Banner at the very top */}
      <div className="fixed top-0 left-0 w-full z-[60] bg-amber-600/20 backdrop-blur-md border-b border-amber-500/30 py-2">
        <p className="text-center text-xs sm:text-sm text-amber-300">
          ⚡ Educational Practice Simulator • All balances are virtual credits • No real money or financial services
        </p>
      </div>

      {/* Enhanced Navbar - adjust top position for banner */}
      <nav className="fixed top-8 left-0 w-full z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-800 shadow-lg shadow-amber-500/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
         <div className="w-12 h-12 rounded-lg  flex items-center justify-center overflow-hidden">
  <img
    src="/assets/logo.png"
    alt="Logo"
    className="w-12 h-12 object-contain"
  />
</div>


            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
              Xylos
            </h1>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-gray-300 font-medium">
            {[
              { id: "home", label: "Home" },
              { id: "courses", label: "Training" },
              { id: "benefits", label: "Features" },
              { id: "contact", label: "Support" }
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`hover:text-amber-400 transition-all duration-300 ${
                    activeSection === item.id ? "text-amber-400 font-semibold border-b-2 border-amber-400 pb-1" : ""
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-2xl text-gray-300 hover:text-amber-400 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-800">
            <ul className="flex flex-col p-4 gap-2">
              {[
                { id: "home", label: "Home" },
                { id: "courses", label: "Training" },
                { id: "benefits", label: "Features" },
                { id: "contact", label: "Support" }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left py-3 px-4 rounded-lg transition-all duration-300 ${
                      activeSection === item.id 
                        ? "bg-amber-500/20 text-amber-400 border-l-4 border-amber-400" 
                        : "text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Enhanced Hero Section */}
      <section
        id="home"
        className="min-h-screen pt-32 pb-16 px-4 sm:px-6 flex flex-col justify-center items-center text-center relative overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/5 to-yellow-900/3"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Educational Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-6">
            <span className="text-sm text-amber-300">Educational Practice Simulator</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-6xl font-extrabold mb-6 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 bg-clip-text text-transparent leading-tight">
            Practice Trading
            <br />
            Risk-Free Simulator
          </h1>
          
          <p className="text-gray-400 mb-10 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Learn and practice trading strategies in a completely virtual environment. 
            Use our simulation platform with virtual credits - no real money involved.
          </p>



          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { value: "10K+", label: "Active Learners" },
              { value: "1M+", label: "Simulations Run" },
              { value: "100%", label: "Virtual Credits" },
              { value: "24/7", label: "Practice Access" }
            ].map((stat, index) => (
              <div key={index} className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-amber-500/30 transition-all">
                <div className="text-2xl sm:text-3xl font-bold text-amber-400">{stat.value}</div>
                <div className="text-gray-400 text-sm mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Modules Section */}
      <section id="courses" className="py-20 px-4 sm:px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-amber-400">Simulator Training</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Learn to use our practice platform with structured training modules
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div
                key={index}
                className="group bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl border border-gray-800 shadow-lg hover:shadow-amber-500/10 hover:border-amber-500/30 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${course.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {course.icon}
                </div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-sm font-semibold">
                    {course.level}
                  </span>
                  <span className="text-gray-400 text-sm flex items-center">
                    <FaClock className="mr-1" /> {course.duration}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white group-hover:text-amber-300 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {course.description}
                </p>
            
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="pt-12 pb-20 px-4 sm:px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-amber-400">Why Practice With Us?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A safe, educational environment to learn and practice
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Benefits List */}
            <div className="bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl border border-amber-500 shadow-2xl shadow-amber-500/10">
              <h3 className="text-2xl font-bold text-amber-400 mb-6 text-center">Learning Benefits</h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <FaCheck className="text-amber-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-gradient-to-b from-gray-900 to-black p-6 rounded-2xl border border-gray-800 hover:border-amber-500/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r from-amber-500/20 to-yellow-600/20`}>
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                      <p className="text-gray-400">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section id="contact" className="py-0 pb-20 px-4 sm:px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-amber-400">Get Simulator Support</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Questions about the practice platform? Our team is here to help
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl border border-gray-800">
                <h3 className="text-2xl font-semibold mb-6 text-amber-300">Contact Information</h3>
                
                <div className="space-y-6">
                  {[
                    {
                      icon: <FaEnvelope className="text-amber-400 text-xl" />,
                      title: "Email",
                      content: "support@xylos.world",
                      link: "mailto:support@xylos.world"
                    },
                    {
                      icon: <FaPhone className="text-amber-400 text-xl" />,
                      title: "Phone",
                      content: "+90 5353690288",  // UPDATED phone number
                      link: "tel:+905353690288"
                    },
                    {
  icon: <FaMapMarkerAlt className="text-amber-400 text-xl" />,
  title: "Office Address",
  content: `Aldar HQ:
Level 3, Al Raha Beach, Abu Dhabi
Nation Towers Mall:
Level 2, Al Bateen, Abu Dhabi
Dubai Marina:
Level 9 & 10, Al Fattan Business Hub, Dubai`,
},
                    {
                      icon: <FaGlobe className="text-amber-400 text-xl" />,
                      title: "Platform",
                      content: "www.Xylos.world",
                      link: "https://www.Xylos.world"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4 text-gray-300 hover:text-amber-400 transition-colors">
                      <div className="bg-amber-500/20 p-3 rounded-lg mt-1">
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-semibold">{item.title}</p>
                        {item.link ? (
                          <a href={item.link} className="hover:underline">
                            {item.content}
                          </a>
                        ) : (
                          <p>{item.content}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support Hours */}
              <div className="bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl border border-gray-800">
                <h3 className="text-xl font-semibold mb-4 text-amber-300">Support Hours</h3>
                <div className="space-y-2 text-gray-300">
                  <p><span className="font-semibold">Monday - Saturday:</span> 9:00 AM - 9:00 PM IST</p>
                  <p><span className="font-semibold">Sunday:</span> 10:00 AM - 6:00 PM IST</p>
                  <p className="text-sm text-gray-400 mt-4">*24/7 email support available</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-b from-gray-900 to-black p-8 rounded-2xl border border-gray-800">
              <h3 className="text-2xl font-semibold mb-6 text-amber-300">Request Simulator Access</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-gray-500 transition-all"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-gray-500 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+90 5353690288"
                      className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-gray-500 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Experience Level</label>
                  <select className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white transition-all">
                    <option value="">Select your experience</option>
                    <option value="beginner">Beginner (New to simulation)</option>
                    <option value="intermediate">Intermediate (Some practice)</option>
                    <option value="advanced">Advanced (Experienced user)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what you'd like to learn or ask about the simulator..."
                    rows="3"
                    className="w-full p-4 bg-gray-900 border border-gray-700 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent text-white placeholder-gray-500 transition-all resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-4 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 ${
                    isLoading
                      ? 'bg-gray-700 cursor-not-allowed'
                      : 'bg-gradient-to-r from-amber-600 to-yellow-700 hover:from-amber-700 hover:to-yellow-800 hover:shadow-amber-500/40'
                  }`}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </span>
                  ) : status === "success" ? (
                    "✅ Request Sent!"
                  ) : status === "error" ? (
                    "❌ Try Again"
                  ) : (
                    "Get Free Simulator Access"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-10 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          {/* Important Disclaimer in Footer */}
          <div className="mb-8 p-4 bg-amber-600/5 border border-amber-500/20 rounded-xl">
            <p className="text-xs text-center text-amber-300/70">
              ⚡ This application is a trading practice simulator designed for educational purposes. 
              All balances, credits, and performance results displayed inside the app are virtual. 
              The app does not process real-money transactions or provide financial services. 
              Performance results are variable and not guaranteed.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 mb-8">
            {/* Company Info */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold text-amber-300 mb-2">Sunshine Enterprises</h3>
              <p className="text-sm max-w-sm">
                Educational trading practice simulator. Learn and practice in a 
                completely virtual environment with no real money involved.
              </p>
            </div>

            {/* Contact Details */}
            <div className="text-center md:text-left">
              <h4 className="font-semibold text-amber-300 mb-2">Contact Info</h4>
              <p>Email: <a href="mailto:support@xylos.world" className="hover:text-amber-400">support@xylos.world</a><br />
              Phone: <a href="tel:+905353690288" className="hover:text-amber-400">+90 5353690288</a></p>
            </div>

            {/* Address */}
            <div className="text-center md:text-left">
              <h4 className="font-semibold text-amber-300 mb-2">Office Address</h4>
              <p className="text-sm max-w-xs">
               Aldar HQ:
Level 3, Al Raha Beach, Abu Dhabi
Nation Towers Mall:
Level 2, Al Bateen, Abu Dhabi
Dubai Marina:
Level 9 & 10, Al Fattan Business Hub, Dubai
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center md:text-left">
              <h4 className="font-semibold text-amber-300 mb-2">Information</h4>
  <div className="space-y-1">

             <Link to="/privacy-policy" className="flex items-center gap-2 hover:text-amber-400">
  <Shield className="w-4 h-4" />
  Privacy Policy
</Link>
<Link to="/terms-conditions" className="flex items-center gap-2 hover:text-amber-400">
  <FileText className="w-4 h-4" />
  Terms of Use
</Link>
<Link to="/account-delete-request" className="flex items-center gap-2 hover:text-amber-400">
  <FileText className="w-4 h-4" />
  Account delete request
</Link>
</div>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="text-center text-sm text-gray-500 mt-8 pt-6 border-t border-gray-800">
            <p>S.No. 1 Sunshine Enterprises | All Rights Reserved.</p>
            <p className="text-xs mt-1">© {new Date().getFullYear()} Xylos | Educational Practice Platform</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;