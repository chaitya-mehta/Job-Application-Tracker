import mongoose from 'mongoose';
import JobApplication from '../models/JobApplication.js';
import { STATIC_MESSAGES } from '../utils/constants.js';

const getApplications = async (userId, queryParams) => {
  const query = { userId };

  if (queryParams.status && queryParams.status !== 'All') {
    query.status = queryParams.status;
  }

  if (queryParams.search) {
    query.$or = [
      { company: { $regex: queryParams.search, $options: 'i' } },
      { role: { $regex: queryParams.search, $options: 'i' } },
    ];
  }

  const sortField = queryParams.sort || 'appliedDate';
  const sortOrder = queryParams.order === 'asc' ? 1 : -1;
  const sortObj = { [sortField]: sortOrder };

  return await JobApplication.find(query).sort(sortObj);
};

const createApplication = async (userId, appData) => {
  const {
    company,
    role,
    location,
    status,
    appliedDate,
    nextFollowUpDate,
    salaryExpectation,
    notes,
  } = appData;

  if (!company || !role || !appliedDate) {
    const error = new Error(STATIC_MESSAGES.REQUIRED_FIELDS);
    error.statusCode = 400;
    throw error;
  }

  const appDate = new Date(appliedDate);
  if (appDate > new Date(Date.now() + 60000)) {
    const error = new Error(STATIC_MESSAGES.FUTURE_DATE);
    error.statusCode = 400;
    throw error;
  }

  const application = new JobApplication({
    company,
    role,
    location,
    status,
    appliedDate: appDate,
    nextFollowUpDate: nextFollowUpDate ? new Date(nextFollowUpDate) : undefined,
    salaryExpectation,
    notes,
    userId,
  });

  return await application.save();
};

const updateApplication = async (userId, appId, appData) => {
  const {
    company,
    role,
    location,
    status,
    appliedDate,
    nextFollowUpDate,
    salaryExpectation,
    notes,
  } = appData;

  const application = await JobApplication.findById(appId);
  if (!application) {
    const error = new Error(STATIC_MESSAGES.APP_NOT_FOUND);
    error.statusCode = 404;
    throw error;
  }

  if (application.userId.toString() !== userId.toString()) {
    const error = new Error(STATIC_MESSAGES.NOT_AUTHORIZED);
    error.statusCode = 403;
    throw error;
  }

  if (appliedDate) {
    const appDate = new Date(appliedDate);
    if (appDate > new Date(Date.now() + 60000)) {
      const error = new Error(STATIC_MESSAGES.FUTURE_DATE);
      error.statusCode = 400;
      throw error;
    }
    application.appliedDate = appDate;
  }

  if (company !== undefined) application.company = company;
  if (role !== undefined) application.role = role;
  if (location !== undefined) application.location = location;
  if (status !== undefined) application.status = status;
  if (nextFollowUpDate !== undefined) {
    application.nextFollowUpDate = nextFollowUpDate ? new Date(nextFollowUpDate) : undefined;
  }
  if (salaryExpectation !== undefined) application.salaryExpectation = salaryExpectation;
  if (notes !== undefined) application.notes = notes;

  return await application.save();
};

const deleteApplication = async (userId, appId) => {
  const application = await JobApplication.findById(appId);
  if (!application) {
    const error = new Error(STATIC_MESSAGES.APP_NOT_FOUND);
    error.statusCode = 404;
    throw error;
  }

  if (application.userId.toString() !== userId.toString()) {
    const error = new Error(STATIC_MESSAGES.NOT_AUTHORIZED);
    error.statusCode = 403;
    throw error;
  }

  await JobApplication.deleteOne({ _id: appId });
  return appId;
};

const getApplicationStats = async (userId) => {
  const stats = await JobApplication.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $group: {
        _id: '$status',
        count: {
          $sum: 1,
        },
      },
    },
    {
      $project: {
        status: '$_id',
        count: 1,
        _id: 0,
      },
    },
  ]);

  const defaultStats = {
    Applied: 0,
    Screening: 0,
    Interview: 0,
    Offer: 0,
    Closed: 0,
  };

  stats.forEach((item) => {
    if (defaultStats[item.status] !== undefined) {
      defaultStats[item.status] = item.count;
    }
  });

  const totalApplications = Object.values(defaultStats).reduce((a, b) => a + b, 0);
  const progressedApplications = totalApplications - defaultStats.Applied;
  const responseRate =
    totalApplications > 0
      ? Math.round((progressedApplications / totalApplications) * 100 * 10) / 10
      : 0.0;

  return {
    ...defaultStats,
    totalApplications,
    responseRate,
  };
};

export default {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getApplicationStats,
};
