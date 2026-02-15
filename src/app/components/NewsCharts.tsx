import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from './ui/card';

export function NewsCharts() {
  const decisionData = [
    { name: 'Take Action', value: 8, fill: '#dc2626' },
    { name: 'Monitor', value: 15, fill: '#f59e0b' },
    { name: 'Ignore', value: 12, fill: '#10b981' },
  ];

  const impactData = [
    { demographic: 'Students', positiveImpact: 65, negativeImpact: 35 },
    { demographic: 'Salaried', positiveImpact: 72, negativeImpact: 28 },
    { demographic: 'Business', positiveImpact: 60, negativeImpact: 40 },
    { demographic: 'Rural', positiveImpact: 55, negativeImpact: 45 },
  ];

  const newsFrequencyData = [
    { day: 'Mon', articles: 12 },
    { day: 'Tue', articles: 14 },
    { day: 'Wed', articles: 11 },
    { day: 'Thu', articles: 16 },
    { day: 'Fri', articles: 18 },
    { day: 'Sat', articles: 13 },
    { day: 'Sun', articles: 10 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Decision Distribution */}
      <Card className="p-6 shadow-lg">
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <span className="text-2xl">📊</span>
          News Decision Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={decisionData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {decisionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* Impact by Demographics */}
      <Card className="p-6 shadow-lg">
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <span className="text-2xl">👥</span>
          Impact Assessment
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={impactData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="demographic" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="positiveImpact" stackId="a" fill="#10b981" />
            <Bar dataKey="negativeImpact" stackId="a" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* News Frequency */}
      <Card className="p-6 shadow-lg">
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <span className="text-2xl">📈</span>
          Weekly Articles
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={newsFrequencyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="articles"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Category Distribution */}
      <Card className="p-6 shadow-lg">
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <span className="text-2xl">🏷️</span>
          Categories
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={[
              { category: 'Policy', count: 18, fill: '#8b5cf6' },
              { category: 'Economy', count: 14, fill: '#ec4899' },
              { category: 'Education', count: 12, fill: '#06b6d4' },
              { category: 'Health', count: 10, fill: '#f97316' },
              { category: 'Other', count: 11, fill: '#6366f1' },
            ]}
            layout="vertical"
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="category" type="category" width={80} />
            <Tooltip />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
