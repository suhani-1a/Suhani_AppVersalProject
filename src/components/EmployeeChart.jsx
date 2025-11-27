export default function EmployeeChart() {
  const data = [
    { month: 'Jan', employees: 25 },
    { month: 'Feb', employees: 18 },
    { month: 'Mar', employees: 32 },
    { month: 'Apr', employees: 15 },
    { month: 'May', employees: 28 },
    { month: 'Jun', employees: 22 }
  ];

  const maxEmployees = Math.max(...data.map(d => d.employees));

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Employee Info</h3>
      <div className="relative h-48">
        <svg className="w-full h-full" viewBox="0 0 600 160">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          
          {/* Y-axis label */}
          <text
            x="-50"
            y="15"
            fontSize="12"
            fill="#6B7280"
            textAnchor="middle"
            fontWeight="500"
            transform="rotate(-90 -50 15)"
          >
            Y-Axis
          </text>
          

          
          {/* Y-axis line */}
          <line
            x1="10"
            y1="5"
            x2="10"
            y2="85"
            stroke="#E5E7EB"
            strokeWidth="2"
          />
          
          {/* X-axis line */}
          <line
            x1="10"
            y1="85"
            x2="590"
            y2="85"
            stroke="#E5E7EB"
            strokeWidth="2"
          />
          
          {/* Curved line path */}
          <path
            d={(() => {
              const points = data.map((d, i) => ({ x: 30 + i * 90, y: 85 - (d.employees / maxEmployees) * 75 }));
              let path = `M ${points[0].x},${points[0].y}`;
              for (let i = 1; i < points.length; i++) {
                const cp1x = points[i-1].x + (points[i].x - points[i-1].x) / 3;
                const cp1y = points[i-1].y;
                const cp2x = points[i].x - (points[i].x - points[i-1].x) / 3;
                const cp2y = points[i].y;
                path += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${points[i].x},${points[i].y}`;
              }
              return path;
            })()} 
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          
          {/* Data points */}
          {data.map((d, i) => (
            <g key={i}>
              <circle
                cx={30 + i * 90}
                cy={85 - (d.employees / maxEmployees) * 75}
                r="4"
                fill="#EF4444"
              />
              <text
                x={30 + i * 90}
                y={110}
                fontSize="12"
                fill="#6B7280"
                textAnchor="middle"
              >
                {d.month}
              </text>

            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}