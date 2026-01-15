import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { UsersContext } from '../../Context/UsersContext.jsx'; 
const ProtectedRoute = ({ children }) => {
  const { user } = useContext(UsersContext);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;