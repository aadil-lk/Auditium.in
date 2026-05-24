import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                {children}
            </main>
        </div>
    );
};

export default Layout;