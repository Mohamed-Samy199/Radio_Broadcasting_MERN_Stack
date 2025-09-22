import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";


const MainLayout = () => {
  

  return (
    <div>
      <div>
        <Navbar/>
        <Outlet />
        <Footer/>
      </div>
    </div>
  );
};

export default MainLayout;
