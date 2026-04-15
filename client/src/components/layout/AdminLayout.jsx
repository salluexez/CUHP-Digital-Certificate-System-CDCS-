import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../app/providers";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/events", label: "Events" },
  { to: "/admin/certificates/generate", label: "Generate" },
];

export function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="editorial-shell">
      <div className="mx-auto max-w-7xl px-5 py-6 md:px-8 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-[2rem] bg-surface-low px-6 py-8">
            <p className="text-xs uppercase tracking-[0.2em] text-on-surface-variant">
              CDCS Admin
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em]">
              Certificate Office
            </h1>
            <div className="mt-8 space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3 text-sm ${
                      isActive
                        ? "bg-surface-lowest text-primary"
                        : "text-on-surface-variant"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-12 rounded-3xl bg-surface-lowest p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-on-surface-variant">
                Signed in
              </p>
              <p className="mt-3 text-lg font-semibold">{admin?.name}</p>
              <p className="text-sm text-on-surface-variant">{admin?.email}</p>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate("/admin/login");
                }}
                className="mt-5 text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4"
              >
                Log out
              </button>
            </div>
          </aside>

          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
