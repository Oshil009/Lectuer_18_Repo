import { useState } from 'react';
import { UserContext } from './UserContext';

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({
        userName: '',
        email: '',
        phoneNumber: '',
        password: '',
        isLoggedIn: false
    });

    const [theme, setTheme] = useState('light');

    const login = (userData) => {
        setUser({
            ...userData,
            isLoggedIn: true
        });
    };

    const logout = () => {
        setUser({
            userName: '',
            email: '',
            phoneNumber: '',
            password: '',
            isLoggedIn: false
        });
    };

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const value = {
        user,
        login,
        logout,
        theme,
        toggleTheme
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;