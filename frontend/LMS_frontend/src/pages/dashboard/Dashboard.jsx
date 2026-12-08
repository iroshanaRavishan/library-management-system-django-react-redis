
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2>Library Management System</h2>

          <p className="text-secondary">
            Welcome, {user?.full_name}
          </p>
        </div>

        <button
          className="btn btn-outline-danger"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <hr />

      <h4>Dashboard</h4>

      <p>
        You have successfully logged in.
      </p>

      <p>
        Account Role: <strong>{user?.role}</strong>
      </p>
    </div>
  );
};

export default Dashboard;
