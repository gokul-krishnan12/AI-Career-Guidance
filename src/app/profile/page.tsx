'use client';

import { useState } from 'react';
import { User, Target, BookOpen, TrendingUp, Award, Clock, Star, ExternalLink, Edit, Settings } from 'lucide-react';

interface Recommendation {
  id: number;
  title: string;
  type: 'course' | 'job' | 'skill' | 'certification';
  description: string;
  priority: 'high' | 'medium' | 'low';
  status: 'new' | 'in_progress' | 'completed';
  date: string;
}

interface ProgressItem {
  id: number;
  title: string;
  category: string;
  progress: number;
  target: number;
  unit: string;
}

export default function ProfileDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Dummy data for user profile
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    title: 'Frontend Developer',
    location: 'San Francisco, CA',
    joinDate: 'January 2024',
    avatar: null,
    level: 'Intermediate',
    points: 1250
  };

  const recommendations: Recommendation[] = [
    {
      id: 1,
      title: 'Complete React Advanced Patterns Course',
      type: 'course',
      description: 'Based on your skill gap analysis, this course will help you master advanced React concepts.',
      priority: 'high',
      status: 'new',
      date: '2 days ago'
    },
    {
      id: 2,
      title: 'Apply for Senior Frontend Developer at TechCorp',
      type: 'job',
      description: 'Your skills match 85% of the requirements for this position.',
      priority: 'high',
      status: 'new',
      date: '1 day ago'
    },
    {
      id: 3,
      title: 'Learn TypeScript Fundamentals',
      type: 'skill',
      description: 'TypeScript is becoming essential for modern frontend development.',
      priority: 'medium',
      status: 'in_progress',
      date: '3 days ago'
    },
    {
      id: 4,
      title: 'AWS Cloud Practitioner Certification',
      type: 'certification',
      description: 'Cloud skills are in high demand and will boost your career prospects.',
      priority: 'medium',
      status: 'new',
      date: '5 days ago'
    }
  ];

  const progressItems: ProgressItem[] = [
    {
      id: 1,
      title: 'JavaScript Mastery',
      category: 'Programming',
      progress: 75,
      target: 100,
      unit: '%'
    },
    {
      id: 2,
      title: 'React Development',
      category: 'Frontend',
      progress: 60,
      target: 100,
      unit: '%'
    },
    {
      id: 3,
      title: 'Courses Completed',
      category: 'Learning',
      progress: 8,
      target: 12,
      unit: 'courses'
    },
    {
      id: 4,
      title: 'Certifications',
      category: 'Achievements',
      progress: 2,
      target: 5,
      unit: 'certs'
    }
  ];

  const recentActivity = [
    { id: 1, action: 'Completed JavaScript Fundamentals course', time: '2 hours ago', type: 'course' },
    { id: 2, action: 'Updated skill assessment', time: '1 day ago', type: 'assessment' },
    { id: 3, action: 'Applied for Frontend Developer position', time: '2 days ago', type: 'job' },
    { id: 4, action: 'Earned React Basics badge', time: '3 days ago', type: 'achievement' },
    { id: 5, action: 'Started TypeScript course', time: '4 days ago', type: 'course' }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'course': return <BookOpen className="h-4 w-4" />;
      case 'job': return <Target className="h-4 w-4" />;
      case 'skill': return <TrendingUp className="h-4 w-4" />;
      case 'certification': return <Award className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'course': return 'text-blue-600 bg-blue-100';
      case 'job': return 'text-green-600 bg-green-100';
      case 'skill': return 'text-purple-600 bg-purple-100';
      case 'certification': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'text-blue-600 bg-blue-100';
      case 'in_progress': return 'text-yellow-600 bg-yellow-100';
      case 'completed': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'recommendations', label: 'Recommendations', icon: Target },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'activity', label: 'Activity', icon: Clock }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                <p className="text-gray-600">{user.title} • {user.location}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-500">Level: {user.level}</span>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm text-gray-500">{user.points} points</span>
                </div>
              </div>
            </div>
            <button className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <BookOpen className="h-8 w-8 text-blue-600" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-600">Courses Completed</p>
                        <p className="text-2xl font-bold text-gray-900">8</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <Award className="h-8 w-8 text-green-600" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-600">Certifications</p>
                        <p className="text-2xl font-bold text-gray-900">2</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <Target className="h-8 w-8 text-purple-600" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-600">Skills Mastered</p>
                        <p className="text-2xl font-bold text-gray-900">12</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <TrendingUp className="h-8 w-8 text-yellow-600" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-600">Career Score</p>
                        <p className="text-2xl font-bold text-gray-900">85%</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Overview */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Progress</h3>
                  <div className="space-y-4">
                    {progressItems.map((item) => (
                      <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{item.title}</h4>
                          <span className="text-sm text-gray-600">
                            {item.progress}/{item.target} {item.unit}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(item.progress / item.target) * 100}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Personalized Recommendations</h3>
                  <span className="text-sm text-gray-500">{recommendations.length} recommendations</span>
                </div>
                {recommendations.map((rec) => (
                  <div key={rec.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${getTypeColor(rec.type)}`}>
                          {getTypeIcon(rec.type)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-1">{rec.title}</h4>
                          <p className="text-gray-600 text-sm mb-2">{rec.description}</p>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(rec.priority)}`}>
                              {rec.priority} priority
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(rec.status)}`}>
                              {rec.status.replace('_', ' ')}
                            </span>
                            <span className="text-xs text-gray-500">{rec.date}</span>
                          </div>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center">
                        View
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'progress' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Detailed Progress</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {progressItems.map((item) => (
                    <div key={item.id} className="bg-gray-50 p-6 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-gray-900">{item.title}</h4>
                        <span className="text-sm text-gray-500">{item.category}</span>
                      </div>
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Progress</span>
                          <span>{item.progress}/{item.target} {item.unit}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                            style={{ width: `${(item.progress / item.target) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-center">
                        <span className="text-2xl font-bold text-gray-900">
                          {Math.round((item.progress / item.target) * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className={`p-2 rounded-lg ${getTypeColor(activity.type)}`}>
                        {getTypeIcon(activity.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
              <BookOpen className="h-5 w-5 mr-2 text-blue-600" />
              <span className="font-medium text-gray-900">Browse Courses</span>
            </button>
            <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
              <Target className="h-5 w-5 mr-2 text-green-600" />
              <span className="font-medium text-gray-900">Find Jobs</span>
            </button>
            <button className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
              <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
              <span className="font-medium text-gray-900">Update Skills</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

