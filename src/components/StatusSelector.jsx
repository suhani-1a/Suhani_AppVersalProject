import { useDispatch, useSelector } from "react-redux";
import { updateStatus } from "../assets/redux/slices/membersSlice";

export default function StatusSelector() {
  const dispatch = useDispatch();
  const currentUserName = useSelector((s) => s.role.currentUser);
  const members = useSelector((s) => s.members.all);
  const currentUser = members.find((m) => m.name === currentUserName);

  if (!currentUser) return <div>User not found</div>;

  const statuses = ["Attendance", "Late Coming", "Absent", "Leave Apply"];

  const statusConfig = {
    "Attendance": { color: 'bg-green-500 hover:bg-green-600', icon: '✅', count: 400 },
    "Late Coming": { color: 'bg-yellow-500 hover:bg-yellow-600', icon: '⏰', count: 17 },
    "Absent": { color: 'bg-red-500 hover:bg-red-600', icon: '❌', count: 6 },
    "Leave Apply": { color: 'bg-blue-500 hover:bg-blue-600', icon: '📝', count: 12 }
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      {statuses.map((s) => (
        <button
          key={s}
          onClick={() =>
            dispatch(updateStatus({ userId: currentUser.id, status: s }))
          }
          className={`p-4 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md ${
            currentUser.status === s 
              ? `${statusConfig[s].color} text-white shadow-lg` 
              : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200"
          }`}
        >
          <div className="flex flex-col items-center justify-center space-y-2">
            <span className="text-2xl">{statusConfig[s].icon}</span>
            <span className="text-sm font-medium">{s}</span>
            <span className="text-lg font-bold">{statusConfig[s].count}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
