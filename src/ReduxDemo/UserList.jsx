import React from "react";
import { useSelector, useDispatch } from 'react-redux';
import { deleteUser, editUser } from '../Redux/newSubscriberSlice.js';
import { useState } from 'react';

const UserList = () => {
  const users = useSelector((state) => state.newSubscriber.users);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [newName, setNewName] = useState('');

  const handleEdit = (user) => {
    setEditId(user.id);
    setNewName(user.name);
  };

  const handleSave = (id) => {
    dispatch(editUser({ id, name: newName }));
    setEditId(null);
    setNewName('');
  };

  return (
    <ul className="p-4 space-y-2">
      {users.map((user) => (
        <li
          key={user.id}
          className="flex justify-between items-center bg-gray-100 p-2 rounded hover:bg-gray-200 transition-all"
        >
          {editId === user.id ? (
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="border px-2 py-1 rounded mr-2 w-full"
            />
          ) : (
            <span className="text-lg">{user.name}</span>
          )}

          <div className="space-x-2">
            {editId === user.id ? (
              <button
                onClick={() => handleSave(user.id)}
                className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => handleEdit(user)}
                className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
              >
                Edit
              </button>
            )}
            <button
              onClick={() => dispatch(deleteUser(user.id))}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default UserList;