import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiActivity,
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

function DepartmentChart({ departments, employees }) {
  const departmentCounts = departments
    .map((department) => ({
      name: department.name,
      count: employees.filter((employee) => employee.department === department.name).length,
    }))
    .filter((department) => department.count > 0);
  const plotWidth = 660;
  const maxCount = Math.max(...departmentCounts.map(({ count }) => count), 1);
  const points = departmentCounts.map(({ count }, index) => ({
    x: departmentCounts.length > 1
      ? 24 + (index / (departmentCounts.length - 1)) * plotWidth
      : 24 + plotWidth / 2,
    y: 54 + (1 - count / maxCount) * 88,
  }));
  const linePath = points
    .map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ');
  const areaPath = `${linePath} L ${points.at(-1)?.x ?? 24 + plotWidth} 174 L ${points[0]?.x ?? 24} 174 Z`;

  return (
    <svg
      aria-label={`Employee distribution by department: ${departmentCounts.map(({ name, count }) => `${name}, ${count}`).join('; ')}`}
      className="department-chart"
      role="img"
      viewBox="0 0 720 220"
    >
      <defs>
        <linearGradient id="department-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#367f70" stopOpacity=".36" />
          <stop offset="100%" stopColor="#367f70" stopOpacity=".02" />
        </linearGradient>
      </defs>
      {[24, 66, 108, 150].map((y) => (
        <line className="chart-gridline" key={y} x1="24" x2="696" y1={y} y2={y} />
      ))}
      {points.length > 0 && <path className="chart-area" d={areaPath} />}
      {points.length > 0 && <path className="chart-line" d={linePath} />}
      {points.map(({ x, y }, index) => (
        <g key={departmentCounts[index].name}>
          <circle className="chart-point-halo" cx={x} cy={y} r="6" />
          <circle className="chart-point" cx={x} cy={y} r="3" />
          <text className="chart-label" textAnchor="middle" x={x} y="204">
            {departmentCounts[index].name.length > 10
              ? `${departmentCounts[index].name.slice(0, 9)}…`
              : departmentCounts[index].name}
          </text>
        </g>
      ))}
    </svg>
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
  const activePercentage = Math.round(((231 + addedActive) / (248 + newEmployees.length)) * 100);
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
          <p className="welcome-date"><span className="live-dot" /> LIVE TEAM OVERVIEW</p>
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

      <section aria-label="Team analytics" className="analytics-grid">
        <article className="chart-card">
          <div className="chart-heading">
            <div>
              <h3>Employees by department</h3>
              <p>Current team distribution across departments</p>
            </div>
            <span className="chart-legend"><FiActivity /> Team roster</span>
          </div>
          <DepartmentChart departments={departments} employees={employees} />
        </article>

        <article aria-label="Active workforce" className="workforce-card">
          <div className="chart-heading">
            <div>
              <h3>Active workforce</h3>
              <p>Active employees across your organization</p>
            </div>
            <span className="on-track"><span className="live-dot" /> On track</span>
          </div>
          <div className="workforce-gauge" style={{ '--active-percent': `${activePercentage}%` }}>
            <div className="workforce-gauge-inner">
              <strong>{activePercentage}%</strong>
              <span>active</span>
            </div>
          </div>
          <p className="workforce-caption">
            <strong>{(231 + addedActive).toLocaleString()}</strong> active out of{' '}
            <strong>{(248 + newEmployees.length).toLocaleString()}</strong> employees
          </p>
        </article>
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
