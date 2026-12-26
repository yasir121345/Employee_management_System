import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiBriefcase,
  FiPlus,
  FiUserCheck,
  FiUserMinus,
  FiUsers,
} from 'react-icons/fi';
import AddRecordModal from '../components/AddRecordModal.jsx';
import { initialEmployees } from '../data/initialData.js';

function getTimeGreeting(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function StatCard({ label, value, change, note, icon: Icon, tone }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div className="stat-card-top">
        <span className={`stat-icon ${tone}`}><Icon /></span>
        <span className={`stat-indicator ${tone}`} aria-hidden="true" />
      </div>
      <p className="stat-label">{label}</p>
      <div className="stat-value-row">
        <strong className="stat-value">{value}</strong>
        <span className={`stat-change${tone === 'orange' ? ' negative' : ''}`}>
          <FiArrowUpRight /> {change}
        </span>
      </div>
      <span className="stat-note">{note}</span>
    </article>
  );
}

export default function Dashboard({ departments, employees, onAddDepartment, onAddEmployee }) {
  const [modalType, setModalType] = useState(null);
  const [notice, setNotice] = useState('');
  const [currentHour, setCurrentHour] = useState(() => new Date().getHours());
  const greeting = getTimeGreeting(currentHour);
  const newEmployees = employees.slice(initialEmployees.length);
  const addedActive = newEmployees.filter((employee) => employee.status === 'Active').length;
  const addedInactive = newEmployees.length - addedActive;
  const stats = [
    { label: 'Total employees', value: 248 + newEmployees.length, change: '+12.5%', note: 'vs. last month', icon: FiUsers, tone: 'blue' },
    { label: 'Active employees', value: 231 + addedActive, change: '+8.2%', note: 'vs. last month', icon: FiUserCheck, tone: 'green' },
    { label: 'Inactive employees', value: 17 + addedInactive, change: '-2.4%', note: 'vs. last month', icon: FiUserMinus, tone: 'orange' },
    { label: 'Departments', value: departments.length, change: departments.length > 12 ? `+${departments.length - 12}` : '+2', note: 'in your workspace', icon: FiBriefcase, tone: 'purple' },
  ];
  const visibleEmployees = [
    ...newEmployees.slice().reverse(),
    ...initialEmployees,
  ].slice(0, 5);

  useEffect(() => {
    if (!notice) return undefined;
    const timeoutId = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const hour = new Date().getHours();
      setCurrentHour((current) => (current === hour ? current : hour));
    }, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  function handleRecordSubmit(record) {
    if (modalType === 'employee') {
      onAddEmployee(record);
      setNotice(`${record.name} was added to your team.`);
    } else {
      onAddDepartment(record);
      setNotice(`${record.name} department was created.`);
    }
    setModalType(null);
  }

  return (
    <div className="dashboard-page">
      <section className="welcome-row">
        <div>
          <p className="welcome-date">TEAM OVERVIEW</p>
          <h2>{greeting}, MOHAMMAD YASIR <span aria-hidden="true">✦</span></h2>
          <p className="welcome-subtitle">Here&apos;s what&apos;s happening with your team today.</p>
        </div>
        <div className="quick-actions">
          <button className="btn btn-outline-secondary quick-action" onClick={() => setModalType('department')} type="button">
            <FiPlus /> Add department
          </button>
          <button className="btn btn-primary quick-action" onClick={() => setModalType('employee')} type="button">
            <FiPlus /> Add employee
          </button>
        </div>
      </section>

      <section aria-label="Employee overview" className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            {...stat}
            value={stat.value.toLocaleString()}
          />
        ))}
      </section>

      <section className="recent-card">
        <div className="section-heading">
          <div>
            <h3>Recent employees</h3>
            <p>A quick look at the latest people in your workspace.</p>
          </div>
          <Link className="view-all-button" to="/employees">View all <FiArrowUpRight /></Link>
        </div>

        <div className="table-responsive">
          <table className="table employee-table">
            <thead>
              <tr>
                <th scope="col">EMPLOYEE</th>
                <th scope="col">DEPARTMENT</th>
                <th scope="col">ROLE</th>
                <th scope="col">STATUS</th>
                <th scope="col"><span className="visually-hidden">Options</span></th>
              </tr>
            </thead>
            <tbody>
              {visibleEmployees.map((employee) => (
                <tr key={employee.email}>
                  <td>
                    <div className="employee-identity">
                      <span className={`employee-avatar ${employee.color}`}>{employee.initials}</span>
                      <span>
                        <strong>{employee.name}</strong>
                        <small>{employee.email}</small>
                      </span>
                    </div>
                  </td>
                  <td>{employee.department}</td>
                  <td>{employee.role}</td>
                  <td><span className={`status-badge ${employee.status.toLowerCase()}`}>{employee.status}</span></td>
                  <td><span aria-hidden="true" className="row-more">•••</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          Showing <strong>{visibleEmployees.length}</strong> recent employees out of{' '}
          <strong>{(248 + newEmployees.length).toLocaleString()}</strong>
        </div>
      </section>
      {notice && <div className="success-toast" role="status">{notice}</div>}
      {modalType && (
        <AddRecordModal
          departments={departments}
          employees={employees}
          kind={modalType}
          onClose={() => setModalType(null)}
          onSubmit={handleRecordSubmit}
        />
      )}
    </div>
  );
}
