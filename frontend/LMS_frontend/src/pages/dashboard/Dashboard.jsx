
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center">
        <h2>Library Management System</h2>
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
