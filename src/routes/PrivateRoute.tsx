import { Navigate, Outlet } from "react-router-dom"
import { useAppSelector } from "../store/hooks/useAppSelector"


interface PrivateRouteProps {
  allowRoles?: string[]
}


export const PrivateRoute: React.FC<PrivateRouteProps> = ({ allowRoles }) => {

  const { isAuthenticated, user } = useAppSelector((state) => state.auth)

  if (!isAuthenticated) {
    return <Navigate to='/login' replace />

  }

  if (allowRoles && user && !allowRoles.includes(user.role)) {
    return <Navigate to='/unauthorized' replace />

  }

  return <Outlet />

}

