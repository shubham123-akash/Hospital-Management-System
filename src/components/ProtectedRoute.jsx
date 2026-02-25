import React, { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";

const ProtectedRoute = () => {
  const [authState, setAuthState] = useState("checking"); 
  // "checking" | "authenticated" | "unauthenticated"

  const location = useLocation();

  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      try {
        const res = await axios.get(
          `${USER_API_END_POINT}/profile`,
          { withCredentials: true }
        );

        if (res?.data && isMounted) {
          setAuthState("authenticated");
        }
      } catch (error) {
        // 🔥 IMPORTANT: Only treat 401 as unauthenticated
        if (error?.response?.status === 401 && isMounted) {
          setAuthState("unauthenticated");
        } else {
          // For network delay / other issues, don't force logout
          setAuthState("authenticated");
        }
      }
    };

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  // 🔹 While checking
  if (authState === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-lg font-semibold text-gray-600">
          Verifying session...
        </div>
      </div>
    );
  }

  // 🔹 If not authenticated
  if (authState === "unauthenticated") {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // 🔹 If authenticated
  return <Outlet />;
};

export default ProtectedRoute;