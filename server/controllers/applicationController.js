import applicationService from '../services/applicationService.js';
import { STATIC_MESSAGES } from '../utils/constants.js';

const getApplications = async (req, res, next) => {
  try {
    const applications = await applicationService.getApplications(req.user._id, req.query);
    res.json(applications);
  } catch (error) {
    next(error);
  }
};

const createApplication = async (req, res, next) => {
  try {
    const savedApplication = await applicationService.createApplication(req.user._id, req.body);
    res.status(201).json(savedApplication);
  } catch (error) {
    next(error);
  }
};

const updateApplication = async (req, res, next) => {
  try {
    const updatedApplication = await applicationService.updateApplication(
      req.user._id,
      req.params.id,
      req.body
    );
    res.json(updatedApplication);
  } catch (error) {
    next(error);
  }
};

const deleteApplication = async (req, res, next) => {
  try {
    const id = await applicationService.deleteApplication(req.user._id, req.params.id);
    res.json({ message: STATIC_MESSAGES.APP_REMOVED, id });
  } catch (error) {
    next(error);
  }
};

const getApplicationStats = async (req, res, next) => {
  try {
    const stats = await applicationService.getApplicationStats(req.user._id);
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

export {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getApplicationStats,
};
