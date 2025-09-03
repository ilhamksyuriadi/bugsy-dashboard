'use client';

import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

interface TeamData {
  totalPRs: number;
  developerCount: number;
  repoCount: number;
  basicCount: number;
  intermediateCount: number;
  advancedCount: number;
}

interface TeamOverviewProps {
  data: TeamData;
}

export default function TeamOverview({ data }: TeamOverviewProps) {
  const totalPRs = data.totalPRs || 0;
  const basicCount = data.basicCount || 0;
  const intermediateCount = data.intermediateCount || 0;
  const advancedCount = data.advancedCount || 0;

  const skillData = {
    labels: ['Basic', 'Intermediate', 'Advanced'],
    datasets: [
      {
        data: [basicCount, intermediateCount, advancedCount],
        backgroundColor: ['#FF6384', '#36A2EB', '#4BC0C0'],
        borderWidth: 1,
        hoverOffset: 4,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: 'Team Skill Distribution',
        font: {
          size: 16
        }
      },
      tooltip: {
        callbacks: { // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label: function (context: any) {
            const label = context.label || '';
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-black text-xl font-semibold mb-4">Team Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-64">
          <Pie data={skillData} options={options} />
        </div>

        <div className="flex flex-col justify-center">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{totalPRs}</div>
                <div className="text-sm text-blue-800">Total PRs</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{data.developerCount || 0}</div>
                <div className="text-sm text-green-800">Developers</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                <span className="text-red-800 font-medium">Basic Issues:</span>
                <span className="text-xl font-bold text-red-600">{basicCount}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                <span className="text-blue-800 font-medium">Intermediate Issues:</span>
                <span className="text-xl font-bold text-blue-600">{intermediateCount}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                <span className="text-green-800 font-medium">Advanced Issues:</span>
                <span className="text-xl font-bold text-green-600">{advancedCount}</span>
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded">
              <div className="text-sm text-gray-600">
                <span className="font-semibold">{data.repoCount || 0}</span> repositories monitored
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}