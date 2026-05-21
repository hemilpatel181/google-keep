import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const MainLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        if (window.innerWidth < 550) return;
        setSidebarOpen(!sidebarOpen);
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 550) setSidebarOpen(false);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="bg-[#f1f3f4] min-h-screen">
            <Header toggleSidebar={toggleSidebar} />
            <Sidebar open={sidebarOpen} />
            <div className={`pt-20 sm:px-4 transition-all ${sidebarOpen ? "ml-64" : "ml-20"}`}>
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;
