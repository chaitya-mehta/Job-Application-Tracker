import * as FaIcons from 'react-icons/fa';
import { useToast } from '../context/ToastContext';
import { STATIC_MESSAGES, STATUS_OPTIONS } from '../utils/constants';

const ApplicationRow = ({ app, onEdit, onDelete, onStatusChange }) => {
  const { showToast } = useToast();

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdueFollowUp = () => {
    if (!app.nextFollowUpDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const followUp = new Date(app.nextFollowUpDate);
    followUp.setHours(0, 0, 0, 0);
    return followUp <= today && app.status !== 'Closed' && app.status !== 'Offer';
  };

  const handleStatusSelect = (e) => {
    const newStatus = e.target.value;
    const currentStatus = app.status;

    if (newStatus === currentStatus) return;

    const stages = ['Applied', 'Screening', 'Interview', 'Offer'];
    const currentIndex = stages.indexOf(currentStatus);
    const newIndex = stages.indexOf(newStatus);

    if (
      newStatus !== 'Closed' &&
      currentStatus !== 'Closed' &&
      newIndex > currentIndex + 1
    ) {
      showToast(STATIC_MESSAGES.STATUS_SKIPPED, 'error');
      e.target.value = currentStatus;
      return;
    }

    onStatusChange(app._id, newStatus);
  };

  const overdue = isOverdueFollowUp();

  return (
    <tr className={`app-row ${overdue ? 'followup-alert' : ''}`}>
      <td>
        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{app.company}</div>
      </td>
      <td>{app.role}</td>
      <td>
        <span className={`badge ${app.location}`}>{app.location}</span>
      </td>
      <td>
        <select
          className={`status-inline-select status-badge ${app.status}`}
          value={app.status}
          onChange={handleStatusSelect}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </td>
      <td>{formatDate(app.appliedDate)}</td>
      <td>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span>{formatDate(app.nextFollowUpDate)}</span>
          {overdue && (
            <span className="warning-indicator" title="Follow-up overdue or due today!">
              <FaIcons.FaExclamationTriangle style={{ marginRight: '4px' }} /> DUE
            </span>
          )}
        </div>
      </td>
      <td style={{ textAlign: 'right' }}>
        <div className="action-buttons" style={{ justifyContent: 'flex-end' }}>
          <button className="btn-icon edit" onClick={() => onEdit(app)} title="Edit Application">
            <FaIcons.FaEdit />
          </button>
          <button className="btn-icon delete" onClick={() => onDelete(app)} title="Delete Application">
            <FaIcons.FaTrash />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ApplicationRow;
