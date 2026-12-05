import { useState } from "react";

const initialForm = {
  fullName: "",
  regNumber: "",
  email: "",
  programme: "",
  year: "",
};

const programmes = [
  "BSc Software Engineering",
  "BSc Computer Science",
  "BSc Information Technology",
  "BSc Business Information Technology",
  "Bachelor of Education (Science)",
  "Bachelor of Commerce",
];

const years = ["Year 1", "Year 2", "Year 3", "Year 4"];

function StudentRegistration() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [summary, setSummary] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setConfirmed(false);
  };

  const validate = () => {
    const newErrors = {};

    if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Enter your full name (at least 3 characters).";
    }

    if (!/^[A-Za-z0-9/-]{5,20}$/.test(formData.regNumber.trim())) {
      newErrors.regNumber =
        "Enter a valid registration number (5-20 letters, digits, / or -).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.programme) {
      newErrors.programme = "Select your programme.";
    }

    if (!formData.year) {
      newErrors.year = "Select your year of study.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSummary(formData);
    }
  };

  const handleConfirm = () => {
    setFormData(initialForm);
    setSummary(null);
    setConfirmed(true);
  };

  const handleEdit = () => {
    setSummary(null);
  };

  if (summary) {
    return (
      <div className="form-card">
        <h2>Registration Summary</h2>
        <dl className="summary-list">
          <dt>Full name</dt>
          <dd>{summary.fullName}</dd>
          <dt>Registration number</dt>
          <dd>{summary.regNumber}</dd>
          <dt>Email address</dt>
          <dd>{summary.email}</dd>
          <dt>Programme</dt>
          <dd>{summary.programme}</dd>
          <dt>Year of study</dt>
          <dd>{summary.year}</dd>
        </dl>
        <div className="button-row">
          <button className="btn-primary" onClick={handleConfirm}>
            Confirm Registration
          </button>
          <button className="btn-secondary" onClick={handleEdit}>
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2>Student Registration</h2>

      {confirmed && (
        <p className="success-message">
          Registration confirmed successfully. The form has been reset.
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="fullName">Full name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <span className="error">{errors.fullName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="regNumber">Registration number</label>
          <input
            type="text"
            id="regNumber"
            name="regNumber"
            value={formData.regNumber}
            onChange={handleChange}
          />
          {errors.regNumber && (
            <span className="error">{errors.regNumber}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="programme">Programme</label>
          <select
            id="programme"
            name="programme"
            value={formData.programme}
            onChange={handleChange}
          >
            <option value="">Select programme</option>
            {programmes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errors.programme && (
            <span className="error">{errors.programme}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="year">Year of study</label>
          <select
            id="year"
            name="year"
            value={formData.year}
            onChange={handleChange}
          >
            <option value="">Select year</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          {errors.year && <span className="error">{errors.year}</span>}
        </div>

        <button type="submit" className="btn-primary">
          Register Student
        </button>
      </form>
    </div>
  );
}

export default StudentRegistration;