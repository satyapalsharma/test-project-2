import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return (
      <div>
        <h1>Welcome</h1>
        <p>You are not logged in.</p>
        <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Home</h1>
      <p>Welcome, {user.email}</p>
      {user.name && <p>Name: {user.name}</p>}
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Home;
