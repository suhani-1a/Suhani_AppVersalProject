import { useDispatch, useSelector } from "react-redux";
import { assignTask } from "../assets/redux/slices/membersSlice";
import { useState } from "react";

export default function TaskForm() {
  const members = useSelector((s) => s.members.all);
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    userId: "",
    title: "",
    due: "",
  });

  const [error, setError] = useState("");

  const submit = () => {
    if (!form.userId || !form.title || !form.due) {
      setError("Please fill all fields");
      return;
    }
    
    const userId = parseInt(form.userId);
    if (isNaN(userId)) {
      setError("Invalid user selection");
      return;
    }

    setError("");
    dispatch(assignTask({ ...form, userId }));
    setForm({ userId: "", title: "", due: "" });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <span className="text-white text-lg">📝</span>
        </div>
        <h2 className="text-xl font-bold text-gray-800">Assign New Task</h2>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center space-x-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Team Member</label>
          <select
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={form.userId}
            onChange={(e) => setForm({ ...form, userId: Number(e.target.value) })}
          >
            <option value="">Select a team member</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Task Title</label>
          <input
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter task description"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
          <input
            type="date"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={form.due}
            onChange={(e) => setForm({ ...form, due: e.target.value })}
          />
        </div>

        <button 
          onClick={submit} 
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white p-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          🚀 Assign Task
        </button>
      </div>
    </div>
  );
}
