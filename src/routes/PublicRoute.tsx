import type React from "react"
import { useAppSelector } from "../store/hooks/useAppSelector";
import { Navigate, Outlet } from "react-router-dom";



export const PublicRoute: React.FC = () => {

  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (isAuthenticated)
    return <Navigate to='/dashboard' />

  return <Outlet />
}

