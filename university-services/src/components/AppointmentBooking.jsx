import { useState } from "react";

const initialForm = {
  regNumber: "",
  department: "",
  date: "",
  time: "",
  purpose: "",
};

const departments = [
  "Registrar's Office",
  "Finance Office",
  "ICT Department",
  "Library",
  "Dean of Students",
  "Academic Advising",
  "Health Services",
];

// Today's date as YYYY-MM-DD in the user's LOCAL time zone.
// (toISOString() uses UTC, which can give the wrong day for users in Kenya.)
function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Current local time as HH:MM
function getNowTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function AppointmentBooking() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [appointment, setAppointment] = useState(null);

  const today = getToday();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!/^[A-Za-z0-9/-]{5,20}$/.test(formData.regNumber.trim())) {
      newErrors.regNumber =
        "Enter a valid registration number (5-20 letters, digits, / or -).";
    }

    if (!formData.department) {
      newErrors.department = "Select a department.";
    }

    if (!formData.date) {
      newErrors.date = "Choose an appointment date.";
    } else if (formData.date < today) {
      newErrors.date = "You cannot book an appointment in the past.";
    }

    if (!formData.time) {
      newErrors.time = "Choose an appointment time.";
    } else if (formData.time < "08:00" || formData.time > "17:00") {
      newErrors.time = "Choose a time between 08:00 and 17:00.";
    } else if (formData.date === today && formData.time <= getNowTime()) {
      newErrors.time = "That time has already passed today.";
    }

    if (formData.purpose.trim().length < 5) {
      newErrors.purpose = "Describe the purpose (at least 5 characters).";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setAppointment({
        ...formData,
        purpose: formData.purpose.trim(),
      });
      setFormData(initialForm);
    }
  };

  const handleNewBooking = () => {
    setAppointment(null);
  };

  if (appointment) {
    const prettyDate = new Date(
      `${appointment.date}T00:00:00`
    ).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    return (
      <div className="form-card">
        <h2>Appointment Booked</h2>
        <p className="success-message">
          Your appointment has been booked successfully.
        </p>

        <dl className="summary-list">
          <dt>Registration number</dt>
          <dd>{appointment.regNumber}</dd>
          <dt>Department</dt>
          <dd>{appointment.department}</dd>
          <dt>Date</dt>
          <dd>{prettyDate}</dd>
          <dt>Time</dt>
          <dd>{appointment.time}</dd>
          <dt>Purpose</dt>
          <dd>{appointment.purpose}</dd>
        </dl>

        <button className="btn-primary" onClick={handleNewBooking}>
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2>Appointment Booking</h2>

      <form onSubmit={handleSubmit} noValidate>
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
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">Select department</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          {errors.department && (
            <span className="error">{errors.department}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="date">Appointment date</label>
          <input
            type="date"
            id="date"
            name="date"
            min={today}
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <span className="error">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="time">Appointment time</label>
          <input
            type="time"
            id="time"
            name="time"
            min="08:00"
            max="17:00"
            value={formData.time}
            onChange={handleChange}
          />
          {errors.time && <span className="error">{errors.time}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="purpose">Purpose of appointment</label>
          <input
            type="text"
            id="purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
          />
          {errors.purpose && <span className="error">{errors.purpose}</span>}
        </div>

        <button type="submit" className="btn-primary">
          Book Appointment
        </button>
      </form>
    </div>
  );
}

export default AppointmentBooking;