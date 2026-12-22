import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <Header />

      <main className="dashboard-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}