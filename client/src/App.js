
import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './App.css';
import AdminLogin from './AdminLogin';

function App() {
  const [salutation, setSalutation] = useState('');
  const [status, setStatus] = useState('');
  const [fullName, setFullName] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [department, setDepartment] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [dob, setDob] = useState(null);
  const [dobError, setDobError] = useState('');
  const [mobile, setMobile] = useState('+91');
  const [whatsapp, setWhatsapp] = useState('+91');
  const [email, setEmail] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [whatsappError, setWhatsappError] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [duration, setDuration] = useState('');
  const [agree, setAgree] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [internshipRole, setInternshipRole] = useState('');
  const [partOfSemester, setPartOfSemester] = useState('');
  const [internshipMode, setInternshipMode] = useState('');
  const maxLength = 50;
  const [supportDocType, setSupportDocType] = useState('');
  const [supportDocFile, setSupportDocFile] = useState(null);
  const [refSource, setRefSource] = useState('');
  const [otherRefDetail, setOtherRefDetail] = useState('');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChangeWithLimit = (setter) => (e) => {
    const value = e.target.value.toUpperCase();
    if (value.length <= maxLength) setter(value);
  };

  const handlePhoneChange = (e, setter, setError) => {
    let value = e.target.value.replace(/[^\d+]/g, '');
    setter(value);
    if (value.startsWith('+91')) {
      const digits = value.replace('+91', '');
      if (digits.length < 10) {
        setError('Must have 10 digits after +91');
      } else if (digits.length > 10) {
        setError('Only 10 digits allowed after +91');
      } else {
        setError('');
      }
    } else {
      setError('');
    }
  };

  const isEmailValid = (email) =>
    /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);

  const handleStartDateChange = (date) => {
    setStartDate(date);
    if (duration) calculateEndDate(date, duration);
  };

  const handleDurationChange = (e) => {
    const dur = e.target.value;
    setDuration(dur);
    if (startDate) calculateEndDate(startDate, dur);
  };

  const calculateEndDate = (start, duration) => {
    const date = new Date(start);
    const daysMap = {
      '7 days': 7,
      '30 days': 30,
      '90 days': 90,
      '180 days': 180,
    };
    const addDays = daysMap[duration];
    if (addDays) {
      date.setDate(date.getDate() + addDays);
      setEndDate(date);
    }
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    return m < 0 || (m === 0 && today.getDate() < birthDate.getDate())
      ? age - 1
      : age;
  };

  const handleDobChange = (date) => {
    const age = calculateAge(date);
    if (age >= 17 && age <= 25) {
      setDob(date);
      setDobError('');
    } else {
      setDob(null);
      setDobError('Age must be between 17 and 25.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agree) {
      alert('Please agree that the above information is accurate.');
      return;
    }

    const formatDate = (date) =>
      date
        ? date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
        : '';

    const formData = {
      salutation,
      fullName,
      dob: formatDate(dob),
      mobile,
      whatsapp,
      email,
      status,
      collegeName,
      department,
      companyName,
      role,
      internshipRole,
      internshipMode,
      duration,
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
      partOfSemester,
      referralSource: refSource,
      referralDetails: refSource === 'Others' ? otherRefDetail : '',
      supportDocument: {
        type: supportDocType,
        fileName: supportDocFile ? supportDocFile.name : '',
      },
    };

    localStorage.setItem('internshipData', JSON.stringify(formData));
    setShowPopup(true);
  };

  const renderCharCounter = (value) => {
    const charsLeft = maxLength - value.length;
    return (
      <div style={{ textAlign: 'right', fontSize: '12px', marginTop: '4px', color: '#555' }}>
        {charsLeft} character{charsLeft !== 1 ? 's' : ''} left
      </div>
    );
  };

  return (
    <div className="form-container">
      <h2>
        INTERNSHIP REGISTRATION FORM
        <button className="admin-login-btn" onClick={() => setShowAdminLogin(true)}>Admin Login</button>
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Salutation <span style={{ color: 'red' }}>*</span></label>
        <select required value={salutation} onChange={(e) => setSalutation(e.target.value)}>
          <option value="">--Select--</option>
          <option>Mr</option>
          <option>Ms</option>
        </select>

        <label>Full Name <span style={{ color: 'red' }}>*</span></label>
        <div style={{ position: 'relative', marginBottom: '25px' }}>
          <input type="text" value={fullName} onChange={handleChangeWithLimit(setFullName)} required />
          {renderCharCounter(fullName)}
        </div>

        <label>Date of Birth <span style={{ color: 'red' }}>*</span></label>
        <DatePicker
          selected={dob}
          onChange={handleDobChange}
          dateFormat="dd MMM yyyy"
          placeholderText="DD-MMM-YYYY"
          showMonthDropdown
          showYearDropdown
          dropdownMode="select"
          maxDate={new Date()}
        />
        {dobError && <small style={{ color: 'red' }}>{dobError}</small>}

        <label>Mobile Number <span style={{ color: 'red' }}>*</span></label>
        <input type="tel" value={mobile} onChange={(e) => handlePhoneChange(e, setMobile, setMobileError)} required />
        {mobileError && <small style={{ color: 'red' }}>{mobileError}</small>}

        <label>WhatsApp Number</label>
        <input type="tel" value={whatsapp} onChange={(e) => handlePhoneChange(e, setWhatsapp, setWhatsappError)} />
        {whatsappError && <small style={{ color: 'red' }}>{whatsappError}</small>}

        <label>Email ID <span style={{ color: 'red' }}>*</span></label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        {email && !isEmailValid(email) && <small style={{ color: 'red' }}>Invalid email format</small>}

        <label>Working / Student <span style={{ color: 'red' }}>*</span></label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} required>
          <option value="">--Select--</option>
          <option value="Student">Student</option>
          <option value="Working">Working</option>
        </select>

        {status === 'Student' && (
          <>
            <label>College Name <span style={{ color: 'red' }}>*</span></label>
            <div style={{ position: 'relative', marginBottom: '25px' }}>
              <input type="text" value={collegeName} onChange={handleChangeWithLimit(setCollegeName)} required />
              {renderCharCounter(collegeName)}
            </div>

            <label>Department <span style={{ color: 'red' }}>*</span></label>
            <div style={{ position: 'relative', marginBottom: '25px' }}>
              <input type="text" value={department} onChange={handleChangeWithLimit(setDepartment)} required />
              {renderCharCounter(department)}
            </div>

            <label>Year of Passing <span style={{ color: 'red' }}>*</span></label>
            <input type="number" required />

            <label>Part of College Semester? <span style={{ color: 'red' }}>*</span></label>
            <select value={partOfSemester} onChange={(e) => setPartOfSemester(e.target.value)} required>
              <option value="">--Select--</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </>
        )}

        {status === 'Working' && (
          <>
            <label>Company Name <span style={{ color: 'red' }}>*</span></label>
            <div style={{ position: 'relative', marginBottom: '25px' }}>
              <input type="text" value={companyName} onChange={handleChangeWithLimit(setCompanyName)} required />
              {renderCharCounter(companyName)}
            </div>

            <label>Role <span style={{ color: 'red' }}>*</span></label>
            <div style={{ position: 'relative', marginBottom: '25px' }}>
              <input type="text" value={role} onChange={handleChangeWithLimit(setRole)} required />
              {renderCharCounter(role)}
            </div>

            <label>Year of Passing Degree <span style={{ color: 'red' }}>*</span></label>
            <input type="number" required />
          </>
        )}

        <label>Internship Role <span style={{ color: 'red' }}>*</span></label>
        <select value={internshipRole} onChange={(e) => setInternshipRole(e.target.value)} required>
          <option value="">--Select--</option>
          <option>Frontend Developer</option>
          <option>Backend Developer</option>
          <option>Full Stack Developer (React.js, Node.js, MySQL)</option>
          <option>Business Analyst</option>
          <option>Data Analyst</option>
          <option>AI Engineer (AI / ML)</option>
        </select>

        <label>Internship Mode <span style={{ color: 'red' }}>*</span></label>
        <select value={internshipMode} onChange={(e) => setInternshipMode(e.target.value)} required>
          <option value="">--Select--</option>
          <option>Online</option>
          <option>Offline</option>
          <option>Hybrid</option>
        </select>

        <label>Internship Duration <span style={{ color: 'red' }}>*</span></label>
        <select value={duration} onChange={handleDurationChange} required>
          <option value="">--Select--</option>
          <option>7 days</option>
          <option>30 days</option>
          <option>90 days</option>
          <option>180 days</option>
        </select>

        <label>Start Date <span style={{ color: 'red' }}>*</span></label>
        <DatePicker
          selected={startDate}
          onChange={handleStartDateChange}
          dateFormat="dd MMM yyyy"
          placeholderText="Select date"
          required
        />

        <label>End Date <span style={{ color: 'red' }}>*</span></label>
        <DatePicker
          selected={endDate}
          onChange={() => {}}
          dateFormat="dd MMM yyyy"
          placeholderText="End date"
          readOnly
        />

        <label>How did you hear about the internship? <span style={{ color: 'red' }}>*</span></label>
        <select value={refSource} onChange={(e) => setRefSource(e.target.value)} required>
          <option value="">--Select--</option>
          <option value="Social Media">Social Media</option>
          <option value="Friends">Friends</option>
          <option value="College">College</option>
          <option value="Company Website">Company Website</option>
          <option value="LinkedIn">LinkedIn</option>
          <option value="Others">Others</option>
        </select>

        {refSource === 'Others' && (
          <div style={{ position: 'relative', marginTop: '10px', marginBottom: '25px' }}>
            <label>Please specify (max 50 characters) <span style={{ color: 'red' }}>*</span></label>
            <input
              type="text"
              maxLength={50}
              value={otherRefDetail}
              onChange={(e) => setOtherRefDetail(e.target.value.toUpperCase())}
              required
            />
            <div style={{ textAlign: 'right', fontSize: '12px', color: '#555' }}>
              {50 - otherRefDetail.length} characters left
            </div>
          </div>
        )}

        <label>Support Document Type <span style={{ color: 'red' }}>*</span></label>
        <select value={supportDocType} onChange={(e) => setSupportDocType(e.target.value)} required>
          <option value="">--Select--</option>
          <option>ID Card</option>
          <option>Aadhar</option>
        </select>

        <label>Upload Support Document <span style={{ color: 'red' }}>*</span></label>
        {!supportDocFile ? (
          <input
            type="file"
            accept=".pdf,.png,.jpeg,.jpg,.docx"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                setSupportDocFile(file);
              }
            }}
            required
          />
        ) : (
          <p style={{ fontSize: '14px', color: 'green', marginTop: '8px' }}>
            Selected File: {supportDocFile.name}
            <button
              type="button"
              style={{
                marginLeft: '10px',
                background: '#007BFF',
                color: '#fff',
                border: 'none',
                padding: '2px 8px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
              onClick={() => setSupportDocFile(null)}
            >
              choose
            </button>
          </p>
        )}

        <div className="checkbox-wrapper">
          <input type="checkbox" id="agree" checked={agree} onChange={(e) => setAgree(e.target.checked)} required />
          <label htmlFor="agree">
            I agree that the above information is accurate <span style={{ color: 'red' }}>*</span>
          </label>
        </div>

         <input type="submit" value="Apply Now" className="apply-btn" />
      </form>
     {showPopup && (
  <div className="popup-overlay">
    <div className="popup-box">
      {/* Red X close button */}
      <button
        onClick={() => {
          setShowPopup(false);
          window.location.reload();
        }}
        style={{
          position: "absolute",
          top: "10px",
          right: "12px",
          background: "transparent",
          border: "none",
          fontSize: "22px",
          fontWeight: "bold",
          color: "red",
          cursor: "pointer",
          transition: "0.3s ease",
        }}
        onMouseEnter={(e) => (e.target.style.color = "#b30000")}
        onMouseLeave={(e) => (e.target.style.color = "red")}
        aria-label="Close"
      >
        ✖
      </button>

      <p>
        Thank you for applying for the internship program.<br />
        Our team will contact you via Email or WhatsApp soon.
      </p>
    </div>
  </div>
)}


      {showAdminLogin && (
        <AdminLogin
          onClose={() => setShowAdminLogin(false)}
          formData={submittedData}
        />
      )}
    </div>
  );
}

export default App;