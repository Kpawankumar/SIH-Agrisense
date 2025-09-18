import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export function Login() {
  const { setToken } = useAuth();
  const [value, setValue] = useState('');
  function submit(e) {
    e.preventDefault();
    setToken(value || 'demo-token');
  }
  return (
    <section>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Token" value={value} onChange={(e) => setValue(e.target.value)} />
        <button type="submit">Login</button>
      </form>
    </section>
  );
}


