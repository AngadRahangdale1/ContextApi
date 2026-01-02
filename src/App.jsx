import React, { Profiler } from 'react'
import UserContextProvider from './UserContextProvider';
import UserContext from './UserContext';
import Login from './components/Login';
import Profile from './components/Profile';

function App() {
  return (
    <UserContextProvider>
      <h1>Context API Example</h1>
      <Login />
      <Profile /> 
    </UserContextProvider>
  )
}

export default App





