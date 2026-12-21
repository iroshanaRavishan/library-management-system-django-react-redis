import { useState } from 'react';
import AuthLayout from '../../layouts/AuthLayout';

const Login = () => {

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to access your library account."
    >
      <form className="auth-form">
        <div >
          Email Address
        </div>
      </form>

      <div className="auth-footer">
        Don't have an account?{' '}
        <Link to="/register">
          Create an account
        </Link>
      </div>

    </AuthLayout>
  );
};

export default Login;
