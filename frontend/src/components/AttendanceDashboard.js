import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AttendanceDashboard = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [searchError, setSearchError] = useState('');

  const API_BASE_URL = 'https://backend-4lgm.onrender.com';

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/attendance`);
      setAttendance(response.data);
      setSearchError('');
    } catch (error) {
      console.error('Error fetching attendance:', error);
      setSearchError('Failed to load attendance records');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchAttendance();
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/attendance/search?q=${encodeURIComponent(searchQuery)}`);
      setAttendance(response.data);
      setSearchError(response.data.length === 0 ? 'No records found matching your search' : '');
    } catch (error) {
      console.error('Error searching:', error);
      setSearchError('Failed to search attendance records');
      setAttendance([]);
    } finally {
      setLoading(false);
    }
  };

  // Real-time search when user stops typing
  useEffect(() => {
    if (searchQuery.trim()) {
      const delaySearch = setTimeout(() => {
        handleSearch();
      }, 500); // Wait 500ms after user stops typing

      return () => clearTimeout(delaySearch);
    }
  }, [searchQuery]);

  const handleFilterByDate = async () => {
    if (!filterDate) {
      fetchAttendance();
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/attendance/filter?date=${filterDate}`);
      setAttendance(response.data);
      setSearchError(response.data.length === 0 ? 'No records found for this date' : '');
    } catch (error) {
      console.error('Error filtering:', error);
      setSearchError('Failed to filter attendance records');
      setAttendance([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await axios.delete(`${API_BASE_URL}/api/attendance/${id}`);
        fetchAttendance(); // Refresh the list
      } catch (error) {
        console.error('Error deleting record:', error);
        setSearchError('Failed to delete record');
      }
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterDate('');
    setSearchError('');
    fetchAttendance();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  if (loading) {
    return <div className="loading">Loading attendance records...</div>;
  }

  return (
    <div className="attendance-dashboard">
      <h2>Attendance Dashboard</h2>

      {/* Search and Filter Controls */}
      <div className="controls">
        <div className="search-control">
          <input
            type="text"
            placeholder="Search by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        <div className="filter-control">
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
          />
          <button onClick={handleFilterByDate}>Filter by Date</button>
        </div>

        <button onClick={resetFilters} className="reset-btn">
          Reset Filters
        </button>
      </div>

      {/* Error Message */}
      {searchError && (
        <div className="message error">
          {searchError}
        </div>
      )}

      {/* Attendance Table */}
      <div className="attendance-table">
        {attendance.length === 0 && !loading ? (
          <div className="no-records">
            <p>No attendance records found.</p>
            {searchQuery || filterDate ? (
              <p>Try adjusting your search criteria or <button onClick={resetFilters} className="text-link">reset filters</button></p>
            ) : (
              <p>Start by marking attendance using the "Mark Attendance" tab.</p>
            )}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Employee ID</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record.id} className={record.status.toLowerCase()}>
                  <td>{record.employeeName}</td>
                  <td>{record.employeeID}</td>
                  <td>{new Date(record.date).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => handleDelete(record.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AttendanceDashboard;