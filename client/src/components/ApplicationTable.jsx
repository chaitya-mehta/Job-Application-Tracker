import * as FaIcons from 'react-icons/fa';
import ApplicationRow from './ApplicationRow';
import { TABLE_HEADERS, STATIC_MESSAGES } from '../utils/constants';

const ApplicationTable = ({
  applications,
  loading,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  if (loading) {
    return (
      <div className="table-container">
        <table className="app-table">
          <thead>
            <tr>
              {TABLE_HEADERS.map((header, idx) => (
                <th
                  key={idx}
                  style={header.alignRight ? { textAlign: 'right' } : {}}
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, i) => (
              <tr key={i}>
                <td colSpan={TABLE_HEADERS.length}>
                  <div className="skeleton-row"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" style={{ fontSize: '3rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          <FaIcons.FaFolderOpen />
        </div>
        <h3 className="empty-state-title">{STATIC_MESSAGES.NO_APPLICATIONS}</h3>
        <p className="empty-state-subtitle">
          Try adjusting your search query, status filter, or add a new job application.
        </p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="app-table">
        <thead>
          <tr>
            {TABLE_HEADERS.map((header, idx) => (
              <th
                key={idx}
                style={header.alignRight ? { textAlign: 'right' } : {}}
              >
                {header.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <ApplicationRow
              key={app._id}
              app={app}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;
