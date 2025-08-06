import { useDispatch } from 'react-redux';
import { addUser } from '../Redux/newSubscriberSlice.js'
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const UserForm = () => {
  const [name, setName] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(addUser({ id: uuidv4(), name }));
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-4">
      <input
        className="border p-2 rounded w-full"
        type="text"
        placeholder="Enter user name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700" type="submit">
        Add User
      </button>
    </form>
  );
};

export default UserForm;import React from "react";
