import React from 'react'
import './index.css'
import NavBar from './ReduxDemo/NavBar'
import UserForm from './ReduxDemo/UserForm';
import UserList from './ReduxDemo/UserList';


function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <UserForm />
      <UserList />
    </div>
  );
}

export default App;
