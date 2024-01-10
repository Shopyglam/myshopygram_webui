"use client"

import React, { useState } from 'react';
import Inputs from './page';

const FormComponent = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (event: { preventDefault: () => void; }) => {
    event.preventDefault();
    console.log('Username:', username);
    console.log('Email:', email);
    
  };

  return (
    <div>
      <h1>Form Example</h1>
      <form onSubmit={handleSubmit}>
        <Inputs
          label="Username"
          name="username"
          value={username}
          onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setUsername(e.target.value)}
          placeholder="Enter your username"
        />

        <Inputs
          label="Email"
          name="email"
          value={email}
          onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormComponent;
