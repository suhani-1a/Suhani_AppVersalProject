import { useSelector } from "react-redux";
import MemberCard from "../components/MemberCard";
import TaskForm from "../components/TaskForm";
import StatusSelector from "../components/StatusSelector";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const role = useSelector((s) => s.role.currentRole);
  const members = useSelector((s) => s.members.all);
  const currentUser = useSelector((s) => s.role.currentUser);

  const user = members.find((m) => m.name === currentUser);

  return (
    <div className="max-w-7xl mx-auto p-3">
      {role === "lead" ? (
        <>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Team Lead Dashboard</h1>
            <p className="text-gray-600">Manage your team and assign tasks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {members.map((m) => (
              <MemberCard key={m.id} member={m} />
            ))}
          </div>

          <TaskForm />
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Employees Availability</h2>
              <StatusSelector />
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
        </>
      )}
    </div>
  );
}
