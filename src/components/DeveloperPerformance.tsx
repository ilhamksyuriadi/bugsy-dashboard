'use client';

import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

interface DeveloperData {
  author: string;
  totalPRs: number;
  averageFiles: number;
  averageChanges: number;
  basicCount: number;
  intermediateCount: number;
  advancedCount: number;
}

interface DeveloperPerformanceProps {
  data: DeveloperData;
}

export default function DeveloperPerformance({ data }: DeveloperPerformanceProps) {
  const skillData = {
    labels: ['Basic', 'Intermediate', 'Advanced'],
    datasets: [
      {
        data: [
          data.basicCount || 0,
          data.intermediateCount || 0, 
          data.advancedCount || 0
        ],
        backgroundColor: ['#FF6384', '#36A2EB', '#4BC0C0'],
        borderWidth: 1,
        hoverOffset: 4,
      }
    ]
  };

  const productivityData = {
    labels: ['Files per PR', 'Changes per PR'],
    datasets: [
      {
        data: [data.averageFiles || 0, data.averageChanges || 0],
        backgroundColor: ['#FF9F40', '#FFCD56'],
        borderWidth: 1,
        borderRadius: 4,
        hoverBackgroundColor: ['#FF8C29', '#FFC34D'],
      }
    ]
  };

  const skillOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: 'Skill Distribution',
        font: {
          size: 16
        }
      },
      tooltip: {
        callbacks: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label: function(context: any) {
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

  const productivityOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Productivity Metrics',
        font: {
          size: 16
        }
      },
      tooltip: {
        callbacks: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label: function(context: any) {
            return `${context.dataset.label || ''}: ${context.raw.toFixed(1)}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Average per PR'
        }
      }
    }
  };

  const getSkillLevel = () => {
    const total = data.basicCount + data.intermediateCount + data.advancedCount;
    if (total === 0) return 'No data';
    
    const advancedRatio = data.advancedCount / total;
    const intermediateRatio = data.intermediateCount / total;

    if (advancedRatio > 0.4) return 'Advanced';
    if (intermediateRatio > 0.4) return 'Intermediate';
    return 'Developing';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-black text-xl font-semibold">{data.author}`s Performance</h2>
          <p className="text-gray-600">Total PRs: {data.totalPRs}</p>
        </div>
        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
          Level: {getSkillLevel()}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="h-64">
          <Doughnut data={skillData} options={skillOptions} />
        </div>

        <div className="h-64">
          <Bar data={productivityData} options={productivityOptions} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-red-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-red-600">{data.basicCount}</div>
          <div className="text-sm text-red-800">Basic Issues</div>
        </div>
        
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">{data.intermediateCount}</div>
          <div className="text-sm text-blue-800">Intermediate Issues</div>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">{data.advancedCount}</div>
          <div className="text-sm text-green-800">Advanced Issues</div>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-purple-600">{Math.round(data.averageFiles)}</div>
          <div className="text-sm text-purple-800">Avg Files/PR</div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-black font-semibold mb-2">Performance Summary</h3>
        <p className="text-sm text-gray-600">
          {data.author} has submitted {data.totalPRs} PRs with an average of {Math.round(data.averageFiles)} files 
          and {Math.round(data.averageChanges)} changes per PR. Skill distribution shows a focus on {
            getSkillLevel().toLowerCase()
          } level work.
        </p>
      </div>
    </div>
  );
}