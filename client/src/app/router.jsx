import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import App from "../App";
import { useAuth } from "./providers";
import { AdminLayout } from "../components/layout/AdminLayout";
import { HomePage } from "../features/home/HomePage";
import { LoginPage } from "../features/auth/LoginPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { EventsPage } from "../features/events/EventsPage";
import { GenerateCertificatesPage } from "../features/certificates/GenerateCertificatesPage";
import { VerifyPage } from "../features/verification/VerifyPage";

function ProtectedRoute() {
  const { admin, loading } = useAuth();

  if (loading) {
    return <div className="p-10 text-sm text-on-surface-variant">Loading session...</div>;
  }

  return admin ? <Outlet /> : <Navigate replace to="/admin/login" />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "verify", element: <VerifyPage /> },
      { path: "admin/login", element: <LoginPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "admin",
            element: <AdminLayout />,
            children: [
              { path: "dashboard", element: <DashboardPage /> },
              { path: "events", element: <EventsPage /> },
              { path: "certificates/generate", element: <GenerateCertificatesPage /> },
              { index: true, element: <Navigate replace to="/admin/dashboard" /> },
            ],
          },
        ],
      },
    ],
  },
]);
