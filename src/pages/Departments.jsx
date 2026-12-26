import { FiBriefcase, FiUsers } from 'react-icons/fi';

const accents = ['blue', 'purple', 'orange', 'green', 'pink', 'teal'];

export default function Departments({ departments }) {
  return (
    <div className="departments-page">
      <section className="placeholder-heading department-page-heading">
        <div>
          <p className="welcome-date">YOUR ORGANIZATION</p>
          <h2>Departments</h2>
          <p className="welcome-subtitle">
            {departments.length} teams bringing great work to life.
          </p>
        </div>
        <span className="department-heading-art" aria-hidden="true">
          <FiBriefcase />
        </span>
      </section>
      <section aria-label="Departments" className="department-grid">
        {departments.map((department, index) => (
          <article
            className={`department-card ${department.color || accents[index % accents.length]}`}
            key={department.name}
          >
            <div className="department-card-top">
              <span className={`department-icon ${department.color || accents[index % accents.length]}`}>
                <FiBriefcase />
              </span>
              <span className="department-team"><FiUsers /> Team</span>
            </div>
            <h3>{department.name}</h3>
            <p>{department.description}</p>
            <div className="department-card-footer">
              <span className="department-avatars" aria-hidden="true">
                <i>{department.name[0]}</i><i>{department.name.slice(-1)}</i>
              </span>
              <span>Part of your organization</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
