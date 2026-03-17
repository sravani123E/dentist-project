import React, { useState, useEffect } from "react";

const DoctorList = ({ onSelectDoctor }) => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/data/doctors.json")
      .then((res) => res.json())
      .then(setDoctors);
  }, []);

  const filtered = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="doctor-list-container">
      <h1 className="doctor-list-title">Find a Dentist</h1>
      <input
        className="doctor-list-search"
        type="text"
        placeholder="Search by name or specialization..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="doctor-list-grid">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className={`doctor-card${doc.available ? " available" : " unavailable"}`}
            onClick={() => onSelectDoctor(doc)}
          >
            <img
              src={doc.profileImage}
              alt={doc.name}
              className="doctor-card-img"
            />
            <div>
              <div className="doctor-card-name">{doc.name}</div>
              <div className="doctor-card-specialization">{doc.specialization}</div>
              <div className={doc.available ? "doctor-card-status-available" : "doctor-card-status-unavailable"}>
                {doc.available ? "Available" : "Unavailable"}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="doctor-list-empty">No dentists found.</div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
