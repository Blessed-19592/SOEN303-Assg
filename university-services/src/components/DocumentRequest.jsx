import { useState } from "react";

const COST_PER_COPY = 200;

const initialForm = {
  regNumber: "",
  documentType: "",
  copies: 1,
  collectionMethod: "",
};

const documentTypes = [
  "Academic transcript",
  "Recommendation letter",
  "Student status letter",
];

const collectionMethods = ["Physical", "Email"];

function DocumentRequest() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [request, setRequest] = useState(null);

  const copies = Number(formData.copies);
  const liveTotal = copies > 0 ? copies * COST_PER_COPY : 0;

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
    if (!formData.documentType) {
      newErrors.documentType = "Select a document type.";
    }
    if (!Number.isInteger(copies) || copies < 1 || copies > 10) {
      newErrors.copies = "Enter a whole number of copies between 1 and 10.";
    }
    if (!formData.collectionMethod) {
      newErrors.collectionMethod = "Select a collection method.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setRequest({
        ...formData,
        copies,
        total: copies * COST_PER_COPY,
      });
      setFormData(initialForm);
    }
  };

  const handleNewRequest = () => {
    setRequest(null);
  };

  if (request) {
    return (
      <div className="form-card">
        <h2>Document Request Submitted</h2>
        <p className="success-message">
          Your request has been recorded. Payment is simulated for this
          assignment.
        </p>

        <dl className="summary-list">
          <dt>Registration number</dt>
          <dd>{request.regNumber}</dd>
          <dt>Document</dt>
          <dd>{request.documentType}</dd>
          <dt>Number of copies</dt>
          <dd>{request.copies}</dd>
          <dt>Collection method</dt>
          <dd>{request.collectionMethod}</dd>
          <dt>Total cost</dt>
          <dd>
            KSh {request.copies} x {COST_PER_COPY} = KSh {request.total}
          </dd>
        </dl>

        <button className="btn-primary" onClick={handleNewRequest}>
          Request Another Document
        </button>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2>Academic Document Request</h2>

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
          <label>Select document</label>
          {documentTypes.map((type) => (
            <label key={type} className="radio-option">
              <input
                type="radio"
                name="documentType"
                value={type}
                checked={formData.documentType === type}
                onChange={handleChange}
              />
              {type}
            </label>
          ))}
          {errors.documentType && (
            <span className="error">{errors.documentType}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="copies">Number of copies</label>
          <input
            type="number"
            id="copies"
            name="copies"
            min="1"
            max="10"
            value={formData.copies}
            onChange={handleChange}
          />
          {errors.copies && <span className="error">{errors.copies}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="collectionMethod">Collection method</label>
          <select
            id="collectionMethod"
            name="collectionMethod"
            value={formData.collectionMethod}
            onChange={handleChange}
          >
            <option value="">Select method</option>
            {collectionMethods.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          {errors.collectionMethod && (
            <span className="error">{errors.collectionMethod}</span>
          )}
        </div>

        <p className="cost-preview">
          Estimated total: <strong>KSh {liveTotal}</strong>
        </p>

        <button type="submit" className="btn-primary">
          Request Document
        </button>
      </form>
    </div>
  );
}

export default DocumentRequest;