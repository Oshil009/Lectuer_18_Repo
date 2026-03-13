import { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';

const Login = () => {
    const { login } = useContext(UserContext);
    const [formData, setFormData] = useState({
        userName: '',
        email: '',
        phoneNumber: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        login(formData);
    };

    return (
        <div>
            <div className="text-center mb-4">
                <div style={{
                    fontSize: '3rem',
                    marginBottom: '10px',
                    animation: 'bounce 2s infinite'
                }}>
                    🔐
                </div>
                <h2>Welcome Back</h2>
                <p className="text-muted">Sign in to access your dashboard</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">👤 User Name</label>
                    <input
                        type="text"
                        className="form-control"
                        name="userName"
                        value={formData.userName}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">📧 Email</label>
                    <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">📱 Phone Number</label>
                    <input
                        type="tel"
                        className="form-control"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">🔑 Password</label>
                    <input
                        type="password"
                        className="form-control"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary w-100 mt-3">
                    ✨ Login to Dashboard
                </button>
            </form>
        </div>
    );
};

export default Login;