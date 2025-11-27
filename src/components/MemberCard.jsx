export default function MemberCard({ member }) {
  if (!member) return null;
  
  const statusColors = {
    Working: 'bg-green-100 text-green-800 border-green-200',
    Break: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Meeting: 'bg-blue-100 text-blue-800 border-blue-200',
    Offline: 'bg-gray-100 text-gray-800 border-gray-200'
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">{member.name || 'Unknown'}</h2>
        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Status</span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[member.status] || statusColors.Offline}`}>
            {member.status || 'Unknown'}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Tasks</span>
          <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">
            {member.tasks?.length || 0}
          </span>
        </div>
      </div>
    </div>
  );
}
