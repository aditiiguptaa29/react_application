import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './components/Dashboard';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from './store/slices/authSlices';
import { Button } from './components/ui/Button';

export default function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoggedIn = useSelector((s) => s.auth.isLoggedIn);
  const user = useSelector((s) => s.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-lg font-semibold">Personal Task Manager</Link>
          <div className="flex items-center gap-3">
            {isLoggedIn && (
              <>
                <div className="text-sm text-slate-600">Hi, {user?.username}</div>
                <Button className="bg-red-500 text-white" onClick={handleLogout}>Logout</Button>
              </>
            )}
            {!isLoggedIn && <Link to="/login"><Button className="bg-blue-600 text-white">Login</Button></Link>}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<HomeLanding />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<ProtectedRoute />}>
            <Route index element={<Dashboard />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function HomeLanding() {
  return (
    <div className="mt-12 text-center">
      <h1 className="text-3xl font-bold">Welcome to Personal Task Manager</h1>
      <p className="mt-4 text-slate-600">Login to manage your tasks.</p>
    </div>
  );
}

function NotFound() {
  return (
    <div className="mt-12 text-center">
      <h2 className="text-2xl font-semibold">404 — Not found</h2>
      <p className="mt-2 text-slate-600">The page you're looking for doesn't exist.</p>
    </div>
  );
}
