import { createBrowserRouter } from "react-router-dom";
import MainOutlet from "./MainOutlet";
import AdminOutlet from "./AdminOutlet";

const route = createBrowserRouter([
    {
        path: "/",
        element: <MainOutlet />,
        errorElement : <div>Error Page</div>,
        children: [
            { index: true, element: <div>Hello From Main Page</div> },
            { path: "about", element: <div>About Page</div> },
            { path: "contact", element: <div>Contact Page</div> },
        ]
    },
    {
        path: "/admin",
        element: <AdminOutlet />,
        children: [
            { index: true, element: <div>Hello From Main Page</div> },
            { path: "about", element: <div>HEllo from Admin About Page</div> },
            { path: "contact", element: <div>Contact Page</div> },
        ]
    },
])

export default route