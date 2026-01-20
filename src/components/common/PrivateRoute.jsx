import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from './Loader';
import PrivateLayout from '../layout/PrivateLayout';

const PrivateRoute = ({ children }) => {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return <Loader />;
    }

    return isAuthenticated ? (
        <PrivateLayout>
            {children}
        </PrivateLayout>
    ) : <Navigate to="/login" replace />;
};

export default PrivateRoute;
