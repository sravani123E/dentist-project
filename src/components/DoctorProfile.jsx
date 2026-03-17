import React from "react";

const DoctorProfile = ({ doctor, onBack, onBook }) => {
  if (!doctor) return null;
  return (
    <div className="doctor-profile-container">
      <button className="doctor-profile-back" onClick={onBack}>&larr; Back to dentists</button>
      <div className="doctor-profile-card">
        <img
          src={doctor.profileImage}
          alt={doctor.name}
          className="doctor-profile-img"
        />
        <h2 className="doctor-profile-name">{doctor.name}</h2>
        <div className="doctor-profile-specialization">{doctor.specialization}</div>
        <div className={doctor.available ? "doctor-profile-status-available" : "doctor-profile-status-unavailable"}>
          {doctor.available ? "Available" : "Unavailable"}
        </div>
        <p className="doctor-profile-bio">{doctor.bio}</p>
        {doctor.available && (
          <button
            className="doctor-profile-book-btn"
            onClick={onBook}
          >
            Book Appointment
          </button>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;
