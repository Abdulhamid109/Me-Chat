import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import ChatPage from "../pages/ChatPage";
import GetstartedPage from "../pages/GetstartedPage";


const router = createBrowserRouter([
    {
        path:"/",
        element:<GetstartedPage/>
    },
    {
        path:"/login",
        element:<LoginPage/>
    },
    {
        path:"/chat",
        element:<ChatPage/>
    }
]);


export default router