import { useState } from 'react';
import AuthLayout from '../../layouts/AuthLayout';

const Login = () => {

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to access your library account."
    >
      <form className="auth-form">
      </form>
    </AuthLayout>
  );
};

export default Login;
