import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Analytics({ habits }) {

  const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  const data = days.map((day, index) => {
    const count = habits.reduce((total, habit) => {

      if (!habit.checkIns) return total;

      const dayCount = habit.checkIns.filter(date => {
        const d = new Date(date);
        return d.getDay() === index;
      }).length;

      return total + dayCount;

    }, 0);

    return {
      day,
      completed: count
    };
  });

  return (
    <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 mb-8">

      <h2 className="text-lg font-semibold mb-4 text-emerald-500">
        Weekly Progress
      </h2>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="day" stroke="#aaa"/>
          <YAxis stroke="#aaa"/>
          <Tooltip />
          <Bar dataKey="completed" fill="#10b981" radius={[4,4,0,0]}/>
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default Analytics;