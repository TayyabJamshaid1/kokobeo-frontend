import React from "react";
import { RouteObject } from "react-router-dom";
import ProfessionalLayout from "../ProfessionalLayout";
import MySettings from "../components/MySettings";
import MyProfile from "../components/MyProfile";
import MyProfile1 from "../../user/components/MyProfile1";
import ProfessionalDashboard from "../../../pages/Main/professionalDashboard";

const ProfessionalRoutes: RouteObject[] = [
    {
        path: "/professionals",
        element: <ProfessionalLayout />,
        children: [
            { path: "", element: <ProfessionalDashboard /> },
            { path: "myprofile", element: <MyProfile /> },
            { path: "settings", element: <MySettings /> },
        ],
    },
];

export default ProfessionalRoutes;