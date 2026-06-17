import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const MainLayout = () => {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [darkMode]);

    const toggleTheme = () => {
        setDarkMode(!darkMode);
    };

    return (
        <div className={`d-flex flex-column min-vh-100 ${darkMode ? 'text-light' : 'text-dark'}`}>
            <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
            <main className="flex-grow-1">
                <Outlet />
            </main>
            <Footer darkMode={darkMode} />
        </div>
    );
};

export default MainLayout;
