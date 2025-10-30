import React, { useState } from 'react';
import axios from 'axios';

const AttendanceForm = () => {
  const [formData, setFormData] = useState({
    employeeName: '',
    employeeID: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present'
  });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const API_BASE_URL = 'https://backend-4lgm.onrender.com';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Function to handle name input and prevent numbers
  const handleNameChange = (e) => {
    const value = e.target.value;
    // Remove numbers and special characters (only allow letters and spaces)
    const filteredValue = value.replace(/[^a-zA-Z\s]/g, '');
    setFormData({
      ...formData,
      employeeName: filteredValue
    });
  };

  // Function to prevent number keypress in name field
  const handleNameKeyPress = (e) => {
    const charCode = e.charCode;
    // Allow only letters (a-z, A-Z) and space (32)
    if (!((charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122) || charCode === 32)) {
      e.preventDefault();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.employeeName.trim() || !formData.employeeID.trim()) {
      setMessage('Employee Name and ID are required');
      setIsError(true);
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/api/attendance`, formData);
      setMessage('Attendance recorded successfully!');
      setIsError(false);
      
      // Reset form
      setFormData({
        employeeName: '',
        employeeID: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present'
      });
    } catch (error) {
      setMessage('Error recording attendance. Please try again.');
      setIsError(true);
      console.error('Error:', error);
    }
  };

  return (
    <div className="attendance-form">
      <h2>Mark Attendance</h2>
      
      {message && (
        <div className={`message ${isError ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="employeeName">Employee Name:</label>
          <input
            type="text"
            id="employeeName"
            name="employeeName"
            value={formData.employeeName}
            onChange={handleNameChange}
            onKeyPress={handleNameKeyPress}
            required
            placeholder="Enter name (letters only)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="employeeID">Employee ID:</label>
          <input
            type="text"
            id="employeeID"
            name="employeeID"
            value={formData.employeeID}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>

        <button type="submit" className="submit-btn">
          Submit Attendance
        </button>
      </form>
    </div>
  );
};

export default AttendanceForm;