import React, { useState, useEffect } from 'react';

// Mock users for authentication
const MOCK_USER = { username: 'admin', password: 'admin123' };

// Initial mock employees
const INITIAL_EMPLOYEES = [
  {
    id: 1,
    fullName: 'John Doe',
    gender: 'Male',
    dob: '1990-05-15',
    state: 'California',
    profileImage: 'https://i.pravatar.cc/150?img=12',
    isActive: true
  },
  {
    id: 2,
    fullName: 'Jane Smith',
    gender: 'Female',
    dob: '1988-08-22',
    state: 'New York',
    profileImage: 'https://i.pravatar.cc/150?img=45',
    isActive: true
  },
  {
    id: 3,
    fullName: 'Michael Johnson',
    gender: 'Male',
    dob: '1992-03-10',
    state: 'Texas',
    profileImage: 'https://i.pravatar.cc/150?img=33',
    isActive: false
  },
  {
    id: 4,
    fullName: 'Emily Davis',
    gender: 'Female',
    dob: '1995-11-30',
    state: 'Florida',
    profileImage: 'https://i.pravatar.cc/150?img=47',
    isActive: true
  }
];

const STATES = [
  'California', 'Texas', 'Florida', 'New York', 'Pennsylvania',
  'Illinois', 'Ohio', 'Georgia', 'North Carolina', 'Michigan'
];

// Login Component
function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    console.log('Login attempt:', { username, password });
    console.log('Expected:', MOCK_USER);
    
    if (!username || !password) {
      setError('Please enter username and password');
      return;
    }
    if (username.trim() === MOCK_USER.username && password.trim() === MOCK_USER.password) {
      setError('');
      onLogin();
    } else {
      setError('Invalid username or password. Try: admin / admin123');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light" style={{ padding: '15px' }}>
      <div className="card shadow" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="card-body p-3 p-md-4">
          <h2 className="text-center mb-4">Employee Management</h2>
          <h5 className="text-center text-muted mb-4">Login</h5>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <div>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={handleKeyPress}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyPress}
              />
            </div>
            <button onClick={handleSubmit} className="btn btn-primary w-100">
              Login
            </button>
          </div>
          <div className="mt-3 text-center">
            <small className="text-muted">
              Demo: admin / admin123
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

