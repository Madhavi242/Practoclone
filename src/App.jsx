import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// --- 1. Base & Auth Pages ---
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

// --- 2. Dashboards ---
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminPanel from "./pages/AdminPanel";

// --- 3. Patient Feature Pages ---
import FindDoctors from "./pages/FindDoctors";
import Medicines from "./pages/Medicines";
import LabTests from "./pages/LabTests";
import VideoConsult from "./pages/VideoConsult";
import HealthVault from "./pages/HealthVault";
import HealthFeed from "./pages/HealthFeed";

// --- 4. Appointments & Medical Services ---
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import AskQuestion from "./pages/AskQuestion";
import OrderMedicine from "./pages/OrderMedicine";
import HealthCheckup from "./pages/HealthCheckup";

// --- 5. Components ---
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= PATIENT PROTECTED ROUTES ================= */}
        <Route
          path="/patient-dashboard"
          element={
            <ProtectedRoute>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        {/* Dashboard Cards Links */}
        <Route
          path="/find-doctors"
          element={
            <ProtectedRoute>
              <FindDoctors />
            </ProtectedRoute>
          }
        />
        <Route
          path="/medicines"
          element={
            <ProtectedRoute>
              <Medicines />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lab-tests"
          element={
            <ProtectedRoute>
              <LabTests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/video-consult"
          element={
            <ProtectedRoute>
              <VideoConsult />
            </ProtectedRoute>
          }
        />
        <Route
          path="/health-vault"
          element={
            <ProtectedRoute>
              <HealthVault />
            </ProtectedRoute>
          }
        />
        <Route
          path="/health-feed"
          element={
            <ProtectedRoute>
              <HealthFeed />
            </ProtectedRoute>
          }
        />

        {/* Medical & Appointment Services */}
        <Route
          path="/doctors"
          element={
            <ProtectedRoute>
              <Doctors />
            </ProtectedRoute>
          }
        />
        <Route
          path="/book/:id"
          element={
            <ProtectedRoute>
              <BookAppointment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-appointments"
          element={
            <ProtectedRoute>
              <MyAppointments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ask-question"
          element={
            <ProtectedRoute>
              <AskQuestion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-medicine"
          element={
            <ProtectedRoute>
              <OrderMedicine />
            </ProtectedRoute>
          }
        />
        <Route
          path="/health-checkup"
          element={
            <ProtectedRoute>
              <HealthCheckup />
            </ProtectedRoute>
          }
        />

        {/* User Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* ================= DOCTOR & ADMIN ROUTES ================= */}
        <Route
          path="/doctor-dashboard"
          element={
            <ProtectedRoute>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;