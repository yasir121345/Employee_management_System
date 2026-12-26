import { useEffect, useState } from 'react';
import { FiBriefcase, FiUserPlus, FiX } from 'react-icons/fi';

const avatarColors = ['lavender', 'mint', 'peach', 'sky', 'rose'];

export default function AddRecordModal({
  departments,
  employees,
  kind,
  onClose,
  onSubmit,
}) {
  const isEmployee = kind === 'employee';
  const title = isEmployee ? 'Add a new employee' : 'Add a department';
  const [error, setError] = useState('');

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (isEmployee) {
      const name = formData.get('name').trim();
      const email = formData.get('email').trim();
      if (employees.some((employee) => employee.email.toLowerCase() === email.toLowerCase())) {
        setError('An employee with this email address already exists.');
        return;
      }

      const initials = name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();
      onSubmit({
        initials,
        name,
        email,
        department: formData.get('department'),
        role: formData.get('role').trim(),
        status: formData.get('status'),
        color: avatarColors[employees.length % avatarColors.length],
      });
      return;
    }

    const name = formData.get('name').trim();
    if (departments.some((department) => department.name.toLowerCase() === name.toLowerCase())) {
      setError('A department with this name already exists.');
      return;
    }

    onSubmit({
      name,
      description: formData.get('description').trim() || 'A new team in your organization.',
      color: 'blue',
    });
  }

  return (
    <div
      className="modal-backdrop-custom"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="record-modal-title"
        aria-modal="true"
        className="record-modal"
        role="dialog"
      >
        <div className="record-modal-heading">
          <span className="record-modal-icon">
            {isEmployee ? <FiUserPlus /> : <FiBriefcase />}
          </span>
          <button
            aria-label="Close dialog"
            className="modal-close-button"
            onClick={onClose}
            type="button"
          >
            <FiX />
          </button>
          <h2 id="record-modal-title">{title}</h2>
          <p>
            {isEmployee
              ? 'Add someone new to your team directory.'
              : 'Create a new team for your organization.'}
          </p>
        </div>

        <form
          className="record-form"
          onChange={() => error && setError('')}
          onSubmit={handleSubmit}
        >
          {isEmployee ? (
            <>
              <label className="form-field">
                <span>Full name</span>
                <input autoFocus maxLength="80" name="name" placeholder="e.g. Alex Morgan" required />
              </label>
              <label className="form-field">
                <span>Work email</span>
                <input maxLength="120" name="email" placeholder="alex@company.com" required type="email" />
              </label>
              <div className="form-field-row">
                <label className="form-field">
                  <span>Department</span>
                  <select defaultValue="" name="department" required>
                    <option disabled value="">Select department</option>
                    {departments.map((department) => (
                      <option key={department.name} value={department.name}>{department.name}</option>
                    ))}
                  </select>
                </label>
                <label className="form-field">
                  <span>Status</span>
                  <select defaultValue="Active" name="status">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>
              </div>
              <label className="form-field">
                <span>Job title</span>
                <input maxLength="80" name="role" placeholder="e.g. Product Designer" required />
              </label>
            </>
          ) : (
            <>
              <label className="form-field">
                <span>Department name</span>
                <input autoFocus maxLength="60" name="name" placeholder="e.g. Customer Experience" required />
              </label>
              <label className="form-field">
                <span>Description <small>Optional</small></span>
                <textarea maxLength="180" name="description" placeholder="What does this team do?" rows="3" />
              </label>
            </>
          )}
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="record-form-actions">
            <button className="btn btn-light" onClick={onClose} type="button">Cancel</button>
            <button className="btn btn-primary" type="submit">
              {isEmployee ? 'Add employee' : 'Add department'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
