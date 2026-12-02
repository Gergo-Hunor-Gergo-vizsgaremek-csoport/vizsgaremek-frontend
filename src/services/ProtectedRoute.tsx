import {Navigate, Outlet, useLocation, useNavigate} from "react-router";
import {useLogin} from "./LoginContext.tsx";

export const ProtectedRoute = () => {
    const {user,isLoading}  = useLogin();
    const location = useLocation();


    //Redirect to login if not logged in
    if (isLoading)
    {
        return <div>...</div>
    }

    if (!user) {
        return <Navigate to="/login" state={{from: location}} replace={true} />;
    }

    return<Outlet />
}