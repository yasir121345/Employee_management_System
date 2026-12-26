import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Departments from './pages/Departments.jsx';
import Employees from './pages/Employees.jsx';
import Settings from './pages/Settings.jsx';
import { initialDepartments, initialEmployees } from './data/initialData.js';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [employees, setEmployees] = useState(initialEmployees);
  const [departments, setDepartments] = useState(initialDepartments);

  function addEmployee(employee) {
    setEmployees((current) => [...current, employee]);
  }

  function addDepartment(department) {
    setDepartments((current) => [...current, department]);
  }

  return (
    <AppLayout menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)}>
      <Routes>
        <Route
          path="/"
          element={(
            <Dashboard
              departments={departments}
              employees={employees}
              onAddDepartment={addDepartment}
              onAddEmployee={addEmployee}
            />
          )}
        />
        <Route path="/employees" element={<Employees employees={employees} />} />
        <Route path="/departments" element={<Departments departments={departments} />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}
