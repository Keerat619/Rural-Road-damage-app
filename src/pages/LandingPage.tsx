import { Link } from 'react-router-dom';
import { MapPin, CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { mockReports, testimonials } from '../data/mockData';
import Footer from '../components/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <HeroSection />
      <StatsSection />
      <HowItWorksSection />
      <RecentReportsSection />
      <MapSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1533073526757-2c8ca1df9f1c?w=1600&h=900&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Report Road Damage.
          <br />
          <span className="text-green-400">Save Lives.</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
          Join thousands of citizens monitoring rural roads. Report damage, track repairs, and make our roads safer for everyone.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/report"
            className="px-8 py-4 bg-[#1B5E20] hover:bg-[#155d1f] text-white rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center space-x-2"
          >
            <span>Report Damage</span>
            <ArrowRight size={20} />
          </Link>
          <Link
            to="/dashboard"
            className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 rounded-lg font-semibold text-lg shadow-xl transform hover:scale-105 transition-all"
          >
            Track Report
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatsSection() {
  const [counts, setCounts] = useState({
    reports: 0,
    resolved: 0,
    villages: 0,
    districts: 0
  });

  useEffect(() => {
    const targets = {
      reports: 10000,
      resolved: 8500,
      villages: 500,
      districts: 50
    };

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setCounts({
        reports: Math.floor(targets.reports * progress),
        resolved: Math.floor(targets.resolved * progress),
        villages: Math.floor(targets.villages * progress),
        districts: Math.floor(targets.districts * progress)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-r from-[#1B5E20] to-[#2e7d32] dark:from-green-800 dark:to-green-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="text-white">
            <div className="text-4xl md:text-5xl font-bold mb-2 flex items-center justify-center">
              {counts.reports.toLocaleString()}+
              <TrendingUp className="ml-2" size={32} />
            </div>
            <p className="text-green-100 text-lg">Reports Submitted</p>
          </div>
          <div className="text-white">
            <div className="text-4xl md:text-5xl font-bold mb-2 flex items-center justify-center">
              {counts.resolved.toLocaleString()}+
              <CheckCircle className="ml-2" size={32} />
            </div>
            <p className="text-green-100 text-lg">Issues Resolved</p>
          </div>
          <div className="text-white">
            <div className="text-4xl md:text-5xl font-bold mb-2">
              {counts.villages.toLocaleString()}+
            </div>
            <p className="text-green-100 text-lg">Villages Covered</p>
          </div>
          <div className="text-white">
            <div className="text-4xl md:text-5xl font-bold mb-2">
              {counts.districts.toLocaleString()}+
            </div>
            <p className="text-green-100 text-lg">Districts</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HowItWorksSection() {
  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-800" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Three simple steps to report and track road damage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
            <div className="text-6xl mb-6 flex justify-center">📸</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              1. Capture
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-center">
              Take a clear photo of the damaged road section using your smartphone camera.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
            <div className="text-6xl mb-6 flex justify-center">📍</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              2. Report
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-center">
              Submit the report with GPS location, damage type, and severity level.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
            <div className="text-6xl mb-6 flex justify-center">✅</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              3. Track
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-center">
              Monitor the repair progress in real-time through your dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecentReportsSection() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-green-500';
      case 'in-progress': return 'bg-blue-500';
      case 'pending': return 'bg-yellow-500';
      case 'rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Recent Reports
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Latest road damage reports from across the region
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockReports.map((report) => (
            <Link
              key={report.id}
              to={`/complaint/${report.id}`}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="relative h-48">
                <img
                  src={report.image}
                  alt={report.location}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-3 right-3 w-3 h-3 rounded-full ${getStatusColor(report.status)} ring-4 ring-white`}></div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                    {report.location}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 flex items-center">
                  <MapPin size={14} className="mr-1" />
                  {report.district}
                </p>
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(report.severity)}`}>
                    {report.severity.toUpperCase()}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {report.status.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/dashboard"
            className="inline-flex items-center px-6 py-3 bg-[#1B5E20] hover:bg-[#155d1f] text-white rounded-lg font-semibold transition-all"
          >
            View All Reports
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MapSection() {
  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Interactive Map
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            View reported issues across the region
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden">
          <div className="relative h-[500px] bg-gradient-to-br from-blue-100 to-green-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z" fill="currentColor" className="text-green-300" />
              </svg>
            </div>
            
            {/* Mock Map Pins */}
            <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <MapPin size={20} className="text-white" />
            </div>
            <div className="absolute top-1/3 right-1/3 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.2s' }}>
              <MapPin size={20} className="text-white" />
            </div>
            <div className="absolute bottom-1/3 left-1/2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.4s' }}>
              <MapPin size={20} className="text-white" />
            </div>
            <div className="absolute top-1/2 right-1/4 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.6s' }}>
              <MapPin size={20} className="text-white" />
            </div>

            <div className="relative z-10 text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl">
              <p className="text-2xl font-semibold text-gray-700 dark:text-gray-200">🗺️ Interactive Map</p>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Click on pins to view report details</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What People Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Testimonials from citizens across rural India
          </p>
        </div>

        <div className="relative">
          <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-12 shadow-xl">
            <div className="text-center">
              <div className="text-6xl mb-6">{testimonials[currentIndex].avatar}</div>
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 mb-6 italic">
                "{testimonials[currentIndex].text}"
              </p>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                {testimonials[currentIndex].village}
              </p>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-[#1B5E20] w-8'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
