
import React from "react";
import {
  isRouteErrorResponse,
  useLocation,
  useNavigate,
  useRouteError,
} from "react-router-dom";
import "./App.css";

const ErrorPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const routeError = useRouteError();
  const routeErrorMessage = isRouteErrorResponse(routeError)
    ? routeError.statusText
    : routeError instanceof Error
      ? routeError.message
      : "";
  const message =
    location.state?.message || routeErrorMessage || "Something went wrong";

  return (
    <div className="error-page">
      <img src="/icons/error.png" alt="Error" width="150" />
      <h1>Oops!</h1>
      <p>{message}</p>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
};

export default ErrorPage;
