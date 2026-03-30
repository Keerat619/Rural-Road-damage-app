import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, User, CheckCircle, Clock, MessageSquare } from 'lucide-react';
import { mockReports } from '../data/mockData';
import Footer from '../components/Footer';

export default function ComplaintDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const report = mockReports.find(r => r.id === id);

  if (!report) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Report Not Found
          </h1>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-[#1B5E20] text-white rounded-lg hover:bg-[#155d1f]"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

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

  const timeline = [
    {
      status: 'Reported',
      date: report.dateReported,
      description: 'Report submitted by citizen',
      completed: true
    },
    {
      status: 'Acknowledged',
      date: '2024-01-16',
      description: 'Report acknowledged by authorities',
      completed: report.status !== 'pending'
    },
    {
      status: 'In Progress',
      date: '2024-01-18',
      description: 'Repair work started',
      completed: report.status === 'resolved' || report.status === 'in-progress'
    },
    {
      status: 'Resolved',
      date: report.status === 'resolved' ? '2024-01-22' : '-',
      description: 'Issue resolved and verified',
      completed: report.status === 'resolved'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-[#1B5E20] dark:hover:text-green-400 mb-4"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Report #{report.id}
              </h1>
              <div className="flex items-center space-x-4">
                <span className={`px-4 py-1 rounded-full text-sm font-semibold ${getSeverityColor(report.severity)}`}>
                  {report.severity.toUpperCase()}
                </span>
                <span className={`px-4 py-1 rounded-full text-white text-sm font-semibold ${getStatusColor(report.status)}`}>
                  {report.status.replace('-', ' ').toUpperCase()}
                </span>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 flex space-x-3">
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold">
                Update Status
              </button>
              <button className="px-6 py-3 bg-[#1B5E20] hover:bg-[#155d1f] text-white rounded-lg font-semibold">
                Assign Team
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Image and Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <img
                src={report.image}
                alt={report.location}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Details */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Report Details
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="text-gray-400 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                    <p className="text-lg text-gray-900 dark:text-white font-medium">
                      {report.location}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {report.district}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      Coordinates: {report.coordinates.lat}, {report.coordinates.lng}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Calendar className="text-gray-400 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Date Reported</p>
                    <p className="text-lg text-gray-900 dark:text-white font-medium">
                      {new Date(report.dateReported).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <User className="text-gray-400 mt-1" size={20} />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Reported By</p>
                    <p className="text-lg text-gray-900 dark:text-white font-medium">
                      {report.reportedBy}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Damage Type</p>
                  <p className="text-lg text-gray-900 dark:text-white font-medium capitalize">
                    {report.damageType}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Description</p>
                  <p className="text-gray-700 dark:text-gray-300">
                    {report.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <MessageSquare className="mr-2" size={24} />
                Comments & Updates
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                      A
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-gray-900 dark:text-white">Admin Team</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">2 days ago</p>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 mt-1">
                        Repair team has been assigned. Work will begin tomorrow morning.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      R
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-gray-900 dark:text-white">{report.reportedBy}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">3 days ago</p>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 mt-1">
                        Thank you for acknowledging the report. Looking forward to the repair.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <textarea
                  placeholder="Add a comment..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1B5E20] dark:bg-gray-700 dark:text-white mb-3"
                />
                <button className="px-6 py-2 bg-[#1B5E20] hover:bg-[#155d1f] text-white rounded-lg font-semibold">
                  Post Comment
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Timeline */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Status Timeline
              </h2>
              
              <div className="space-y-6">
                {timeline.map((item, index) => (
                  <div key={index} className="relative">
                    {index !== timeline.length - 1 && (
                      <div className={`absolute left-4 top-10 bottom-0 w-0.5 ${
                        item.completed ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                      }`} />
                    )}
                    
                    <div className="flex items-start space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        item.completed 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
                      }`}>
                        {item.completed ? (
                          <CheckCircle size={16} />
                        ) : (
                          <Clock size={16} />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <p className={`font-semibold ${
                          item.completed 
                            ? 'text-gray-900 dark:text-white' 
                            : 'text-gray-500 dark:text-gray-400'
                        }`}>
                          {item.status}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {item.description}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {item.date !== '-' ? new Date(item.date).toLocaleDateString() : 'Pending'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
