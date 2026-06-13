import { useFormik } from 'formik';
import { STATUS_OPTIONS, LOCATION_OPTIONS } from '../utils/constants';
import { applicationSchema } from '../utils/validation';

const ApplicationModal = ({ isOpen, onClose, onSubmit, application }) => {
  const formik = useFormik({
    initialValues: {
      company: application?.company || '',
      role: application?.role || '',
      location: application?.location || 'remote',
      status: application?.status || 'Applied',
      appliedDate: application?.appliedDate ? application.appliedDate.slice(0, 10) : new Date().toISOString().slice(0, 10),
      nextFollowUpDate: application?.nextFollowUpDate ? application.nextFollowUpDate.slice(0, 10) : '',
      salaryExpectation: application?.salaryExpectation || '',
      notes: application?.notes || '',
    },
    validationSchema: applicationSchema,
    onSubmit: (values) => {
      const submissionData = {
        ...values,
        salaryExpectation: values.salaryExpectation ? Number(values.salaryExpectation) : undefined,
        nextFollowUpDate: values.nextFollowUpDate || undefined,
      };
      onSubmit(submissionData);
    },
  });

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title" style={{ display: 'flex', alignItems: 'center' }}>
            {application ? (
              <>
                Edit Job Application
              </>
            ) : (
              <>
                Add Job Application
              </>
            )}
          </h2>
          <button className="modal-close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={formik.handleSubmit}>
          <div className="form-grid">
            <div className="floating-group">
              <input
                type="text"
                name="company"
                className={`floating-input ${formik.values.company ? 'has-value' : ''} ${formik.touched.company && formik.errors.company ? 'has-error' : ''}`}
                value={formik.values.company}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <label className="floating-label">Company Name *</label>
              {formik.touched.company && formik.errors.company && (
                <div className="form-error">{formik.errors.company}</div>
              )}
            </div>

            <div className="floating-group">
              <input
                type="text"
                name="role"
                className={`floating-input ${formik.values.role ? 'has-value' : ''} ${formik.touched.role && formik.errors.role ? 'has-error' : ''}`}
                value={formik.values.role}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <label className="floating-label">Role / Position *</label>
              {formik.touched.role && formik.errors.role && (
                <div className="form-error">{formik.errors.role}</div>
              )}
            </div>

            <div className="floating-group">
              <select
                name="location"
                className={`floating-input ${formik.touched.location && formik.errors.location ? 'has-error' : ''}`}
                value={formik.values.location}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                {LOCATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <label className="floating-label">Location Type</label>
            </div>

            <div className="floating-group">
              <select
                name="status"
                className={`floating-input ${formik.touched.status && formik.errors.status ? 'has-error' : ''}`}
                value={formik.values.status}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <label className="floating-label">Hiring Status</label>
            </div>

            <div className="floating-group">
              <input
                type="date"
                name="appliedDate"
                className={`floating-input ${formik.touched.appliedDate && formik.errors.appliedDate ? 'has-error' : ''}`}
                value={formik.values.appliedDate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <label className="floating-label">Applied Date *</label>
              {formik.touched.appliedDate && formik.errors.appliedDate && (
                <div className="form-error">
                  {formik.errors.appliedDate.includes('valid date')
                    ? 'Applied date cannot be in the future'
                    : formik.errors.appliedDate}
                </div>
              )}
            </div>

            <div className="floating-group">
              <input
                type="date"
                name="nextFollowUpDate"
                className={`floating-input ${formik.touched.nextFollowUpDate && formik.errors.nextFollowUpDate ? 'has-error' : ''}`}
                value={formik.values.nextFollowUpDate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <label className="floating-label">Next Follow-up Date</label>
            </div>

            <div className="floating-group form-grid-full">
              <input
                type="number"
                name="salaryExpectation"
                className={`floating-input ${formik.values.salaryExpectation !== '' && formik.values.salaryExpectation !== undefined ? 'has-value' : ''} ${formik.touched.salaryExpectation && formik.errors.salaryExpectation ? 'has-error' : ''}`}
                value={formik.values.salaryExpectation}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <label className="floating-label">Salary Expectation ($ / year)</label>
              {formik.touched.salaryExpectation && formik.errors.salaryExpectation && (
                <div className="form-error">{formik.errors.salaryExpectation}</div>
              )}
            </div>

            <div className="floating-group form-grid-full">
              <textarea
                name="notes"
                className={`floating-input ${formik.values.notes ? 'has-value' : ''} ${formik.touched.notes && formik.errors.notes ? 'has-error' : ''}`}
                rows="3"
                value={formik.values.notes}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                style={{ resize: 'vertical', fontFamily: 'var(--font-secondary)' }}
              ></textarea>
              <label className="floating-label">Notes / Description</label>
            </div>
          </div>

          <div className="modal-footer-btns">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="auth-btn" style={{ width: 'auto', marginTop: 0 }}>
              {application ? 'Save Changes' : 'Add Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationModal;
