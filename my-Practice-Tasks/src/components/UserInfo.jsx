import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

const UserInfo = () => {
    const { user } = useContext(UserContext);

    return (
        <div className="card bg-light mt-4">
            <div className="card-header">
                <h5 className="mb-0">👤 User Information</h5>
            </div>
            <div className="card-body">
                <div className="row g-3">
                    <div className="col-md-6">
                        <div className="p-3" style={{
                            background: 'rgba(102, 126, 234, 0.1)',
                            borderRadius: '12px',
                            border: '1px solid rgba(102, 126, 234, 0.2)'
                        }}>
                            <p className="mb-2" style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                                <strong>Name:</strong>
                            </p>
                            <p className="mb-0" style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                                {user.userName}
                            </p>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="p-3" style={{
                            background: 'rgba(118, 75, 162, 0.1)',
                            borderRadius: '12px',
                            border: '1px solid rgba(118, 75, 162, 0.2)'
                        }}>
                            <p className="mb-2" style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                                <strong>Email:</strong>
                            </p>
                            <p className="mb-0" style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                                {user.email}
                            </p>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="p-3" style={{
                            background: 'rgba(34, 197, 94, 0.1)',
                            borderRadius: '12px',
                            border: '1px solid rgba(34, 197, 94, 0.2)'
                        }}>
                            <p className="mb-2" style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                                <strong>Phone:</strong>
                            </p>
                            <p className="mb-0" style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                                {user.phoneNumber}
                            </p>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="p-3" style={{
                            background: 'rgba(245, 87, 108, 0.1)',
                            borderRadius: '12px',
                            border: '1px solid rgba(245, 87, 108, 0.2)'
                        }}>
                            <p className="mb-2" style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                                <strong>Status:</strong>
                            </p>
                            <p className="mb-0">
                                <span className="badge">✓ Active</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserInfo;