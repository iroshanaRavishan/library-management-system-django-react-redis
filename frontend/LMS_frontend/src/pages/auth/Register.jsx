import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import AuthLayout from '../../layouts/AuthLayout';

const Register = () => {

  const { register } = useAuth();

  const [formData, setFormData] = useState({});

  return (
    <div>Register</div>
  );
};

export default Register;
