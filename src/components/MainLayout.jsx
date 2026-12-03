import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

function MainLayout({ cartCount }) {
  return(
    <div className="app">
      <Header cartCount={cartCount} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
export default MainLayout;