import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ConfidenceChart({ confidence }) {
  const percentage = Math.round(confidence * 100);

  const getColor = () => {
    if (percentage >= 85) return { main: '#22c55e', bg: 'rgba(34, 197, 94, 0.1)' };
    if (percentage >= 70) return { main: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' };
    return { main: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' };
  };

  const color = getColor();

  const data = {
    labels: ['Confidence', 'Remaining'],
    datasets: [
      {
        data: [percentage, 100 - percentage],
        backgroundColor: [color.main, 'rgba(255,255,255,0.05)'],
        borderColor: [color.main, 'transparent'],
        borderWidth: 1,
        cutout: '78%',
        borderRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
  };

  return (
    <div className="relative w-40 h-40 mx-auto">
      <Doughnut data={data} options={options} />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-white">{percentage}%</span>
        <span className="text-xs text-gray-400">Confidence</span>
      </div>
    </div>
  );
}
