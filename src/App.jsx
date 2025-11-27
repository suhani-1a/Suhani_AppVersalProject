import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import EmployeeChart from "./components/EmployeeChart";
import Dashboard from "./pages/Dashboard";
import { DarkModeProvider, useDarkMode } from "./contexts/DarkModeContext";
import { useSelector } from "react-redux";

function AppContent() {
  const { darkMode } = useDarkMode();
  const role = useSelector((s) => s.role.currentRole);
  
  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
      <Header />
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="bg-white shadow-sm border-b p-3 flex justify-between items-center">
            <div className="relative w-80">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 pl-10 pr-4 text-gray-700 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="text-2xl">👥</span>
              <span className="text-2xl">🔔</span>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-2">
                  <div>
                    <div className="text-gray-800 font-medium">Dylan Hunter</div>
                    <div className="text-gray-500 text-sm">Admin Profile</div>
                  </div>
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm">👨</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="p-3 flex gap-4">
              <div className="flex-1">
                <EmployeeChart />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Employees Availability</h2>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="p-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md bg-green-500 hover:bg-green-600 text-white shadow-lg">
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <span className="text-2xl">✅</span>
                          <span className="text-sm font-medium">Attendance</span>
                          <span className="text-lg font-bold">400</span>
                        </div>
                      </button>
                      <button className="p-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md bg-white hover:bg-gray-50 text-gray-700 border border-gray-200">
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <span className="text-2xl">⏰</span>
                          <span className="text-sm font-medium">Late Coming</span>
                          <span className="text-lg font-bold">17</span>
                        </div>
                      </button>
                      <button className="p-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md bg-white hover:bg-gray-50 text-gray-700 border border-gray-200">
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <span className="text-2xl">❌</span>
                          <span className="text-sm font-medium">Absent</span>
                          <span className="text-lg font-bold">6</span>
                        </div>
                      </button>
                      <button className="p-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md bg-white hover:bg-gray-50 text-gray-700 border border-gray-200">
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <span className="text-2xl">📝</span>
                          <span className="text-sm font-medium">Leave Apply</span>
                          <span className="text-lg font-bold">12</span>
                        </div>
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-semibold text-gray-800">Total Employees</h2>
                      <span className="text-2xl font-bold text-blue-600">423</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="relative w-32 h-32 mb-4">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="#87CEEB"
                            strokeWidth="20"
                            strokeDasharray="125.6 125.6"
                            strokeDashoffset="0"
                            transform="rotate(-90 50 50)"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="#FFC0CB"
                            strokeWidth="20"
                            strokeDasharray="125.6 125.6"
                            strokeDashoffset="-125.6"
                            transform="rotate(-90 50 50)"
                          />
                        </svg>
                      </div>
                      <div className="flex space-x-6">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full bg-sky-400"></div>
                          <span className="text-sm font-medium text-gray-600">Men</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 rounded-full bg-pink-400"></div>
                          <span className="text-sm font-medium text-gray-600">Women</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-52 flex flex-col gap-3">
                <div className="bg-blue-950 rounded-lg shadow-sm border h-32 p-4 flex items-center justify-between text-white">
                  <div>
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-2">
                      <span className="text-white text-sm">📄</span>
                    </div>
                    <div className="text-2xl font-bold">1546</div>
                    <div className="text-sm opacity-80">Applications</div>
                  </div>
                  <div className="w-16 h-16">
                    <svg viewBox="0 0 64 64" className="w-full h-full">
                      <rect x="20" y="40" width="24" height="12" rx="2" fill="white" opacity="0.3" />
                      <circle cx="25" cy="20" r="5" fill="#FFD700" opacity="0.8" />
                      <circle cx="39" cy="20" r="5" fill="#FF6B6B" opacity="0.8" />
                      <rect x="22" y="25" width="6" height="10" fill="#FFD700" opacity="0.6" />
                      <rect x="36" y="25" width="6" height="10" fill="#FF6B6B" opacity="0.6" />
                      <rect x="28" y="30" width="8" height="6" rx="1" fill="white" opacity="0.5" />
                      <rect x="30" y="32" width="4" height="2" fill="white" opacity="0.7" />
                    </svg>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600">👤</span>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-800">246</div>
                        <div className="text-sm text-gray-600">Interviews</div>
                      </div>
                    </div>
                    <div className="w-8 h-6">
                      <svg viewBox="0 0 32 24" className="w-full h-full">
                        <rect x="2" y="16" width="4" height="6" fill="#3B82F6" />
                        <rect x="8" y="12" width="4" height="10" fill="#3B82F6" />
                        <rect x="14" y="8" width="4" height="14" fill="#3B82F6" />
                        <rect x="20" y="14" width="4" height="8" fill="#3B82F6" />
                        <rect x="26" y="10" width="4" height="12" fill="#3B82F6" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600">✓</span>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-800">101</div>
                        <div className="text-sm text-gray-600">Hired</div>
                      </div>
                    </div>
                    <div className="w-8 h-6">
                      <svg viewBox="0 0 32 24" className="w-full h-full">
                        <path d="M2,20 L8,16 L14,12 L20,8 L26,14 L30,10" stroke="#10B981" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="2" cy="20" r="1.5" fill="#10B981" />
                        <circle cx="8" cy="16" r="1.5" fill="#10B981" />
                        <circle cx="14" cy="12" r="1.5" fill="#10B981" />
                        <circle cx="20" cy="8" r="1.5" fill="#10B981" />
                        <circle cx="26" cy="14" r="1.5" fill="#10B981" />
                        <circle cx="30" cy="10" r="1.5" fill="#10B981" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border p-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Interviews</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-blue-500">👨</span>
                        <span className="text-gray-700">John Smith</span>
                      </div>
                      <span className="text-sm text-gray-500">10:00 AM</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-pink-500">👩</span>
                        <span className="text-gray-700">Sarah Johnson</span>
                      </div>
                      <span className="text-sm text-gray-500">2:30 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-blue-500">👨</span>
                        <span className="text-gray-700">Mike Davis</span>
                      </div>
                      <span className="text-sm text-gray-500">4:15 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-pink-500">👩</span>
                        <span className="text-gray-700">Emily Wilson</span>
                      </div>
                      <span className="text-sm text-gray-500">5:45 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {role === "lead" && (
              <main className="px-3 pb-3">
                <Dashboard />
              </main>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <DarkModeProvider>
      <AppContent />
    </DarkModeProvider>
  );
}
