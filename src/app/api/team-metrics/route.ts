import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import SkillAnalysis from '@/models/SkillAnalysis';

export async function GET() {
  try {
    await connectDB();

    const teamMetrics = await SkillAnalysis.aggregate([
      {
        $group: {
          _id: null,
          totalPRs: { $sum: 1 },
          uniqueDevelopers: { $addToSet: '$author' },
          uniqueRepos: { $addToSet: '$repo' },
          skillDistribution: { $push: '$analysis.overall_category' }
        }
      },
      {
        $project: {
          totalPRs: 1,
          developerCount: { $size: '$uniqueDevelopers' },
          repoCount: { $size: '$uniqueRepos' },
          basicCount: {
            $size: {
              $filter: {
                input: '$skillDistribution',
                as: 'level',
                cond: { $eq: ['$$level', 'Basic'] }
              }
            }
          },
          intermediateCount: {
            $size: {
              $filter: {
                input: '$skillDistribution',
                as: 'level',
                cond: { $eq: ['$$level', 'Intermediate'] }
              }
            }
          },
          advancedCount: {
            $size: {
              $filter: {
                input: '$skillDistribution',
                as: 'level',
                cond: { $eq: ['$$level', 'Advanced'] }
              }
            }
          }
        }
      }
    ]);

    return NextResponse.json(teamMetrics[0] || {});
  } catch (error) {
    console.error('Error fetching team metrics:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}