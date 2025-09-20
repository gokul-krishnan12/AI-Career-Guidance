'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface AssessmentData {
  education: string;
  experience: string;
  skills: string[];
  interests: string[];
  workStyle: string;
  goals: string;
}

export default function Assessment() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({
    education: '',
    experience: '',
    skills: [],
    interests: [],
    workStyle: '',
    goals: '',
  });
  const router = useRouter();

  const totalSteps = 6;

  const educationOptions = [
    'High School',
    'Associate Degree',
    'Bachelor\'s Degree',
    'Master\'s Degree',
    'PhD/Doctorate',
    'Professional Certification',
  ];

  const experienceOptions = [
    'No experience',
    '1-2 years',
    '3-5 years',
    '6-10 years',
    '11-15 years',
    '15+ years',
  ];

  const skillOptions = [
    'Programming',
    'Data Analysis',
    'Project Management',
    'Marketing',
    'Sales',
    'Design',
    'Writing',
    'Leadership',
    'Communication',
    'Problem Solving',
    'Research',
    'Customer Service',
  ];

  const interestOptions = [
    'Technology',
    'Healthcare',
    'Finance',
    'Education',
    'Arts & Creative',
    'Sports & Fitness',
    'Travel & Tourism',
    'Environment & Sustainability',
    'Social Work',
    'Business & Entrepreneurship',
    'Science & Research',
    'Media & Entertainment',
  ];

  const workStyleOptions = [
    'Team collaboration',
    'Independent work',
    'Leadership roles',
    'Creative problem solving',
    'Structured environments',
    'Fast-paced environments',
    'Remote work',
    'Client interaction',
  ];

  const handleSkillToggle = (skill: string) => {
    setAssessmentData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setAssessmentData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      router.push('/skills');
    }, 2000);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">What's your highest level of education?</h3>
            <div className="space-y-3">
              {educationOptions.map((option) => (
                <label key={option} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="education"
                    value={option}
                    checked={assessmentData.education === option}
                    onChange={(e) => setAssessmentData(prev => ({ ...prev, education: e.target.value }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-3 text-gray-900">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">How many years of professional experience do you have?</h3>
            <div className="space-y-3">
              {experienceOptions.map((option) => (
                <label key={option} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="experience"
                    value={option}
                    checked={assessmentData.experience === option}
                    onChange={(e) => setAssessmentData(prev => ({ ...prev, experience: e.target.value }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-3 text-gray-900">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">Which skills do you currently have? (Select all that apply)</h3>
            <div className="grid grid-cols-2 gap-3">
              {skillOptions.map((skill) => (
                <label key={skill} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={assessmentData.skills.includes(skill)}
                    onChange={() => handleSkillToggle(skill)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-gray-900 text-sm">{skill}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">What are your main interests? (Select all that apply)</h3>
            <div className="grid grid-cols-2 gap-3">
              {interestOptions.map((interest) => (
                <label key={interest} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={assessmentData.interests.includes(interest)}
                    onChange={() => handleInterestToggle(interest)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-gray-900 text-sm">{interest}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">What work style suits you best?</h3>
            <div className="space-y-3">
              {workStyleOptions.map((style) => (
                <label key={style} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name="workStyle"
                    value={style}
                    checked={assessmentData.workStyle === style}
                    onChange={(e) => setAssessmentData(prev => ({ ...prev, workStyle: e.target.value }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-3 text-gray-900">{style}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">What are your main career goals?</h3>
            <textarea
              value={assessmentData.goals}
              onChange={(e) => setAssessmentData(prev => ({ ...prev, goals: e.target.value }))}
              placeholder="Tell us about your career aspirations, what you want to achieve, and where you see yourself in the future..."
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-none"
              rows={6}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-sm p-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Step {currentStep} of {totalSteps}
              </span>
              <span className="text-sm text-gray-500">
                {Math.round((currentStep / totalSteps) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step Content */}
          <div className="mb-8">
            {renderStep()}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={handleNext}
                className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4 mr-1" />
                    Complete Assessment
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

