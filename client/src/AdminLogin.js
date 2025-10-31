import React, { useState, useEffect } from 'react';
import './AdminLogin.css';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

function AdminLogin({ onClose }) {
  const [adminId, setAdminId] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formData, setFormData] = useState(null);

  const [batch, setBatch] = useState('');
  const [mentorName, setMentorName] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [actualStartDate, setActualStartDate] = useState(null);
  const [actualEndDate, setActualEndDate] = useState(null);
  const [supportDocType, setSupportDocType] = useState('');
  const [supportDocFile, setSupportDocFile] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const storedData = localStorage.getItem('internshipData');
    if (storedData) {
      setFormData(JSON.parse(storedData));
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminId === 'deepika' && adminPassword === '98765') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid Admin ID or Password');
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (
      !batch ||
      !mentorName ||
      !projectTitle ||
      !actualStartDate ||
      !actualEndDate ||
      !supportDocType ||
      !supportDocFile
    ) {
      return;
    }

    const details = {
      batch,
      mentorName,
      projectTitle,
      actualStartDate: actualStartDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      actualEndDate: actualEndDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      supportDocType,
      supportDocFileName: supportDocFile.name,
    };

    console.log('Saved Administration Details:', JSON.stringify(details, null, 2));
    setShowPopup(true);
  };

  return (
    <div className="admin-overlay">
      <div className={`admin-box ${isLoggedIn ? 'admin-expanded' : ''}`}>
        <button onClick={() => { onClose(); window.location.reload(); }} className="x-close-btn" aria-label="Close">✖</button>

        {!isLoggedIn ? (
          <>
            <h3>Admin Login</h3>
            <form onSubmit={handleLogin}>
              <label>Admin ID <span className="required">*</span></label>
              <input
                type="text"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                required
              />

              <label>Password <span className="required">*</span></label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                </button>
              </div>

              {error && <p className="error">{error}</p>}

              <div className="admin-buttons">
                <button type="submit">Login</button>
              </div>

              <div className="forgot-password-container">
                <button
                  type="button"
                  className="forgot-password-btn"
                  onClick={() => alert('Please contact the administrator to reset your password.')}
                >
                  Forgot Password?
                </button>
              </div>
            </form>
          </>
        ) : (
          // LOGGED IN VIEW
          <div className="admin-content-columns">
            {/* Left Column - Registration Data */}
            <div className="admin-column">
              <h3>INTERNSHIP REGISTRATION DETAILS</h3>
              {formData ? (
                <div className="data-display">
                  {Object.entries(formData).map(([key, value]) => (
                    <div key={key} className="data-item">
                      <span className="label">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span className="colon">:</span>
                      <span className="value">
                        {typeof value === 'object' && value !== null
                          ? `${value.type || ''} ${value.fileName || ''}`
                          : value || 'N/A'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'gray' }}>No registration data found.</p>
              )}
            </div>

            {/* Right Column - Admin Form */}
            <div className="admin-column">
              <h3>ADMINISTRATION DETAILS</h3>
              <form className="admin-form" onSubmit={handleSave}>
                <div className="data-item">
                  <label>Batch <span className="required">*</span></label>
                  <select value={batch} onChange={(e) => setBatch(e.target.value)} required>
                    <option value="">-- Select Batch --</option>
                    <option value="Batch 1">Batch 1</option>
                    <option value="Batch 2">Batch 2</option>
                    <option value="Batch 3">Batch 3</option>
                  </select>
                </div>

                <div className="data-item">
                  <label>Mentor Name <span className="required">*</span></label>
                  <select value={mentorName} onChange={(e) => setMentorName(e.target.value)} required>
                    <option value="">-- Select Mentor --</option>
                    <option value="Staff 1">Staff 1</option>
                    <option value="Staff 2">Staff 2</option>
                    <option value="Staff 3">Staff 3</option>
                  </select>
                </div>

                <div className="data-item input-with-counter">
                  <label>Project Title <span className="required">*</span></label>
                  <input
                    type="text"
                    value={projectTitle}
                    onChange={(e) => {
                      const value = e.target.value.toUpperCase();
                      if (value.length <= 100) setProjectTitle(value);
                    }}
                    maxLength={100}
                    required
                  />
                  <span className="char-counter">{100 - projectTitle.length} characters left</span>
                </div>

                <div className="data-item">
                  <label>Actual Start Date <span className="required">*</span></label>
                  <DatePicker
                    selected={actualStartDate}
                    onChange={(date) => setActualStartDate(date)}
                    dateFormat="dd-MMM-yyyy"
                    placeholderText="Select start date"
                    showMonthDropdown
                    showYearDropdown
                    dropdownMode="select"
                    required
                  />
                </div>

                <div className="data-item">
                  <label>Actual End Date <span className="required">*</span></label>
                  <DatePicker
                    selected={actualEndDate}
                    onChange={(date) => setActualEndDate(date)}
                    dateFormat="dd-MMM-yyyy"
                    placeholderText="Select end date"
                    showMonthDropdown
                    showYearDropdown
                    dropdownMode="select"
                    required
                  />
                </div>

                <div className="data-item">
                  <label>Support Document Type <span className="required">*</span></label>
                  <select value={supportDocType} onChange={(e) => setSupportDocType(e.target.value)} required>
                    <option value="">-- Select --</option>
                    <option>Offer Letter</option>
                    <option>Experience Letter</option>
                    <option>Reference Letter</option>
                  </select>
                </div>

                <div className="data-item">
                  <label>Upload Support Document <span className="required">*</span></label>
                  {supportDocFile ? (
                    <div className="file-preview">
                      <span className="file-name">Selected File: {supportDocFile.name}</span>
                      <button type="button" className="choose-btn" onClick={() => setSupportDocFile(null)}>Choose</button>
                    </div>
                  ) : (
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg"
                      onChange={(e) => setSupportDocFile(e.target.files[0])}
                      required
                    />
                  )}
                </div>

                <button type="submit" className="close-btn" style={{ marginTop: '25px' }}>
                  Save Project Details
                </button>
              </form>
            </div>
          </div>
        )}

        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-box">
              <p>Project details saved successfully!</p>
              <button onClick={() => { setShowPopup(false); window.location.reload(); }}>OK</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminLogin;
