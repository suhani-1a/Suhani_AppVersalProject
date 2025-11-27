import { useDispatch } from "react-redux";
import { updateTaskProgress } from "../assets/redux/slices/membersSlice";

const clampProgress = (value, min = 0, max = 100) => Math.max(min, Math.min(max, value));

export default function TaskList({ tasks = [], userId }) {
  const dispatch = useDispatch();

  const handleProgressChange = (task, increment) => {
    const newValue = clampProgress(task.progress + increment);
    dispatch(updateTaskProgress({ userId, taskId: task.id, value: newValue }));
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-2">🎉</div>
        <p className="text-gray-500">No tasks assigned yet!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((t) => (
        <div key={t.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-gray-800 flex-1">{t.title}</h3>
            {t.progress === 100 && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                <span>✓</span>
                <span>Completed</span>
              </span>
            )}
          </div>
          
          <p className="text-sm text-gray-600 mb-3 flex items-center space-x-1">
            <span>📅</span>
            <span>Due: {new Date(t.due).toLocaleDateString()}</span>
          </p>

          <div className="mb-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm font-medium text-gray-700">{t.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  t.progress === 100 ? 'bg-green-500' : 'bg-blue-500'
                }`}
                style={{ width: `${t.progress}%` }}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-1"
              onClick={() => handleProgressChange(t, -10)}
            >
              <span>−</span>
              <span>10%</span>
            </button>
            <button
              className="flex-1 bg-green-100 hover:bg-green-200 text-green-700 px-3 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-1"
              onClick={() => handleProgressChange(t, +10)}
            >
              <span>+</span>
              <span>10%</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
