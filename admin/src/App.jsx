import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./components/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Collection from "./pages/Collection";
import Sales from "./pages/Sales";
import Inventory from "./pages/Inventory";
import Finance from "./pages/Finance";
import Vendor from "./pages/Vendor";
import Customers from "./pages/Customers";
import Manager from "./pages/Manager";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";




function OtherAdminPage({ title }) {
  return (
    <section className="dashboard-content">
      <p className="eyebrow">FARM ADMINISTRATION</p>
      <h1>{title}</h1>
      <p>Yeh section baad mein banaya ja sakta hai.</p>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin" replace />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="collection" element={<Collection />} />
          <Route path="sales" element={<Sales />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="finance" element={<Finance />} />
          <Route path="vendors" element={<Vendor />} />
        <Route path="customers" element={<Customers />} />
        <Route path="manager" element={<Manager />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
         
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
