import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', bio: '' });

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:8000/api/v1/register', form);
    alert('Registered! Now login.');
    navigate('/login');
    //http://localhost:8000/api/v1/users
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
        <textarea placeholder="Bio" onChange={e => setForm({ ...form, bio: e.target.value })} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
