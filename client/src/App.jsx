import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify"
import { Home } from "./Pages/Home/Home";
import MainLayout from "./MainLayout/MainLayout";
import Register from "./Pages/Register/Register";
import Login from "./Pages/Login/Login";
import MusicPlayer from "./Pages/MusicPlayer/MusicPlayer";
import Playlist from "./Pages/Playlist/Playlist";


const App = () => {

    

    let routes = createBrowserRouter([
        {
            path: '/',
            element: <MainLayout />,
            children: [
                { index: true, element: <Home /> },
                { path: "register", element: <Register /> },
                { path: "login", element: <Login /> },
                { path: "music-player", element : <MusicPlayer/>},
                { path: "/:_id", element : <Playlist/>}
                
            ]
        }
    ]);

    return (
        <div>
            <ToastContainer theme="colored" />
            <RouterProvider router={routes} />
        </div>
    )
}

export default App;




