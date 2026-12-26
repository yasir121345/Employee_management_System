import { FiMail, FiUsers } from 'react-icons/fi';

export default function Employees({ employees }) {
  return (
    <div className="employees-page">
      <section className="placeholder-heading employee-page-heading">
        <div className="employee-heading-copy">
          <p className="welcome-date">YOUR PEOPLE</p>
          <div className="employee-page-title">
            <div>
              <h2>Employees</h2>
              <p className="welcome-subtitle">Meet the people powering your organization.</p>
            </div>
            <span className="employee-count"><FiUsers /> {employees.length} profiles</span>
          </div>
        </div>
        <span aria-hidden="true" className="employee-heading-art"><FiUsers /></span>
      </section>
      <section aria-label="Employee directory" className="employee-directory">
        {employees.slice().reverse().map((employee) => (
          <article className={`directory-card ${employee.color}`} key={employee.email}>
            <div className="directory-card-top">
              <span className={`employee-avatar ${employee.color}`}>{employee.initials}</span>
              <span className={`status-badge ${employee.status.toLowerCase()}`}>{employee.status}</span>
            </div>
            <h3>{employee.name}</h3>
            <p className="directory-role">{employee.role}</p>
            <span className={`directory-department ${employee.color}`}>{employee.department}</span>
            <a className="directory-email" href={`mailto:${employee.email}`}>
              <FiMail /> {employee.email}
            </a>
          </article>
        ))}
      </section>
    </div>
  );
}
