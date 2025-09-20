'use client';

import { useState } from 'react';
import { CheckCircle, Circle, Clock, Award, BookOpen, ExternalLink, Play, Star } from 'lucide-react';

interface Milestone {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
  duration: string;
  courses: Course[];
}

interface Course {
  id: number;
  title: string;
  provider: string;
  duration: string;
  rating: number;
  price: string;
  type: 'free' | 'paid' | 'certification';
  url: string;
}

export default function LearningRoadmap() {
  const [selectedMilestone, setSelectedMilestone] = useState<number | null>(null);

  // Dummy data for learning roadmap
  const milestones: Milestone[] = [
    {
      id: 1,
      title: 'Foundation Skills',
      description: 'Build fundamental programming and problem-solving skills',
      status: 'completed',
      duration: '4-6 weeks',
      courses: [
        {
          id: 1,
          title: 'JavaScript Fundamentals',
          provider: 'freeCodeCamp',
          duration: '40 hours',
          rating: 4.8,
          price: 'Free',
          type: 'free',
          url: '#'
        },
        {
          id: 2,
          title: 'Problem Solving with Algorithms',
          provider: 'Coursera',
          duration: '20 hours',
          rating: 4.6,
          price: '$49',
          type: 'paid',
          url: '#'
        }
      ]
    },
    {
      id: 2,
      title: 'Frontend Development',
      description: 'Master modern frontend frameworks and tools',
      status: 'current',
      duration: '6-8 weeks',
      courses: [
        {
          id: 3,
          title: 'React Complete Guide',
          provider: 'Udemy',
          duration: '50 hours',
          rating: 4.9,
          price: '$89',
          type: 'paid',
          url: '#'
        },
        {
          id: 4,
          title: 'TypeScript for React Developers',
          provider: 'Pluralsight',
          duration: '15 hours',
          rating: 4.7,
          price: '$29/month',
          type: 'paid',
          url: '#'
        },
        {
          id: 5,
          title: 'CSS Grid and Flexbox',
          provider: 'MDN',
          duration: '10 hours',
          rating: 4.5,
          price: 'Free',
          type: 'free',
          url: '#'
        }
      ]
    },
    {
      id: 3,
      title: 'Backend Development',
      description: 'Learn server-side development and databases',
      status: 'upcoming',
      duration: '8-10 weeks',
      courses: [
        {
          id: 6,
          title: 'Node.js and Express',
          provider: 'The Odin Project',
          duration: '60 hours',
          rating: 4.8,
          price: 'Free',
          type: 'free',
          url: '#'
        },
        {
          id: 7,
          title: 'MongoDB University',
          provider: 'MongoDB',
          duration: '25 hours',
          rating: 4.6,
          price: 'Free',
          type: 'certification',
          url: '#'
        }
      ]
    },
    {
      id: 4,
      title: 'DevOps & Deployment',
      description: 'Learn deployment, CI/CD, and cloud platforms',
      status: 'upcoming',
      duration: '4-6 weeks',
      courses: [
        {
          id: 8,
          title: 'AWS Cloud Practitioner',
          provider: 'AWS Training',
          duration: '30 hours',
          rating: 4.7,
          price: '$300',
          type: 'certification',
          url: '#'
        },
        {
          id: 9,
          title: 'Docker and Kubernetes',
          provider: 'Linux Academy',
          duration: '35 hours',
          rating: 4.8,
          price: '$49/month',
          type: 'paid',
          url: '#'
        }
      ]
    },
    {
      id: 5,
      title: 'Advanced Topics',
      description: 'Specialize in advanced frameworks and best practices',
      status: 'upcoming',
      duration: '6-8 weeks',
      courses: [
        {
          id: 10,
          title: 'Next.js Masterclass',
          provider: 'Vercel',
          duration: '20 hours',
          rating: 4.9,
          price: 'Free',
          type: 'free',
          url: '#'
        },
        {
          id: 11,
          title: 'GraphQL with Apollo',
          provider: 'Apollo GraphQL',
          duration: '15 hours',
          rating: 4.7,
          price: 'Free',
          type: 'free',
          url: '#'
        }
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-6 w-6 text-green-600" />;
      case 'current':
        return <Play className="h-6 w-6 text-blue-600" />;
      case 'upcoming':
        return <Circle className="h-6 w-6 text-gray-400" />;
      default:
        return <Circle className="h-6 w-6 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-200 bg-green-50';
      case 'current':
        return 'border-blue-200 bg-blue-50';
      case 'upcoming':
        return 'border-gray-200 bg-gray-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'free':
        return 'text-green-600 bg-green-100';
      case 'paid':
        return 'text-blue-600 bg-blue-100';
      case 'certification':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const completedMilestones = milestones.filter(m => m.status === 'completed').length;
  const totalMilestones = milestones.length;
  const progressPercentage = Math.round((completedMilestones / totalMilestones) * 100);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Roadmap</h1>
          <p className="text-gray-600">
            Your personalized learning path to achieve your career goals.
          </p>
        </div>

        {/* Progress Overview */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Overall Progress</h2>
            <span className="text-2xl font-bold text-blue-600">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>{completedMilestones} of {totalMilestones} milestones completed</span>
            <span>Estimated completion: 6-8 months</span>
          </div>
        </div>

        {/* Milestones Timeline */}
        <div className="space-y-6">
          {milestones.map((milestone, index) => (
            <div
              key={milestone.id}
              className={`bg-white rounded-xl shadow-sm border-2 ${getStatusColor(milestone.status)} transition-all duration-200 hover:shadow-md`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      {getStatusIcon(milestone.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {milestone.title}
                        </h3>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                          {milestone.duration}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-4">{milestone.description}</p>
                      
                      {/* Courses */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {milestone.courses.map((course) => (
                          <div key={course.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-medium text-gray-900 text-sm">{course.title}</h4>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(course.type)}`}>
                                {course.type}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 mb-2">{course.provider}</p>
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                              <div className="flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {course.duration}
                              </div>
                              <div className="flex items-center">
                                <Star className="h-3 w-3 mr-1 text-yellow-400" />
                                {course.rating}
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-gray-900">{course.price}</span>
                              <a
                                href={course.url}
                                className="text-blue-600 hover:text-blue-700 text-xs font-medium flex items-center"
                              >
                                View
                                <ExternalLink className="h-3 w-3 ml-1" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div className="mt-8 bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Award className="h-5 w-5 mr-2 text-yellow-500" />
            Recommended Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <h3 className="font-medium text-gray-900 mb-2">AWS Cloud Practitioner</h3>
              <p className="text-sm text-gray-600 mb-2">Validate your cloud knowledge</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">3-6 months</span>
                <span className="text-sm font-medium text-blue-600">$100</span>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <h3 className="font-medium text-gray-900 mb-2">React Developer Certification</h3>
              <p className="text-sm text-gray-600 mb-2">Meta's official React certification</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">2-4 months</span>
                <span className="text-sm font-medium text-green-600">Free</span>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <h3 className="font-medium text-gray-900 mb-2">MongoDB Developer</h3>
              <p className="text-sm text-gray-600 mb-2">Database development skills</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">1-3 months</span>
                <span className="text-sm font-medium text-green-600">Free</span>
              </div>
            </div>
          </div>
        </div>

        {/* Study Tips */}
        <div className="mt-8 bg-blue-50 p-6 rounded-xl">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <BookOpen className="h-5 w-5 mr-2 text-blue-600" />
            Study Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Time Management</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Dedicate 2-3 hours daily to learning</li>
                <li>• Use the Pomodoro technique for focus</li>
                <li>• Take breaks between study sessions</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Learning Strategy</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Practice coding daily</li>
                <li>• Build projects to apply knowledge</li>
                <li>• Join study groups or communities</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

