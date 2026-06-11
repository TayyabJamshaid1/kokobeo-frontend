import React from "react";
import { RouteObject } from "react-router-dom";
import ClientProfileSettings from "../components/ClientProfileSettings";
import PostJobPage from "../components/PostaJob";
import ClientLayout from "../ClientLayout";
import ClientProfile from "../components/ClientProfile1";
import ClientDashboard from "../../../pages/Main/client";

const ClientRoutes: RouteObject[] = [
    {
        path: "/clients",
        element: <ClientLayout />,
        children: [
            { path: "", element: <ClientDashboard /> },
            { path: "profilesettings", element: <ClientProfileSettings /> },
            { path: "postajob", element: <PostJobPage /> },
            { path: "profile", element: <ClientProfile /> },
        ],
    },
];

export default ClientRoutes;