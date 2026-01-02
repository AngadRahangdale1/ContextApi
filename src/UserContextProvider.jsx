import React from 'react';
import UserContext from './UserContext';
// children=>it is a special prop that allows us to pass components as data to other components
const UserContextProvider = ({children}) => {
    const [user, setUser] = React.useState(null)
    return (
        <UserContext.Provider value={{user, setUser}}>
        {children}
        </UserContext.Provider>
    );
}

export default UserContextProvider;