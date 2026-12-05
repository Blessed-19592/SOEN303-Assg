import { useState } from "react";
import StudentRegistration from "./components/StudentRegistration";
import AppointmentBooking from "./components/AppointmentBooking";
import DocumentRequest from "./components/DocumentRequest";
import ICTSupport from "./components/ICTSupport";
import ServiceFeedback from "./components/ServiceFeedback";
import "./App.css";

const services = [
  {
    id: "registration",
    number: "01",
    menuLabel: "Registration",
    title: "Student Registration",
    description: "Register your student details and academic programme.",
  },
  {
    id: "appointments",
    number: "02",
    menuLabel: "Appointments",
    title: "Appointment Booking",
    description: "Schedule a meeting with a university department.",
  },
  {
    id: "documents",
    number: "03",
    menuLabel: "Documents",
    title: "Academic Documents",
    description: "Request transcripts and other academic letters.",
  },
  {
    id: "ict",
    number: "04",
    menuLabel: "ICT Support",
    title: "ICT Support",
    description: "Report LMS, portal, email and connectivity problems.",
  },
  {
    id: "feedback",
    number: "05",
    menuLabel: "Feedback",
    title: "Service Feedback",
    description: "Rate university services and share suggestions.",
  },
];

function App() {
  const [activeView, setActiveView] = useState("dashboard");

  const activeService = services.find((s) => s.id === activeView);

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">KSU</div>
        <div>
          <h1>KISII UNIVERSITY</h1>
          <p>Student Services Portal</p>
        </div>
      </header>

      <div className="app-body">
        <nav className="sidebar">
          <p className="sidebar-title">STUDENT SERVICES</p>

          <button
            className={`nav-item ${activeView === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveView("dashboard")}
          >
            <span className="nav-number">⌂</span> Dashboard
          </button>

          {services.map((service) => (
            <button
              key={service.id}
              className={`nav-item ${activeView === service.id ? "active" : ""}`}
              onClick={() => setActiveView(service.id)}
            >
              <span className="nav-number">{service.number}</span>
              {service.menuLabel}
            </button>
          ))}
        </nav>

        <main className="content">
          <p className="breadcrumb">
            Home / {activeService ? activeService.title : "Dashboard"}
          </p>

          {activeView === "dashboard" && (
            <>
              <section className="welcome">
                <h2>Welcome, Student!</h2>
                <p>Access your university services in one place.</p>
              </section>

              <h3 className="section-heading">Available Services</h3>

              <div className="card-grid">
                {services.map((service) => (
                  <button
                    key={service.id}
                    className="service-card"
                    onClick={() => setActiveView(service.id)}
                  >
                    <span className="card-number">{service.number}</span>
                    <span className="card-text">
                      <strong>{service.title}</strong>
                      <span>{service.description}</span>
                      <em>Access service →</em>
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {activeView !== "dashboard" && (
            <button
              className="back-link"
              onClick={() => setActiveView("dashboard")}
            >
              ← Back to Dashboard
            </button>
          )}

          {activeView === "registration" && <StudentRegistration />}
          {activeView === "appointments" && <AppointmentBooking />}
          {activeView === "documents" && <DocumentRequest />}
          {activeView === "ict" && <ICTSupport />}
          {activeView === "feedback" && <ServiceFeedback />}
        </main>
      </div>

      
    </div>
  );
}

export default App;