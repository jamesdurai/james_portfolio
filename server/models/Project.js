import mongoose from 'mongoose';

const metricSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    index: {
      type: String,
      trim: true,
      default: '01',
    },
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    subtitle: {
      type: String,
      trim: true,
      default: '',
    },
    summary: {
      type: String,
      required: [true, 'Project summary is required'],
      trim: true,
    },
    techStack: {
      type: [String],
      required: [true, 'Tech stack is required'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one technology is required in techStack',
      },
    },
    category: {
      type: String,
      required: [true, 'Project category is required'],
      lowercase: true,
      trim: true,
      enum: ['fullstack', 'creative', 'systems'],
      index: true,
    },
    liveUrl: {
      type: String,
      required: [true, 'Live URL is required'],
      trim: true,
    },
    repoUrl: {
      type: String,
      required: [true, 'Repository URL is required'],
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
    year: {
      type: String,
      trim: true,
      default: '2026',
    },
    client: {
      type: String,
      trim: true,
      default: 'Independent Studio',
    },
    role: {
      type: String,
      trim: true,
      default: 'Lead Full-Stack & Creative Developer',
    },
    duration: {
      type: String,
      trim: true,
      default: '8 Weeks',
    },
    visualStyle: {
      type: String,
      enum: ['waveform', 'architecture', 'telemetry', 'monolith'],
      default: 'architecture',
    },
    metrics: {
      type: [metricSchema],
      default: [],
    },
    challenge: {
      type: String,
      trim: true,
      default: '',
    },
    solution: {
      type: String,
      trim: true,
      default: '',
    },
    deliverables: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ featured: -1, sortOrder: 1, createdAt: -1 });

const Project = mongoose.model('Project', projectSchema);
export default Project;
