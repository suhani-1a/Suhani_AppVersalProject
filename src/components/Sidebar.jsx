import { useState } from "react";
import { useDarkMode } from "../contexts/DarkModeContext";

export default function Sidebar() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [rtlMode, setRtlMode] = useState(false);

  const menuSections = [
    {
      title: "Dashboard",
      items: [{ name: "Dashboard", icon: "📊", active: true }]
    },
    {
      title: "Project", 
      items: [{ name: "Projects", icon: "📁", active: false }]
    },
    {
      title: "Tickets",
      items: [{ name: "Tickets", icon: "🎫", active: false }]
    },
    {
      title: "Our Clients",
      items: [{ name: "Clients", icon: "👥", active: false }]
    },
    {
      title: "Employee",
      items: [{ name: "Employees", icon: "👤", active: false }]
    },
    {
      title: "Accounts",
      items: [{ name: "Accounts", icon: "💰", active: false }]
    },
    {
      title: "Payroll",
      items: [{ name: "Payroll", icon: "💳", active: false }]
    },
    {
      title: "App",
      items: [{ name: "Applications", icon: "📱", active: false }]
    },
    {
      title: "Other Pages",
      items: [{ name: "Other", icon: "📄", active: false }]
    },
    {
      title: "UI Component",
      items: [{ name: "Components", icon: "🧩", active: false }]
    }
  ];

  return (
    <div className={`w-56 shadow-lg h-screen overflow-y-auto ${darkMode ? 'dark bg-gray-900' : 'bg-blue-950'} ${rtlMode ? 'rtl' : ''}`}>
      <div className="p-4">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-3 mb-4">
          <h2 className="text-white font-bold text-lg">My Tasks</h2>
        </div>
        
        <nav className="space-y-1">
          {menuSections.map((section) => (
            section.items.map((item) => (
              <button
                key={item.name}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 mb-1 ${
                  item.active
                    ? "bg-blue-50 text-blue-700 border-l-4 border-blue-500"
                    : `${darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-blue-100 hover:bg-blue-800'} hover:text-white`
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium text-sm">{item.name}</span>
              </button>
            ))
          ))}
        </nav>

        <div className="mt-6 pt-4 border-t border-blue-700">
          <h3 className={`text-xs font-semibold uppercase tracking-wide mb-3 ${darkMode ? 'text-gray-400' : 'text-blue-200'}`}>
            Mode Settings
          </h3>
          <div className="space-y-2">
            <button
              onClick={toggleDarkMode}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 ${
                darkMode ? 'bg-gray-800 text-gray-300' : 'bg-blue-800 text-blue-100 hover:bg-blue-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span>{darkMode ? '🌙' : '☀️'}</span>
                <span className="text-sm font-medium">Dark Mode</span>
              </div>
              <div className={`w-8 h-4 rounded-full transition-colors ${darkMode ? 'bg-blue-500' : 'bg-gray-300'}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
              </div>
            </button>
            
            <button
              onClick={() => setRtlMode(!rtlMode)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 ${
                darkMode ? 'bg-gray-800 text-gray-300' : 'bg-blue-800 text-blue-100 hover:bg-blue-700'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span>🔄</span>
                <span className="text-sm font-medium">RTL Mode</span>
              </div>
              <div className={`w-8 h-4 rounded-full transition-colors ${rtlMode ? 'bg-blue-500' : 'bg-gray-300'}`}>
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${rtlMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}