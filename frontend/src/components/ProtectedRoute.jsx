import { Navigate, Outlet } from 'react-router-dom';
import {useAuth} from '../context/AuthContext';

export const ProtectedRoute=  ({children,requireOnboarded=true}) => {
    const {currentUser} = useAuth();

    if(!currentUser) {
        return <Navigate to="/auth" replace />
    }
    else if(requireOnboarded && !currentUser.onboarded) {
        return <Navigate to= "/onboarding" replace />
    }
    else {
        return children;
    }
}

export default ProtectedRoute;