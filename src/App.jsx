import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth/AuthContext.jsx';
import Layout from './components/Layout.jsx';
import RequireRole from './components/RequireRole.jsx';
import { NAV_ITEMS, firstPathFor } from './config/navigation.js';

import Login from './pages/Login/Login.jsx';
import ResidentForm from './pages/ResidentForm/ResidentForm.jsx';
import Education from './pages/Education/Education.jsx';
import Incidents from './pages/Incidents/Incidents.jsx';
import SocialFollowUp from './pages/SocialFollowUp/SocialFollowUp.jsx';
import Reports from './pages/Reports/Reports.jsx';
import Admin from './pages/Admin/Admin.jsx';
import AuditLog from './pages/AuditLog/AuditLog.jsx';

const PAGES = {
  residentForm: ResidentForm,
  education: Education,
  incidents: Incidents,
  social: SocialFollowUp,
  reports: Reports,
  admin: Admin,
  audit: AuditLog,
};

export default function App() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  const home = firstPathFor(user.role);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to={home} replace />} />
        {NAV_ITEMS.map((item) => {
          const Page = PAGES[item.key];
          return (
            <Route
              key={item.path}
              path={item.path}
              element={
                <RequireRole roles={item.roles}>
                  <Page />
                </RequireRole>
              }
            />
          );
        })}
        <Route path="*" element={<Navigate to={home} replace />} />
      </Route>
    </Routes>
  );
}
