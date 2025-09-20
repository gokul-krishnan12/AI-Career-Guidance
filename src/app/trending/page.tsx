'use client';

import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Users, MapPin, Clock } from 'lucide-react';

interface Career {
  title: string;
  growth: number;
  salary: {
    min: number;
    max: number;
    avg: number;
  };
  demand: 'high' | 'medium' | 'low';
  skills: string[];
  locations: string[];
}

interface Skill {
  name: string;
  demand: number;
  growth: number;
  category: string;
}

export default function TrendingCareers() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Dummy data for trending careers
  const careers: Career[] = [
    {
      title: 'AI/ML Engineer',
      growth: 35,
      salary: { min: 80000, max: 180000, avg: 130000 },
      demand: 'high',
      skills: ['Python', 'TensorFlow', 'Machine Learning', 'Data Science'],
      locations: ['San Francisco', 'Seattle', 'New York', 'Austin']
    },
    {
      title: 'Full Stack Developer',
      growth: 25,
      salary: { min: 70000, max: 150000, avg: 110000 },
      demand: 'high',
      skills: ['JavaScript', 'React', 'Node.js', 'Database'],
      locations: ['Remote', 'New York', 'San Francisco', 'Chicago']
    },
    {
      title: 'DevOps Engineer',
      growth: 30,
      salary: { min: 90000, max: 160000, avg: 125000 },
      demand: 'high',
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      locations: ['Seattle', 'San Francisco', 'Austin', 'Remote']
    },
    {
      title: 'Data Scientist',
      growth: 28,
      salary: { min: 85000, max: 170000, avg: 127000 },
      demand: 'high',
      skills: ['Python', 'R', 'SQL', 'Statistics'],
      locations: ['New York', 'San Francisco', 'Boston', 'Seattle']
    },
    {
      title: 'Cybersecurity Analyst',
      growth: 32,
      salary: { min: 75000, max: 140000, avg: 107000 },
      demand: 'high',
      skills: ['Security', 'Network', 'Incident Response', 'Compliance'],
      locations: ['Washington DC', 'New York', 'San Francisco', 'Remote']
    },
    {
      title: 'Cloud Architect',
      growth: 22,
      salary: { min: 100000, max: 200000, avg: 150000 },
      demand: 'medium',
      skills: ['AWS', 'Azure', 'Architecture', 'Security'],
      locations: ['Seattle', 'San Francisco', 'Austin', 'Remote']
    }
  ];

  const skills: Skill[] = [
    { name: 'Python', demand: 95, growth: 15, category: 'Programming' },
    { name: 'JavaScript', demand: 90, growth: 12, category: 'Programming' },
    { name: 'AWS', demand: 88, growth: 20, category: 'Cloud' },
    { name: 'React', demand: 85, growth: 18, category: 'Frontend' },
    { name: 'Machine Learning', demand: 82, growth: 25, category: 'AI/ML' },
    { name: 'Docker', demand: 80, growth: 22, category: 'DevOps' },
    { name: 'Kubernetes', demand: 75, growth: 28, category: 'DevOps' },
    { name: 'TypeScript', demand: 78, growth: 16, category: 'Programming' },
    { name: 'GraphQL', demand: 70, growth: 14, category: 'Backend' },
    { name: 'Terraform', demand: 65, growth: 30, category: 'DevOps' }
  ];

  const salaryData = careers.map(career => ({
    name: career.title.split(' ')[0],
    avg: career.salary.avg / 1000,
    min: career.salary.min / 1000,
    max: career.salary.max / 1000
  }));

  const growthData = careers.map(career => ({
    name: career.title.split(' ')[0],
    growth: career.growth
  }));

  const skillData = skills.slice(0, 8).map(skill => ({
    name: skill.name,
    demand: skill.demand,
    growth: skill.growth
  }));

  const demandData = [
    { name: 'High Demand', value: careers.filter(c => c.demand === 'high').length, color: '#ef4444' },
    { name: 'Medium Demand', value: careers.filter(c => c.demand === 'medium').length, color: '#f59e0b' },
    { name: 'Low Demand', value: careers.filter(c => c.demand === 'low').length, color: '#10b981' }
  ];

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatSalary = (amount: number) => {
    return `$${(amount / 1000).toFixed(0)}k`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trending Careers & Skills</h1>
          <p className="text-gray-600">
            Stay ahead of the curve with real-time insights into the hottest jobs and skills in the market.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Timeframe</label>
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="3months">Last 3 months</option>
                <option value="6months">Last 6 months</option>
                <option value="1year">Last year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="tech">Technology</option>
                <option value="data">Data & Analytics</option>
                <option value="security">Cybersecurity</option>
                <option value="cloud">Cloud & DevOps</option>
              </select>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg. Growth Rate</p>
                <p className="text-2xl font-bold text-gray-900">28.7%</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg. Salary</p>
                <p className="text-2xl font-bold text-gray-900">$125k</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">High Demand Jobs</p>
                <p className="text-2xl font-bold text-gray-900">{careers.filter(c => c.demand === 'high').length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Last Updated</p>
                <p className="text-2xl font-bold text-gray-900">2h ago</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Salary Comparison */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Average Salaries by Role</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}k`, '']} />
                <Bar dataKey="avg" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Growth Trends */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Growth Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, 'Growth']} />
                <Line type="monotone" dataKey="growth" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Skills Demand */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Top Skills in Demand</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={skillData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip formatter={(value) => [`${value}%`, 'Demand']} />
                <Bar dataKey="demand" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Demand Distribution */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Demand Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={demandData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {demandData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trending Careers List */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Hot Jobs Right Now</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {careers.map((career, index) => (
              <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{career.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDemandColor(career.demand)}`}>
                        {career.demand} demand
                      </span>
                      <div className="flex items-center text-green-600">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        <span className="text-sm font-medium">+{career.growth}%</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-gray-600">Salary Range</p>
                        <p className="font-medium text-gray-900">
                          {formatSalary(career.salary.min)} - {formatSalary(career.salary.max)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Top Locations</p>
                        <p className="font-medium text-gray-900">{career.locations.slice(0, 2).join(', ')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Key Skills</p>
                        <p className="font-medium text-gray-900">{career.skills.slice(0, 2).join(', ')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Insights */}
        <div className="mt-8 bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Skills on the Rise</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.slice(0, 6).map((skill, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{skill.name}</h3>
                    <span className="text-sm text-gray-500">{skill.category}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Demand</span>
                      <span className="font-medium">{skill.demand}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${skill.demand}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Growth</span>
                      <span className="font-medium text-green-600">+{skill.growth}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

