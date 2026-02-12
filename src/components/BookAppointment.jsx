import React, { useState } from "react";

const BookAppointment = ({ doctor, onBack, onConfirm }) => {
  const [form, setForm] = useState({ name: "", email: "", datetime: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.datetime) {
      setError("All fields are required.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      setError("Invalid email address.");
      return;
    }
    onConfirm(form);
    // clear form after confirm
    setForm({ name: '', email: '', datetime: '' });
  };

  return (
    <div className="book-appointment-container">
      <button className="book-appointment-back" onClick={onBack}>&larr; Back</button>
      <div className="book-appointment-card">
        <h2 className="book-appointment-title">Book Appointment with {doctor.name}</h2>
        <form onSubmit={handleSubmit} className="book-appointment-form">
          <input
            className="book-appointment-input"
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            className="book-appointment-input"
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            className="book-appointment-input"
            type="datetime-local"
            name="datetime"
            value={form.datetime}
            onChange={handleChange}
          />
          {error && <div className="book-appointment-error">{error}</div>}
          <button
            type="submit"
            className="book-appointment-btn"
          >
            Confirm Appointment
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;
