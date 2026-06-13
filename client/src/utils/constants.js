export const STATIC_MESSAGES = {
  REGISTRATION_FAILED: 'Registration failed',
  REGISTRATION_SUCCESS: 'Registration successful! Welcome.',
  LOGIN_FAILED: 'Login failed',
  LOGIN_SUCCESS: 'Logged in successfully!',
  NO_APPLICATIONS: 'No applications found',
  STATUS_SKIPPED: 'Stage skipped! Please progress sequentially: Applied ➔ Screening ➔ Interview ➔ Offer',
  STATUS_UPDATED: 'Status updated successfully!',
  APP_ADDED: 'Job application added successfully!',
  APP_UPDATED: 'Job application updated successfully!',
  APP_DELETED: 'Application deleted successfully',
  LOAD_ERROR: 'Error loading applications',
  DELETE_CONFIRM: 'Are you sure you want to delete this job application?',
};

export const TABLE_HEADERS = [
  { label: 'Company', alignRight: false },
  { label: 'Role', alignRight: false },
  { label: 'Location', alignRight: false },
  { label: 'Status', alignRight: false },
  { label: 'Applied Date', alignRight: false },
  { label: 'Next Follow-up', alignRight: false },
  { label: 'Actions', alignRight: true },
];

export const STATUS_FILTER_OPTIONS = [
  { value: 'All', label: 'All Statuses' },
  { value: 'Applied', label: 'Applied' },
  { value: 'Screening', label: 'Screening' },
  { value: 'Interview', label: 'Interview' },
  { value: 'Offer', label: 'Offer' },
  { value: 'Closed', label: 'Closed' },
];

export const STATUS_OPTIONS = [
  { value: 'Applied', label: 'Applied' },
  { value: 'Screening', label: 'Screening' },
  { value: 'Interview', label: 'Interview' },
  { value: 'Offer', label: 'Offer' },
  { value: 'Closed', label: 'Closed' },
];

export const LOCATION_OPTIONS = [
  { value: 'remote', label: 'Remote' },
  { value: 'onsite', label: 'Onsite' },
  { value: 'hybrid', label: 'Hybrid' },
];

export const SIDEBAR_MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', iconName: 'FaChartBar', active: true },
];

export const BRAND_CONFIG = {
  name: 'JobTracker',
  iconName: 'FaBriefcase',
};
