import { useContext } from 'react';
import { UserContext } from './context/UserContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const { user, theme } = useContext(UserContext);

  return (
    <div className={`app-container ${theme}`}>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg">
              <div className="card-body">
                {user.isLoggedIn ? <Dashboard /> : <Login />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;