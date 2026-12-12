import { Routes, Route } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import AdminLayout from "./layouts/AdminLayout";

import Dashboard from "./pages/Dashboard";
import Medicines from "./pages/Medicines";
import Inventory from "./pages/Inventory";
import UploadExcel from "./pages/UploadExcel";
import Sales from "./pages/Sales";
import Reports from "./pages/Reports";
import Suppliers from "./pages/Suppliers";
import Customers from "./pages/Customers";
import Users from "./pages/Users";
import Expenses from "./pages/Expenses";
import DoctorDashboard from "./pages/DoctorDashboard";
import Appointments from "./pages/Appointments";
import NewAppointment from "./pages/NewAppointment"
import Consultations from "./pages/Consultations";
import NewConsultation from "./pages/NewConsultation"
import ConsultationDetails from "./pages/ConsultationDetails";
import HomeVisits from "./pages/HomeVisits";
import NewHomeVisit from "./pages/NewHomeVisit";
import ViewHomeVisit from "./pages/ViewHomeVisit";
import EditHomeVisit from "./pages/EditHomeVisit";
import HomeVisitConsultation from "./pages/HomeVisitConsultation";
import Prescriptions from "./pages/Prescriptions";
import Patients from "./pages/Patients";
import ReportsAnalytics from "./pages/ReportsAnalytics";

function DemoCustomerRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-info">Checking access...</div>
      </div>
    );
  }

  if (user?.database === "demo") {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-warning">
          Demo accounts cannot access the Customers page.
        </div>
      </div>
    );
  }

  return children;
}

export default function AdminRoutes() {
  return (
    <AdminLayout>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="medicines" element={<Medicines />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="upload" element={<UploadExcel />} />
        <Route path="sales" element={<Sales />} />
        <Route path="reports" element={<Reports />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="customers" element={<DemoCustomerRoute><Customers /></DemoCustomerRoute>} />
        <Route path="users" element={<Users />} />
        <Route path="expenses" element={<Expenses />} />
        <Route path="doctordashboard" element={<DoctorDashboard />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="new-appointment" element={<NewAppointment />} />
        <Route
          path="consultations"
          element={<Consultations />}
        />
        <Route path="new-consultation/:appointmentId" element={<NewConsultation />} />
        <Route path="new-consultation" element={<NewConsultation />} />
        <Route path="consultation-details/:consultationId" element={<ConsultationDetails />} />
        <Route
    path="home-visits"
    element={<HomeVisits />}
/>

<Route
    path="new-home-visit"
    element={<NewHomeVisit />}
/>
<Route
    path="view-home-visit/:id"
    element={<ViewHomeVisit />}
/>

<Route
    path="edit-home-visit/:id"
    element={<EditHomeVisit />}
/>

<Route
    path="home-visit-consultation/:id"
    element={<HomeVisitConsultation />}
/>
<Route
    path="prescriptions"
    element={<Prescriptions />}
/>
<Route path="patients" element={<Patients />} />
<Route
    path="reports-analytics"
    element={<ReportsAnalytics />}
/>
      </Routes>
    </AdminLayout>
  );
}