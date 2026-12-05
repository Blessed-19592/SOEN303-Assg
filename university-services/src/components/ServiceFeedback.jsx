import { useState } from "react";

const MAX_COMMENT_LENGTH = 300;

const initialForm = {
  serviceCategory: "",
  rating: "",
  comments: "",
  anonymous: false,
};

const serviceCategories = [
  "Registration",
  "Library",
  "ICT Services",
  "Finance Office",
  "Hostels and Accommodation",
  "Health Services",
  "Academic Advising",
];

const ratings = [1, 2, 3, 4, 5];

function ServiceFeedback() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.serviceCategory) {
      newErrors.serviceCategory = "Select a service category.";
    }
    if (!formData.rating) {
      newErrors.rating = "Choose a satisfaction rating from 1 to 5.";
    }
    if (formData.comments.trim().length < 10) {
      newErrors.comments = "Write at least 10 characters of feedback.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted({
        ...formData,
        rating: Number(formData.rating),
        comments: formData.comments.trim(),
      });
      setFormData(initialForm);
    }
  };

  const handleNewFeedback = () => {
    setSubmitted(null);
  };

  if (submitted) {
    return (
      <div className="form-card">
        <h2>Feedback Summary</h2>
        <p className="success-message">
          Thank you! Your feedback has been submitted successfully.
        </p>

        <dl className="summary-list">
          <dt>Service category</dt>
          <dd>{submitted.serviceCategory}</dd>
          <dt>Satisfaction rating</dt>
          <dd>{submitted.rating} / 5</dd>
          <dt>Comments</dt>
          <dd>{submitted.comments}</dd>
          <dt>Submitted as</dt>
          <dd>{submitted.anonymous ? "Anonymous" : "Student (identified)"}</dd>
        </dl>

        <button className="btn-primary" onClick={handleNewFeedback}>
          Submit More Feedback
        </button>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2>University Service Feedback</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="serviceCategory">Service category</label>
          <select
            id="serviceCategory"
            name="serviceCategory"
            value={formData.serviceCategory}
            onChange={handleChange}
          >
            <option value="">Select service</option>
            {serviceCategories.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.serviceCategory && (
            <span className="error">{errors.serviceCategory}</span>
          )}
        </div>

        <div className="form-group">
          <label>Satisfaction rating</label>
          <div className="rating-row">
            {ratings.map((n) => (
              <label key={n} className="radio-option">
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  checked={formData.rating === String(n)}
                  onChange={handleChange}
                />
                {n}
              </label>
            ))}
          </div>
          {errors.rating && <span className="error">{errors.rating}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="comments">Comments</label>
          <textarea
            id="comments"
            name="comments"
            rows="5"
            maxLength={MAX_COMMENT_LENGTH}
            value={formData.comments}
            onChange={handleChange}
          />
          <span
            className={`char-counter ${
              formData.comments.length >= MAX_COMMENT_LENGTH ? "limit" : ""
            }`}
          >
            {formData.comments.length} / {MAX_COMMENT_LENGTH} characters
          </span>
          {errors.comments && <span className="error">{errors.comments}</span>}
        </div>

        <label className="radio-option">
          <input
            type="checkbox"
            name="anonymous"
            checked={formData.anonymous}
            onChange={handleChange}
          />
          Submit anonymously
        </label>

        <button type="submit" className="btn-primary">
          Submit Feedback
        </button>
      </form>
    </div>
  );
}

export default ServiceFeedback;