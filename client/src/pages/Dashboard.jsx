import { useState, useEffect, useReducer, useCallback } from 'react';
import * as FaIcons from 'react-icons/fa';
import API from '../services/api';
import { applicationReducer, initialState, ACTIONS } from '../reducers/applicationReducer';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { STATIC_MESSAGES, STATUS_FILTER_OPTIONS } from '../utils/constants';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import DashboardCard from '../components/DashboardCard';
import ApplicationTable from '../components/ApplicationTable';
import ApplicationModal from '../components/ApplicationModal';

const Dashboard = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [state, dispatch] = useReducer(applicationReducer, initialState);
  const [stats, setStats] = useState({
    Applied: 0,
    Screening: 0,
    Interview: 0,
    Offer: 0,
    Closed: 0,
    totalApplications: 0,
    responseRate: 0,
  });

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [deletingApp, setDeletingApp] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchStats = useCallback(async () => {
    try {
      const response = await API.get('/applications/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching statistics:', err);
    }
  }, []);

  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        sort: 'appliedDate',
        order: 'desc',
      };
      if (statusFilter !== 'All') {
        params.status = statusFilter;
      }
      if (debouncedSearch) {
        params.search = debouncedSearch;
      }

      const response = await API.get('/applications', { params });
      dispatch({ type: ACTIONS.SET_ALL, payload: response.data });
      setCurrentPage(1);
    } catch (err) {
      console.error('Error loading applications:', err);
      showToast(STATIC_MESSAGES.LOAD_ERROR, 'error');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, statusFilter, showToast]);

  useEffect(() => {
    fetchStats();
    fetchApplications();
  }, [fetchStats, fetchApplications]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await API.put(`/applications/${id}`, { status: newStatus });
      dispatch({ type: ACTIONS.UPDATE, payload: response.data });
      showToast(STATIC_MESSAGES.STATUS_UPDATED, 'success');
      fetchStats();
    } catch (err) {
      showToast(err.response?.data?.message || 'Error updating status', 'error');
    }
  };

  const handleAddApplication = async (formData) => {
    try {
      const response = await API.post('/applications', formData);
      dispatch({ type: ACTIONS.ADD, payload: response.data });
      showToast(STATIC_MESSAGES.APP_ADDED, 'success');
      setIsModalOpen(false);
      fetchStats();
    } catch (err) {
      showToast(err.response?.data?.message || 'Error adding application', 'error');
    }
  };

  const handleEditApplication = async (formData) => {
    try {
      const response = await API.put(`/applications/${editingApp._id}`, formData);
      dispatch({ type: ACTIONS.UPDATE, payload: response.data });
      showToast(STATIC_MESSAGES.APP_UPDATED, 'success');
      setIsModalOpen(false);
      setEditingApp(null);
      fetchStats();
    } catch (err) {
      showToast(err.response?.data?.message || 'Error updating application', 'error');
    }
  };

  const handleDeleteTrigger = (app) => {
    setDeletingApp(app);
  };

  const handleConfirmDelete = async () => {
    if (!deletingApp) return;
    try {
      await API.delete(`/applications/${deletingApp._id}`);
      dispatch({ type: ACTIONS.DELETE, payload: deletingApp._id });
      showToast(STATIC_MESSAGES.APP_DELETED, 'success');
      setDeletingApp(null);
      fetchStats();
    } catch (err) {
      console.error('Error deleting application:', err);
      showToast('Error deleting application', 'error');
    }
  };

  const openAddModal = () => {
    setEditingApp(null);
    setIsModalOpen(true);
  };

  const openEditModal = (app) => {
    setEditingApp(app);
    setIsModalOpen(true);
  };

  const handleModalSubmit = (formData) => {
    if (editingApp) {
      handleEditApplication(formData);
    } else {
      handleAddApplication(formData);
    }
  };

  const totalApplications = state.applications.length;
  const totalPages = Math.ceil(totalApplications / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentApplications = state.applications.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Navbar title="ATS Analytics Dashboard" />
        <div className="content-body">
          <div className="dashboard-banner glass">
            <div className="banner-content">
              <h2 className="banner-title">Welcome back, {user?.name || 'Job Seeker'}! 👋</h2>
              <p className="banner-text">
                Track and organize your application workflow. Click cards or pills to filter results!
              </p>
            </div>
            <div className="banner-badge">
              <FaIcons.FaBriefcase />
            </div>
          </div>

          <div className="dashboard-grid">
            <div onClick={() => setStatusFilter(statusFilter === 'Applied' ? 'All' : 'Applied')}>
              <DashboardCard
                label="Applied"
                value={stats.Applied}
                type="Applied"
                icon={<FaIcons.FaInbox />}
                active={statusFilter === 'Applied'}
              />
            </div>
            <div onClick={() => setStatusFilter(statusFilter === 'Screening' ? 'All' : 'Screening')}>
              <DashboardCard
                label="Screening"
                value={stats.Screening}
                type="Screening"
                icon={<FaIcons.FaSearch />}
                active={statusFilter === 'Screening'}
              />
            </div>
            <div onClick={() => setStatusFilter(statusFilter === 'Interview' ? 'All' : 'Interview')}>
              <DashboardCard
                label="Interview"
                value={stats.Interview}
                type="Interview"
                icon={<FaIcons.FaComments />}
                active={statusFilter === 'Interview'}
              />
            </div>
            <div onClick={() => setStatusFilter(statusFilter === 'Offer' ? 'All' : 'Offer')}>
              <DashboardCard
                label="Offer"
                value={stats.Offer}
                type="Offer"
                icon={<FaIcons.FaAward />}
                active={statusFilter === 'Offer'}
              />
            </div>
            <div onClick={() => setStatusFilter(statusFilter === 'Closed' ? 'All' : 'Closed')}>
              <DashboardCard
                label="Closed"
                value={stats.Closed}
                type="Closed"
                icon={<FaIcons.FaTimesCircle />}
                active={statusFilter === 'Closed'}
              />
            </div>
            <DashboardCard
              label="Response Rate"
              value={stats.responseRate}
              type="response-rate"
              icon={<FaIcons.FaChartLine />}
            />
          </div>

          <div className="controls-panel">
            <div className="search-input-wrapper">
              <FaIcons.FaSearch className="search-icon" />
              <input
                type="text"
                className="form-input search-field"
                placeholder="Search by company or role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-actions">
              <select
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                {STATUS_FILTER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <button className="add-job-btn" onClick={openAddModal}>
                <FaIcons.FaPlus style={{ marginRight: '8px' }} /> Add Application
              </button>
            </div>
          </div>

          <ApplicationTable
            applications={currentApplications}
            loading={loading}
            onEdit={openEditModal}
            onDelete={handleDeleteTrigger}
            onStatusChange={handleStatusChange}
          />

          {!loading && totalApplications > itemsPerPage && (
            <div className="pagination-wrapper">
              <span className="pagination-info">
                Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, totalApplications)} of{' '}
                {totalApplications} applications
              </span>
              <div className="pagination-btns">
                <button
                  className="btn-page"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                  Previous
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    className={`btn-page ${currentPage === i + 1 ? 'active' : ''}`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  className="btn-page"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          <footer className="dashboard-footer">
            <p>© 2026 JobTracker. Designed and built for developers to accelerate their job search.</p>
            <p style={{ opacity: 0.7, fontSize: '0.75rem' }}>Version 1.0.0 • Handcrafted by a Dev</p>
          </footer>
        </div>
      </div>

      <ApplicationModal
        key={isModalOpen ? (editingApp ? editingApp._id : 'new') : 'closed'}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        application={editingApp}
      />

      {deletingApp && (
        <div className="modal-overlay" onClick={() => setDeletingApp(null)}>
          <div className="modal-content glass" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h2 className="modal-title" style={{ display: 'flex', alignItems: 'center', color: 'var(--danger-color)', fontSize: '1.25rem' }}>
                <FaIcons.FaExclamationTriangle style={{ marginRight: '10px' }} /> Delete Application?
              </h2>
              <button className="modal-close-btn" onClick={() => setDeletingApp(null)}>
                &times;
              </button>
            </div>
            <div style={{ margin: '1rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
              Are you sure you want to delete the job application for <strong style={{ color: 'var(--text-primary)' }}>{deletingApp.role}</strong> at <strong style={{ color: 'var(--text-primary)' }}>{deletingApp.company}</strong>? This action cannot be undone.
            </div>
            <div className="modal-footer-btns">
              <button className="btn-secondary" onClick={() => setDeletingApp(null)}>
                Cancel
              </button>
              <button
                className="auth-btn"
                style={{ width: 'auto', marginTop: 0, backgroundColor: 'var(--danger-color)' }}
                onClick={handleConfirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
