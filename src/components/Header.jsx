import { useDispatch, useSelector } from "react-redux";
import { switchRole } from "../assets/redux/slices/roleSlices";

export default function Header() {
  const dispatch = useDispatch();
  const role = useSelector((s) => s.role.currentRole);
  
  const validRole = role === "lead" || role === "member" ? role : "member";

  return (
    <header className="bg-gradient-to-r from-gray-900 to-gray-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">TP</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Team Pulse Dashboard
          </h1>
        </div>
        
        <button
          onClick={() =>
            dispatch(switchRole(validRole === "lead" ? "member" : "lead"))
          }
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          Switch to {validRole === "lead" ? "Member" : "Lead"}
        </button>
      </div>
    </header>
  );
}
