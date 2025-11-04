import { Navigate } from "react-router-dom";

// A Higher-Order Component that protects a route by checking authentication.
const AuthRouteProtection = (WrappedComponent) => {
    const ProtectedComponent = (props) => {
        const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";
        if (!isAuthenticated) {
          return <Navigate to="/" replace />;
        }
        //Passes props down with {...props} to preserve original behavior.
        return <WrappedComponent {...props} />;
      };
    return ProtectedComponent;
  };
  
  export default AuthRouteProtection;
  