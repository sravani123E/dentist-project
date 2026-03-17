import React, { useState, useEffect } from "react";
import DoctorList from "./components/DoctorList";
import DoctorProfile from "./components/DoctorProfile";
import BookAppointment from "./components/BookAppointment";
import Navbar from "./components/Navbar";
import BookedList from "./components/BookedList";
import Login from "./components/Login";
import "./index.css";

function App() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [booking, setBooking] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [page, setPage] = useState("home");
  const [booked, setBooked] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setBooking(false);
    setConfirmation(null);
    setPage("home");
  };

  const handleBack = () => {
    if (booking) setBooking(false);
    else setSelectedDoctor(null);
    setConfirmation(null);
  };

  const handleBook = () => {
    setBooking(true);
    setConfirmation(null);
  };


  const handleConfirm = (form) => {
    const newBooking = { ...form, doctor: selectedDoctor };
    setConfirmation(newBooking);
    setBooked((prev) => [...prev, newBooking]);
    setBooking(false);
    setTimeout(() => {
      window.alert('Appointment successfully booked!');
    }, 100);
  };

  // load persisted state
  useEffect(() => {
    try {
      const stored = localStorage.getItem('bookedAppointments');
      if (stored) setBooked(JSON.parse(stored));
    } catch (e) {
      // ignore
    }
    try {
      const auth = localStorage.getItem('isLoggedIn');
      if (auth === 'true') setIsLoggedIn(true);
    } catch (e) {}
  }, []);

  // persist booked appointments
  useEffect(() => {
    try {
      localStorage.setItem('bookedAppointments', JSON.stringify(booked));
    } catch (e) {}
  }, [booked]);

  const handleLogin = (opts) => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
    if (opts && opts.redirect) setPage(opts.redirect);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onNavigate={setPage} currentPage={page} isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      {!isLoggedIn ? (
        <div className="app-bg"><Login onLogin={handleLogin} /></div>
      ) : (
        <>
          {page === "home" && !selectedDoctor && !booking && !confirmation && (
            <DoctorList onSelectDoctor={handleSelectDoctor} />
          )}
          {page === "home" && selectedDoctor && !booking && !confirmation && (
            <DoctorProfile
              doctor={selectedDoctor}
              onBack={handleBack}
              onBook={handleBook}
            />
          )}
          {page === "home" && selectedDoctor && booking && (
            <BookAppointment
              doctor={selectedDoctor}
              onBack={handleBack}
              onConfirm={handleConfirm}
            />
          )}
          {page === "home" && confirmation && (
            <div className="max-w-md mx-auto p-4 mt-10 bg-white rounded shadow text-center">
              <h2 className="text-xl font-bold mb-2 text-green-600">Appointment Confirmed!</h2>
              <p className="mb-2">Thank you, {confirmation.name}.</p>
              <p className="mb-2">Your appointment with <b>{confirmation.doctor.name}</b> is booked for:</p>
              <p className="font-semibold">{new Date(confirmation.datetime).toLocaleString()}</p>
              <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={() => { setSelectedDoctor(null); setConfirmation(null); }}>Book Another</button>
            </div>
          )}
          {page === "booked" && (
            <BookedList booked={booked} />
          )}
          {page === "about" && (
            <div className="max-w-xl mx-auto p-8 bg-white rounded shadow mt-10 text-left">
              <h2 className="text-2xl font-bold mb-4">About HealthCare</h2>
              <p className="mb-4">HealthCare is a lightweight appointment booking demo focused on making it fast and simple for patients to find and book time with qualified dentists. It demonstrates a small, accessible UI that could be extended into a production workflow.</p>
              <h3 className="font-semibold">What this app provides</h3>
              <ul style={{marginTop:8, marginBottom:12}}>
                <li>Searchable dentist directory with profiles</li>
                <li>Simple booking flow with client-side validation</li>
                <li>Local persistence of booked appointments</li>
                <li>Responsive, accessible UI with modern visual design</li>
              </ul>
              <p>Built as a starting point — you can add authentication, backend APIs, calendar integrations, and notifications. The app is intentionally minimal so you can extend it quickly.</p>
            </div>
          )}
          {page === "contact" && (
            <div className="max-w-xl mx-auto p-8 bg-white rounded shadow mt-10 text-left">
              <h2 className="text-2xl font-bold mb-4">Contact</h2>
              <p className="mb-3">If you have feedback, want to contribute, or need help adapting this for production, reach out:</p>
              <p><b>Email:</b> <a href="mailto:info@healthcare.com">info@healthcare.com</a></p>
              <p><b>Support:</b> For feature requests or bugs, open an issue in the repository.</p>
              <div style={{marginTop:12}}>
                <strong>Quick tips</strong>
                <ul style={{marginTop:8}}>
                  <li>For deployments, add server-side booking storage and validation.</li>
                  <li>Enable secure authentication and rate-limiting for public apps.</li>
                </ul>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
