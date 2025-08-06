import React from "react";
import { useSelector } from 'react-redux';

const NavBar = () => {
  const users = useSelector((state) => state.newSubscriber.users);
  return (
    <nav className="bg-blue-600 text-white p-4">
      <h1 className="text-xl font-semibold">Total Users: {users.length}</h1>
    </nav>
  );
};

export default NavBar;
