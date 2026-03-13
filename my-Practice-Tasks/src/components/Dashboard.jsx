import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import UserInfo from './UserInfo';

const Dashboard = () => {
    const { user, logout, theme, toggleTheme } = useContext(UserContext);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <h2>📊 Dashboard</h2>
                <button
                    className={`btn ${theme === 'light' ? 'btn-dark' : 'btn-light'}`}
                    onClick={toggleTheme}
                >
                    {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </button>
            </div>

            <div className="alert alert-success mb-4">
                <div className="d-flex align-items-center gap-3">
                    <span style={{ fontSize: '2rem' }}>🎉</span>
                    <div>
                        <h4 className="mb-1">Welcome, {user.userName}!</h4>
                        <p className="mb-0">You have successfully logged in to your dashboard.</p>
                    </div>
                </div>
            </div>

            <UserInfo />

            <div className="mt-4">
                <button
                    className="btn btn-danger w-100"
                    onClick={logout}
                >
                    🚪 Logout
                </button>
            </div>
        </div>
    );
};

export default Dashboard;