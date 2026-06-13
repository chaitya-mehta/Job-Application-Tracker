import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Role/Position is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location type is required'],
      enum: {
        values: ['remote', 'onsite', 'hybrid'],
        message: '{VALUE} is not a valid location type',
      },
      default: 'remote',
    },
    status: {
      type: String,
      required: [true, 'Application status is required'],
      enum: {
        values: ['Applied', 'Screening', 'Interview', 'Offer', 'Closed'],
        message: '{VALUE} is not a valid hiring status',
      },
      default: 'Applied',
    },
    appliedDate: {
      type: Date,
      required: [true, 'Applied date is required'],
      validate: {
        validator: function (value) {
          return value <= new Date(Date.now() + 60000);
        },
        message: 'Applied date cannot be in the future',
      },
    },
    nextFollowUpDate: {
      type: Date,
    },
    salaryExpectation: {
      type: Number,
      min: [0, 'Salary expectation cannot be negative'],
    },
    notes: {
      type: String,
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
    },
  },
  {
    timestamps: true,
  }
);

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);

export default JobApplication;
