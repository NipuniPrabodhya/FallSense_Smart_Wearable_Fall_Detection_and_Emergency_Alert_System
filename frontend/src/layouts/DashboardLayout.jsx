import { Suspense, useEffect } from "react";

import {
    connectSocket,
    disconnectSocket,
} from "../services/socket";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageLoader from "../components/PageLoader";

export default function DashboardLayout() {
  useEffect(() => {
    connectSocket();

    return () => {
        disconnectSocket();
    };
}, []);

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <Header />

      <main className="dashboard-content">

        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>

      </main>

      <Footer />

    </div>
  );
}