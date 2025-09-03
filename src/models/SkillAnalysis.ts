import mongoose from 'mongoose';

export interface IImprovement {
  issue: string;
  level: 'Basic' | 'Intermediate' | 'Advanced';
  suggestion: string;
}

export interface ISkillAnalysis extends mongoose.Document {
  pr_id: number;
  repo: string;
  author: string;
  timestamp: Date;
  changes: {
    diff_url: string;
    file_count: number;
    additions: number;
    deletions: number;
    total_changes: number;
  };
  analysis: {
    improvements: IImprovement[];
    overall_category: string;
  };
}

const improvementSchema = new mongoose.Schema<IImprovement>({
  issue: { type: String, required: true },
  level: { type: String, enum: ['Basic', 'Intermediate', 'Advanced'], required: true },
  suggestion: { type: String, required: true }
});

const skillAnalysisSchema = new mongoose.Schema<ISkillAnalysis>({
  pr_id: { type: Number, required: true },
  repo: { type: String, required: true },
  author: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  changes: {
    diff_url: { type: String, required: true },
    file_count: { type: Number, required: true },
    additions: { type: Number, required: true },
    deletions: { type: Number, required: true },
    total_changes: { type: Number, required: true }
  },
  analysis: {
    improvements: [improvementSchema],
    overall_category: { type: String, required: true }
  }
});

export default mongoose.models.SkillAnalysis || mongoose.model<ISkillAnalysis>('SkillAnalysis', skillAnalysisSchema);