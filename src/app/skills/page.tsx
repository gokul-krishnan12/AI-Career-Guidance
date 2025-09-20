'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, Target, CheckCircle, AlertCircle } from 'lucide-react';

interface Skill {
  name: string;
  currentLevel: number;
  requiredLevel: number;
  category: string;
  priority: 'high' | 'medium' | 'low';
}

export default function SkillGapAnalysis() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');

  // Dummy data for skills analysis
  const skills: Skill[] = [
    { name: 'JavaScript', currentLevel: 60, requiredLevel: 85, category: 'Technical', priority: 'high' },
    { name: 'React', currentLevel: 40, requiredLevel: 80, category: 'Technical', priority: 'high' },
    { name: 'Node.js', currentLevel: 30, requiredLevel: 70, category: 'Technical', priority: 'high' },
    { name: 'Project Management', currentLevel: 70, requiredLevel: 90, category: 'Soft Skills', priority: 'medium' },
    { name: 'Communication', currentLevel: 80, requiredLevel: 85, category: 'Soft Skills', priority: 'medium' },
    { name: 'Leadership', currentLevel: 50, requiredLevel: 75, category: 'Soft Skills', priority: 'high' },
    { name: 'Data Analysis', currentLevel: 35, requiredLevel: 70, category: 'Technical', priority: 'medium' },
    { name: 'UI/UX Design', currentLevel: 25, requiredLevel: 60, category: 'Design', priority: 'low' },
    { name: 'Agile/Scrum', currentLevel: 60, requiredLevel: 80, category: 'Methodology', priority: 'medium' },
    { name: 'Cloud Computing', currentLevel: 20, requiredLevel: 65, category: 'Technical', priority: 'high' },
  ];

  const categories = ['all', ...Array.from(new Set(skills.map(skill => skill.category)))];
  const priorities = ['all', 'high', 'medium', 'low'];

  const filteredSkills = skills.filter(skill => {
    const categoryMatch = selectedCategory === 'all' || skill.category === selectedCategory;
    const priorityMatch = selectedPriority === 'all' || skill.priority === selectedPriority;
    return categoryMatch && priorityMatch;
  });

  const getGapLevel = (current: number, required: number) => {
    const gap = required - current;
    if (gap <= 10) return 'low';
    if (gap <= 30) return 'medium';
    return 'high';
  };

  const getGapColor = (gap: string) => {
    switch (gap) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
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

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="h-4 w-4" />;
      case 'medium': return <Target className="h-4 w-4" />;
      case 'low': return <CheckCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const overallProgress = Math.round(
    (filteredSkills.reduce((sum, skill) => sum + skill.currentLevel, 0) / 
     filteredSkills.reduce((sum, skill) => sum + skill.requiredLevel, 0)) * 100
  );

  const highPrioritySkills = skills.filter(skill => skill.priority === 'high').length;
  const completedSkills = skills.filter(skill => skill.currentLevel >= skill.requiredLevel).length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Skill Gap Analysis</h1>
          <p className="text-gray-600">
            Analyze your current skills against your career goals to identify areas for improvement.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Overall Progress</p>
                <p className="text-2xl font-bold text-gray-900">{overallProgress}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">High Priority</p>
                <p className="text-2xl font-bold text-gray-900">{highPrioritySkills}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{completedSkills}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Skills</p>
                <p className="text-2xl font-bold text-gray-900">{skills.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {priorities.map(priority => (
                  <option key={priority} value={priority}>
                    {priority === 'all' ? 'All Priorities' : priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredSkills.map((skill, index) => {
            const gap = getGapLevel(skill.currentLevel, skill.requiredLevel);
            const gapValue = skill.requiredLevel - skill.currentLevel;
            
            return (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{skill.name}</h3>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(skill.priority)}`}>
                      {getPriorityIcon(skill.priority)}
                      <span className="ml-1">{skill.priority}</span>
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGapColor(gap)}`}>
                      {gapValue}% gap
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Current Level</span>
                      <span>{skill.currentLevel}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${skill.currentLevel}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Required Level</span>
                      <span>{skill.requiredLevel}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${skill.requiredLevel}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Category: {skill.category}</span>
                    {skill.currentLevel >= skill.requiredLevel ? (
                      <span className="text-green-600 font-medium flex items-center">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Goal Achieved
                      </span>
                    ) : (
                      <span className="text-orange-600 font-medium flex items-center">
                        <TrendingDown className="h-4 w-4 mr-1" />
                        Needs Improvement
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recommendations */}
        <div className="mt-8 bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">High Priority Skills to Focus On:</h3>
              <ul className="space-y-1">
                {skills
                  .filter(skill => skill.priority === 'high' && skill.currentLevel < skill.requiredLevel)
                  .map((skill, index) => (
                    <li key={index} className="text-sm text-gray-600">
                      • {skill.name} - {skill.requiredLevel - skill.currentLevel}% improvement needed
                    </li>
                  ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Quick Wins:</h3>
              <ul className="space-y-1">
                {skills
                  .filter(skill => skill.currentLevel >= skill.requiredLevel - 10 && skill.currentLevel < skill.requiredLevel)
                  .map((skill, index) => (
                    <li key={index} className="text-sm text-gray-600">
                      • {skill.name} - Only {skill.requiredLevel - skill.currentLevel}% away from goal
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

