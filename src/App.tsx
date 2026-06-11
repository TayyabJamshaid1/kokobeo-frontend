import React, { useEffect } from "react";
import "./App.scss";
import "primereact/resources/themes/md-light-indigo/theme.css";
// import "primereact/resources/themes/md-dark-indigo/theme.css";
import AppRoutes from "./modules/navigation/AppRoute";
import { useDispatch } from "react-redux";
import { rehydrateUser } from "./redux/Slices/authSlice";
import { ToastContainer } from "react-toastify";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { PrimeReactProvider } from "primereact/api";
import "primereact/resources/themes/saga-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(rehydrateUser());
    }, [dispatch]);

    return (
        <>
            <PrimeReactProvider>
                <AppRoutes />
            </PrimeReactProvider>
            <ToastContainer position="top-right" autoClose={3000} />
        </>
    );
}

export default App;
