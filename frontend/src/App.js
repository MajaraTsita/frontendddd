import React, { useState } from 'react';
import AttendanceForm from './components/AttendanceForm';
import AttendanceDashboard from './components/AttendanceDashboard';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('form');

  return (
    <div className="App">
      <header className="app-header">
        <h1>Employee Attendance Tracker</h1>
        <nav>
          <button 
            className={currentPage === 'dashboard' ? 'active' : ''}
            onClick={() => setCurrentPage('dashboard')}
          >
            View Dashboard
          </button>
          <button 
            className={currentPage === 'form' ? 'active' : ''}
            onClick={() => setCurrentPage('form')}
          >
            Mark Attendance
          </button>
        </nav>
      </header>

      <main className="app-main">
        {currentPage === 'form' ? <AttendanceForm /> : <AttendanceDashboard />}
      </main>

      <footer className="app-footer">
        <p>© Employee Attendance Tracker "A website created by Tseliso Ntsohi"</p>
      </footer>
    </div>
  );
}

export default App;