// Employee Form Modal - FIXED SCROLLING
function EmployeeForm({ employee, onSave, onClose }) {
  const [formData, setFormData] = useState(
    employee || {
      fullName: '',
      gender: '',
      dob: '',
      state: '',
      profileImage: '',
      isActive: true
    }
  );
  const [imagePreview, setImagePreview] = useState(employee?.profileImage || '');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.state) newErrors.state = 'State is required';
    return newErrors;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({ ...formData, profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      onSave(formData);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div 
      className="modal show d-block" 
      style={{ backgroundColor: 'rgba(0,0,0,0.5)', overflow: 'auto' }}
      onClick={onClose}
    >
      <div 
        className="modal-dialog modal-dialog-centered" 
        style={{ margin: '20px auto', maxWidth: '600px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {employee ? 'Edit Employee' : 'Add Employee'}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body" style={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
            <div className="mb-3">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
              {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Gender *</label>
              <select
                className={`form-select ${errors.gender ? 'is-invalid' : ''}`}
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <div className="invalid-feedback">{errors.gender}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Date of Birth *</label>
              <input
                type="date"
                className={`form-control ${errors.dob ? 'is-invalid' : ''}`}
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              />
              {errors.dob && <div className="invalid-feedback">{errors.dob}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">State *</label>
              <select
                className={`form-select ${errors.state ? 'is-invalid' : ''}`}
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              >
                <option value="">Select State</option>
                {STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              {errors.state && <div className="invalid-feedback">{errors.state}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Profile Image</label>
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={handleImageChange}
              />
              {imagePreview && (
                <div className="mt-2">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                </div>
              )}
            </div>

            <div className="mb-3">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                />
                <label className="form-check-label">Active</label>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button onClick={handleSubmit} className="btn btn-primary">
              Save Employee
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dashboard Component
function Dashboard({ onLogout }) {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize with stored or initial employees
    const stored = sessionStorage.getItem('employees');
    if (stored) {
      setEmployees(JSON.parse(stored));
    } else {
      setEmployees(INITIAL_EMPLOYEES);
      sessionStorage.setItem('employees', JSON.stringify(INITIAL_EMPLOYEES));
    }
    setTimeout(() => setLoading(false), 500);
  }, []);

  useEffect(() => {
    let result = employees;

    if (searchTerm) {
      result = result.filter((emp) =>
        emp.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (genderFilter) {
      result = result.filter((emp) => emp.gender === genderFilter);
    }

    if (statusFilter) {
      result = result.filter((emp) =>
        statusFilter === 'active' ? emp.isActive : !emp.isActive
      );
    }

    setFilteredEmployees(result);
  }, [employees, searchTerm, genderFilter, statusFilter]);

  const handleSaveEmployee = (employeeData) => {
    let updatedEmployees;
    if (editingEmployee) {
      updatedEmployees = employees.map((emp) =>
        emp.id === editingEmployee.id ? { ...employeeData, id: emp.id } : emp
      );
    } else {
      const newEmployee = {
        ...employeeData,
        id: Math.max(...employees.map((e) => e.id), 0) + 1
      };
      updatedEmployees = [...employees, newEmployee];
    }
    setEmployees(updatedEmployees);
    sessionStorage.setItem('employees', JSON.stringify(updatedEmployees));
    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      const updatedEmployees = employees.filter((emp) => emp.id !== id);
      setEmployees(updatedEmployees);
      sessionStorage.setItem('employees', JSON.stringify(updatedEmployees));
    }
  };

  const handleToggleActive = (id) => {
    const updatedEmployees = employees.map((emp) =>
      emp.id === id ? { ...emp, isActive: !emp.isActive } : emp
    );
    setEmployees(updatedEmployees);
    sessionStorage.setItem('employees', JSON.stringify(updatedEmployees));
  };

  const handlePrint = () => {
    window.print();
  };

  const activeCount = employees.filter((emp) => emp.isActive).length;
  const inactiveCount = employees.length - activeCount;

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary">
        <div className="container-fluid px-3">
          <span className="navbar-brand mb-0 h1" style={{ fontSize: 'clamp(1rem, 3vw, 1.25rem)' }}>
            Employee Management Dashboard
          </span>
          <button className="btn btn-light btn-sm" onClick={onLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="container-fluid px-2 px-md-3 py-3 py-md-4">
        {/* Summary Cards */}
        <div className="row mb-3 mb-md-4 g-2 g-md-3">
          <div className="col-12 col-sm-6 col-md-4">
            <div className="card text-center shadow-sm">
              <div className="card-body py-3">
                <h3 className="text-primary mb-1">{employees.length}</h3>
                <p className="text-muted mb-0 small">Total Employees</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-4">
            <div className="card text-center shadow-sm">
              <div className="card-body py-3">
                <h3 className="text-success mb-1">{activeCount}</h3>
                <p className="text-muted mb-0 small">Active Employees</p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-4">
            <div className="card text-center shadow-sm">
              <div className="card-body py-3">
                <h3 className="text-danger mb-1">{inactiveCount}</h3>
                <p className="text-muted mb-0 small">Inactive Employees</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="card shadow-sm mb-3 mb-md-4">
          <div className="card-body p-2 p-md-3">
            <div className="row g-2">
              <div className="col-12 col-md-4">
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-6 col-md-3">
                <select
                  className="form-select form-select-sm"
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                >
                  <option value="">All Genders</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="col-6 col-md-3">
                <select
                  className="form-select form-select-sm"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="col-12 col-md-2">
                <button
                  className="btn btn-primary btn-sm w-100"
                  onClick={() => {
                    setShowForm(true);
                    setEditingEmployee(null);
                  }}
                >
                  + Add
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Employee Table */}
        <div className="card shadow-sm">
          <div className="card-body p-2 p-md-3">
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-3 gap-2">
              <h5 className="mb-0">Employee List</h5>
              <button className="btn btn-outline-primary btn-sm" onClick={handlePrint}>
                🖨️ Print
              </button>
            </div>

            {filteredEmployees.length === 0 ? (
              <div className="text-center py-5">
                <p className="text-muted">No employees found</p>
              </div>
            ) : (
              <>
                {/* Desktop Table View */}
                <div className="table-responsive d-none d-lg-block">
                  <table className="table table-hover table-sm">
                    <thead className="table-light">
                      <tr>
                        <th>ID</th>
                        <th>Profile</th>
                        <th>Full Name</th>
                        <th>Gender</th>
                        <th>DOB</th>
                        <th>State</th>
                        <th>Status</th>
                        <th>Toggle</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEmployees.map((emp) => (
                        <tr key={emp.id}>
                          <td>{emp.id}</td>
                          <td>
                            <img
                              src={emp.profileImage}
                              alt={emp.fullName}
                              style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                objectFit: 'cover'
                              }}
                            />
                          </td>
                          <td>{emp.fullName}</td>
                          <td>{emp.gender}</td>
                          <td>{emp.dob}</td>
                          <td>{emp.state}</td>
                          <td>
                            <span className={`badge ${emp.isActive ? 'bg-success' : 'bg-danger'}`}>
                              {emp.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td>
                            <div className="form-check form-switch">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                checked={emp.isActive}
                                onChange={() => handleToggleActive(emp.id)}
                              />
                            </div>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-outline-primary me-1"
                              onClick={() => {
                                setEditingEmployee(emp);
                                setShowForm(true);
                              }}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteEmployee(emp.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile/Tablet Card View */}
                <div className="d-lg-none">
                  {filteredEmployees.map((emp) => (
                    <div key={emp.id} className="card mb-2 shadow-sm">
                      <div className="card-body p-3">
                        <div className="d-flex align-items-start mb-2">
                          <img
                            src={emp.profileImage}
                            alt={emp.fullName}
                            style={{
                              width: '60px',
                              height: '60px',
                              borderRadius: '50%',
                              objectFit: 'cover',
                              marginRight: '12px'
                            }}
                          />
                          <div className="flex-grow-1">
                            <h6 className="mb-1">{emp.fullName}</h6>
                            <span className={`badge ${emp.isActive ? 'bg-success' : 'bg-danger'} mb-1`}>
                              {emp.isActive ? 'Active' : 'Inactive'}
                            </span>
                            <div className="small text-muted">
                              <div>ID: {emp.id}</div>
                              <div>{emp.gender} • {emp.dob}</div>
                              <div>{emp.state}</div>
                            </div>
                          </div>
                          <div className="form-check form-switch">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={emp.isActive}
                              onChange={() => handleToggleActive(emp.id)}
                            />
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-sm btn-outline-primary flex-fill"
                            onClick={() => {
                              setEditingEmployee(emp);
                              setShowForm(true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger flex-fill"
                            onClick={() => handleDeleteEmployee(emp.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onSave={handleSaveEmployee}
          onClose={() => {
            setShowForm(false);
            setEditingEmployee(null);
          }}
        />
      )}
    </div>
  );
}

// Main App Component
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Load Bootstrap CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css';
    document.head.appendChild(link);

    const auth = sessionStorage.getItem('isAuthenticated');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem('isAuthenticated', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('isAuthenticated');
  };

  return isAuthenticated ? (
    <Dashboard onLogout={handleLogout} />
  ) : (
    <LoginPage onLogin={handleLogin} />
  );
}