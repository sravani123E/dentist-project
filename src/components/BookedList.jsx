import React from "react";

const BookedList = ({ booked }) => (
  <div className="booked-list-container">
    <h1 className="booked-list-title">Booked Appointments</h1>
    {booked.length === 0 ? (
      <div className="booked-list-empty">No appointments booked yet.</div>
    ) : (
      <ul className="booked-list-ul">
        {booked.map((item, idx) => (
          <li key={idx} className="booked-list-item">
            <div><b>Dentist:</b> {item.doctor.name} ({item.doctor.specialization})</div>
            <div><b>Patient:</b> {item.name} ({item.email})</div>
            <div><b>Date/Time:</b> {new Date(item.datetime).toLocaleString()}</div>
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default BookedList;
