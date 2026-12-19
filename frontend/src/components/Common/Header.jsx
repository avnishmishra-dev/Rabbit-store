import Navbar from "./Navbar";
import Topbar from "../Layout/Topbar";

const Header = () => {
  return (
    <header className="border-b border-gray-300">
      {/* Topbar */}
      <Topbar />
      {/* Navbar */}
      <Navbar />
      {/* CartDrawer */}
    </header>
  );
};

export default Header;
