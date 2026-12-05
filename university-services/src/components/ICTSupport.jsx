import { useState } from "react";

const initialForm = {
  email: "",
  category: "",
  priority: "",
  description: "",
};

const categories = ["LMS", "Student Portal", "Internet", "Email"];
const priorities = ["Low", "Medium", "High"];

function generateTicketRef() {
  const timePart = Date.now().toString(36).toUpperCase().slice(-5);
  const randomPart = Math.floor(100 + Math.random() * 900);
  return `ICT-${timePart}${randomPart}`;
}

function ICTSupport() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [ticket, setTicket] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!formData.category) {
      newErrors.category = "Select a problem category.";
    }
    if (!formData.priority) {
      newErrors.priority = "Select a priority level.";
    }
    if (formData.description.trim().length < 10) {
      newErrors.description =
        "Describe the problem in at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setTicket({
        ...formData,
        reference: generateTicketRef(),
        status: "Pending",
        createdAt: new Date().toLocaleString(),
      });
      setFormData(initialForm);
    }
  };

  const handleNewRequest = () => {
    setTicket(null);
  };

  if (ticket) {
    return (
      <div className="form-card">
        <h2>Support Ticket Created</h2>
        <p className="success-message">
          Your request has been logged. Keep your reference number for
          follow-up.
        </p>

        <dl className="summary-list">
          <dt>Reference number</dt>
          <dd>{ticket.reference}</dd>
          <dt>Status</dt>
          <dd>
            <span className="status-badge">{ticket.status}</span>
          </dd>
          <dt>Student email</dt>
          <dd>{ticket.email}</dd>
          <dt>Problem category</dt>
          <dd>{ticket.category}</dd>
          <dt>Priority</dt>
          <dd>
            <span className={`priority-badge priority-${ticket.priority.toLowerCase()}`}>
              {ticket.priority}
            </span>
          </dd>
          <dt>Description</dt>
          <dd>{ticket.description}</dd>
          <dt>Submitted</dt>
          <dd>{ticket.createdAt}</dd>
        </dl>

        <button className="btn-primary" onClick={handleNewRequest}>
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2>ICT Support Request</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email">Student email</label>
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
          <label htmlFor="category">Problem category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select problem</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.category && <span className="error">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority level</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="">Select priority</option>
            {priorities.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errors.priority && <span className="error">{errors.priority}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Problem description</label>
          <textarea
            id="description"
            name="description"
            rows="5"
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && (
            <span className="error">{errors.description}</span>
          )}
        </div>

        <button type="submit" className="btn-primary">
          Submit Support Request
        </button>
      </form>
    </div>
  );
}

export default ICTSupport;