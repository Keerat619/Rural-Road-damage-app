import { useState } from 'react';
import { Upload, MapPin, FileText, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const damageTypes = [
  { id: 'pothole', label: 'Pothole', icon: '🕳️' },
  { id: 'crack', label: 'Crack', icon: '⚡' },
  { id: 'erosion', label: 'Erosion', icon: '🌊' },
  { id: 'flooding', label: 'Flooding', icon: '💧' }
];

export default function ReportForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    image: null as File | null,
    imagePreview: '',
    location: '',
    coordinates: { lat: '', lng: '' },
    damageType: '',
    severity: 50,
    description: ''
  });
  const navigate = useNavigate();

  const steps = [
    { number: 1, title: 'Upload Photo', icon: Upload },
    { number: 2, title: 'Location', icon: MapPin },
    { number: 3, title: 'Details', icon: FileText },
    { number: 4, title: 'Review', icon: CheckCircle }
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({
        ...formData,
        image: file,
        imagePreview: URL.createObjectURL(file)
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setFormData({
        ...formData,
        image: file,
        imagePreview: URL.createObjectURL(file)
      });
    }
  };

  const getSeverityColor = () => {
    const severity = formData.severity;
    if (severity < 25) return 'bg-green-500';
    if (severity < 50) return 'bg-yellow-500';
    if (severity < 75) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getSeverityLabel = () => {
    const severity = formData.severity;
    if (severity < 25) return 'Low';
    if (severity < 50) return 'Medium';
    if (severity < 75) return 'High';
    return 'Critical';
  };

  const handleSubmit = () => {
    // Simulate submission
    alert('Report submitted successfully! Report ID: RW' + Math.floor(Math.random() * 10000));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      currentStep >= step.number
                        ? 'bg-[#1B5E20] text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                    } transition-all`}
                  >
                    <step.icon size={20} />
                  </div>
                  <span className="text-sm mt-2 font-medium text-gray-700 dark:text-gray-300 hidden md:block">
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 ${
                      currentStep > step.number
                        ? 'bg-[#1B5E20]'
                        : 'bg-gray-200 dark:bg-gray-700'
                    } transition-all`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          {currentStep === 1 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Upload Photo
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Take a clear photo of the damaged road section
              </p>

              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-4 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-12 text-center hover:border-[#1B5E20] dark:hover:border-green-500 transition-all cursor-pointer"
              >
                {formData.imagePreview ? (
                  <div className="space-y-4">
                    <img
                      src={formData.imagePreview}
                      alt="Preview"
                      className="max-h-64 mx-auto rounded-lg"
                    />
                    <button
                      onClick={() => setFormData({ ...formData, image: null, imagePreview: '' })}
                      className="text-red-500 hover:text-red-600"
                    >
                      Remove Image
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer">
                    <div className="text-6xl mb-4">📸</div>
                    <p className="text-xl text-gray-700 dark:text-gray-300 mb-2">
                      Drag and drop an image here
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 mb-4">or</p>
                    <span className="px-6 py-3 bg-[#1B5E20] text-white rounded-lg inline-block hover:bg-[#155d1f] transition-all">
                      Browse Files
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Location Details
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Provide the exact location of the damaged road
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Location / Address
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g., NH-44, Kothagudem Village"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1B5E20] dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Latitude
                    </label>
                    <input
                      type="text"
                      value={formData.coordinates.lat}
                      onChange={(e) => setFormData({
                        ...formData,
                        coordinates: { ...formData.coordinates, lat: e.target.value }
                      })}
                      placeholder="17.5501"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1B5E20] dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Longitude
                    </label>
                    <input
                      type="text"
                      value={formData.coordinates.lng}
                      onChange={(e) => setFormData({
                        ...formData,
                        coordinates: { ...formData.coordinates, lng: e.target.value }
                      })}
                      placeholder="80.6193"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1B5E20] dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>

                {/* Mock Map */}
                <div className="bg-gradient-to-br from-blue-100 to-green-100 dark:from-gray-700 dark:to-gray-600 h-64 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={48} className="text-[#1B5E20] dark:text-green-400 mx-auto mb-2" />
                    <p className="text-gray-700 dark:text-gray-200 font-semibold">
                      Click to select location on map
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Damage Details
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Specify the type and severity of the damage
              </p>

              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Damage Type
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {damageTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({ ...formData, damageType: type.id })}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          formData.damageType === type.id
                            ? 'border-[#1B5E20] bg-green-50 dark:bg-green-900/20 dark:border-green-500'
                            : 'border-gray-300 dark:border-gray-600 hover:border-[#1B5E20] dark:hover:border-green-500'
                        }`}
                      >
                        <div className="text-4xl mb-2">{type.icon}</div>
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {type.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Severity: <span className="font-bold">{getSeverityLabel()}</span>
                  </label>
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={formData.severity}
                      onChange={(e) => setFormData({ ...formData, severity: parseInt(e.target.value) })}
                      className="w-full h-3 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #4CAF50 0%, #FFC107 33%, #FF9800 66%, #F44336 100%)`
                      }}
                    />
                    <div
                      className={`absolute top-0 w-6 h-6 ${getSeverityColor()} rounded-full border-4 border-white shadow-lg transform -translate-y-1.5`}
                      style={{ left: `calc(${formData.severity}% - 12px)` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                    <span>Low</span>
                    <span>Medium</span>
                    <span>High</span>
                    <span>Critical</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    placeholder="Provide additional details about the damage..."
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1B5E20] dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Review & Submit
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Please review your report before submitting
              </p>

              <div className="space-y-6">
                {formData.imagePreview && (
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Photo</h3>
                    <img
                      src={formData.imagePreview}
                      alt="Report"
                      className="max-h-64 rounded-lg"
                    />
                  </div>
                )}

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Location</h3>
                  <p className="text-gray-600 dark:text-gray-300">{formData.location || 'Not provided'}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Coordinates: {formData.coordinates.lat}, {formData.coordinates.lng}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Damage Type</h3>
                  <p className="text-gray-600 dark:text-gray-300 capitalize">
                    {formData.damageType || 'Not selected'}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Severity</h3>
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 ${getSeverityColor()} rounded-full`}></div>
                    <span className="text-gray-600 dark:text-gray-300">{getSeverityLabel()}</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {formData.description || 'No description provided'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-12">
            <button
              onClick={() => currentStep > 1 && setCurrentStep(currentStep - 1)}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 ${
                currentStep === 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              } transition-all`}
            >
              <ArrowLeft size={20} />
              <span>Back</span>
            </button>

            {currentStep < 4 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="px-6 py-3 bg-[#1B5E20] hover:bg-[#155d1f] text-white rounded-lg font-semibold flex items-center space-x-2 transition-all"
              >
                <span>Next</span>
                <ArrowRight size={20} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-[#1B5E20] hover:bg-[#155d1f] text-white rounded-lg font-semibold flex items-center space-x-2 transition-all"
              >
                <CheckCircle size={20} />
                <span>Submit Report</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
