import type { ReactNode } from "react";
import Navbar from "./Navbar.js";
import Sidebar from "./Sidebar.js";

const Layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="app-shell">
            <Sidebar />
            <div className="app-main">
                <Navbar />
                <main className="app-content">{children}</main>
            </div>
        </div>
    );
};

export default Layout;
