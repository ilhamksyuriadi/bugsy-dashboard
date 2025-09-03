'use client';

import { useState, useEffect } from 'react';
import DeveloperPerformance from './DeveloperPerformance';
import TeamOverview from './TeamOverview';

interface DeveloperData {
  author: string;
  totalPRs: number;
  averageFiles: number;
  averageChanges: number;
  basicCount: number;
  intermediateCount: number;
  advancedCount: number;
}

interface TeamData {
  totalPRs: number;
  developerCount: number;
  repoCount: number;
  basicCount: number;
  intermediateCount: number;
  advancedCount: number;
}

export default function Dashboard() {
  const [developerData, setDeveloperData] = useState<DeveloperData[]>([]);
  const [teamData, setTeamData] = useState<TeamData>({} as TeamData);
  const [selectedDeveloper, setSelectedDeveloper] = useState<DeveloperData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [devResponse, teamResponse] = await Promise.all([
        fetch('/api/developer-metrics'),
        fetch('/api/team-metrics')
      ]);

      if (!devResponse.ok || !teamResponse.ok) {
        throw new Error('Failed to fetch data');
      }

      const devData = await devResponse.json();
      const teamData = await teamResponse.json();

      setDeveloperData(devData);
      setTeamData(teamData);

      if (devData.length > 0) {
        setSelectedDeveloper(devData[0]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching data:', err);
    }

    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Data</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchData}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Engineering Skill Dashboard</h1>
        <p className="text-gray-600">Real-time insights from PR code reviews</p>
      </div>

      <TeamOverview data={teamData} />

      {developerData.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow my-6">
          <h2 className="text-black text-lg font-semibold mb-4">Select Developer</h2>
          <div className="flex flex-wrap gap-2">
            {developerData.map((dev) => (
              <button
                key={dev.author}
                onClick={() => setSelectedDeveloper(dev)}
                className={`px-4 py-2 rounded transition-colors ${selectedDeveloper?.author === dev.author
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
              >
                {dev.author} ({dev.totalPRs} PRs)
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedDeveloper && (
        <DeveloperPerformance data={selectedDeveloper} />
      )}

      {developerData.length === 0 && (
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Data Yet</h2>
          <p className="text-gray-600">
            No PR review data available. Once PRs are reviewed, they will appear here.
          </p>
        </div>
      )}
    </div>
  );
}