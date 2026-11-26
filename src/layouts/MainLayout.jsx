import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

export default function MainLayout() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="layout__body">
        <Header />

        <main className="layout__main">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
