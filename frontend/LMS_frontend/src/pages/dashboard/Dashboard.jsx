
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container py-5">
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
