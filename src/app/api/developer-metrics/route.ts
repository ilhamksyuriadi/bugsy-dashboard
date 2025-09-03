import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import SkillAnalysis from '@/models/SkillAnalysis';

export async function GET() {
  try {
    await connectDB();

    const developerMetrics = await SkillAnalysis.aggregate([
      {
        $group: {
          _id: '$author',
          totalPRs: { $sum: 1 },
          averageFiles: { $avg: '$changes.file_count' },
          averageChanges: { $avg: '$changes.total_changes' },
          skillDistribution: { $push: '$analysis.overall_category' }
        }
      },
      {
        $project: {
          author: '$_id',
          totalPRs: 1,
          averageFiles: { $round: ['$averageFiles', 1] },
          averageChanges: { $round: ['$averageChanges', 1] },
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
      },
      { $sort: { author: 1 } }
    ]);

    return NextResponse.json(developerMetrics);
  } catch (error) {
    console.error('Error fetching developer metrics:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}