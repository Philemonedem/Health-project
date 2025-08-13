import React, { useState } from 'react';
import { Calendar, MessageCircle, Users, Clock, FileText, TrendingUp, Bot } from 'lucide-react';
import { Appointment } from '../../types';
import { AIHealthBot } from '../chat/AIHealthBot';

const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    doctorId: '2',
    patientName: 'John Doe',
    doctorName: 'Dr. Sarah Smith',
    date: '2024-01-20',
    time: '10:00',
    type: 'consultation',
    status: 'scheduled'
  },
  {
    id: '2',
    patientId: '2',
    doctorId: '2',
    patientName: 'Jane Smith',
    doctorName: 'Dr. Sarah Smith',
    date: '2024-01-20',
    time: '11:00',
    type: 'follow-up',
    status: 'scheduled'
  },
  {
    id: '3',
    patientId: '3',
    doctorId: '2',
    patientName: 'Bob Johnson',
    doctorName: 'Dr. Sarah Smith',
    date: '2024-01-19',
    time: '14:30',
    type: 'consultation',
    status: 'completed'
  }
];

export const DoctorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'patients' | 'messages'>('overview');
  const [showAIBot, setShowAIBot] = useState(false);

  const todayAppointments = mockAppointments.filter(apt => 
    apt.date === '2024-01-20' && apt.status === 'scheduled'
  );
  
  const completedToday = mockAppointments.filter(apt => 
    apt.date === new Date().toISOString().split('T')[0] && apt.status === 'completed'
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-100">
                <MessageCircle className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setShowAIBot(!showAIBot)}
                className={`p-2 rounded-full transition-colors ${
                  showAIBot 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                title="AI Health Assistant"
              >
                <Bot className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Available</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { key: 'overview', label: 'Overview', icon: TrendingUp },
              { key: 'appointments', label: 'Appointments', icon: Calendar },
              { key: 'patients', label: 'Patients', icon: Users },
              { key: 'messages', label: 'Messages', icon: MessageCircle }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex items-center px-1 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-5 h-5 mr-2" />
                {label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Today's Appointments</p>
                    <p className="text-2xl font-bold text-gray-900">{todayAppointments.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Patients</p>
                    <p className="text-2xl font-bold text-gray-900">147</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Completed Today</p>
                    <p className="text-2xl font-bold text-gray-900">{completedToday}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <MessageCircle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">New Messages</p>
                    <p className="text-2xl font-bold text-gray-900">8</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Schedule</h2>
              {todayAppointments.length > 0 ? (
                <div className="space-y-4">
                  {todayAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                          <span className="text-sm font-medium text-blue-600">
                            {appointment.patientName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{appointment.patientName}</h3>
                          <p className="text-sm text-gray-600">{appointment.time}</p>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                            {appointment.type}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          Start Consultation
                        </button>
                        <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          View Profile
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No appointments scheduled for today</p>
              )}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-600">Completed consultation with Bob Johnson</span>
                  <span className="text-gray-400 ml-auto">2 hours ago</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-600">New appointment request from Alice Cooper</span>
                  <span className="text-gray-400 ml-auto">4 hours ago</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                  <span className="text-gray-600">Updated treatment plan for John Doe</span>
                  <span className="text-gray-400 ml-auto">1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Appointments</h2>
              <div className="flex space-x-2">
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Today</option>
                  <option>This Week</option>
                  <option>This Month</option>
                </select>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {mockAppointments.filter(apt => apt.status === 'scheduled').map((appointment) => (
                  <div key={appointment.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                          <span className="text-sm font-medium text-blue-600">
                            {appointment.patientName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{appointment.patientName}</h4>
                          <p className="text-sm text-gray-600">{appointment.date} at {appointment.time}</p>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
                            {appointment.type}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          Start
                        </button>
                        <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          Reschedule
                        </button>
                        <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">My Patients</h2>
              <div className="flex space-x-2">
                <input
                  type="search"
                  placeholder="Search patients..."
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Patient List</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Cooper'].map((name, index) => (
                  <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                          <span className="text-sm font-medium text-gray-600">
                            {name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{name}</h4>
                          <p className="text-sm text-gray-600">Last visit: {index % 2 === 0 ? '2 weeks ago' : '1 month ago'}</p>
                          <p className="text-sm text-gray-500">Age: {25 + index * 5}, {index % 2 === 0 ? 'Male' : 'Female'}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          View Records
                        </button>
                        <button className="px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          Message
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Messages</h2>
            <div className="text-center py-8">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No new messages</p>
              <p className="text-sm text-gray-500 mt-2">Patient messages will appear here</p>
            </div>
          </div>
        )}
      </div>

      {/* AI Health Bot */}
      <AIHealthBot
        onSendMessage={() => {}}
        isVisible={showAIBot}
        onToggle={() => setShowAIBot(!showAIBot)}
      />
    </div>
  );
};