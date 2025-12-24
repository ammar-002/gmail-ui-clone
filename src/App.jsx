import React from "react";
import Navbar from "./components/shared/Navbar";
import Sidebar from "./components/Sidebar";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Body from "./components/Body";
import Inbox from "./components/Inbox";
import Mail from "./components/Mail";
import SendMail from "./SendMail";
import Login from "./components/Login";
import { useSelector } from "react-redux";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <Inbox />,
      },
      {
        path: "/mail/:id",
        element: <Mail />,
      },
    ],
  },
]);
const App = () => {
  const {User} = useSelector((store)=>store.appSlice)
  return (
    <div className="bg-[#F8FAFD] w-screen h-screen overflow-hidden  ">
      {!User? (
        <Login />
      ) : (
        <>
          <Navbar />
          <RouterProvider router={appRouter} />
          <div className="absolute w-[30%] bottom-4 right-40 z-10 shadow-lg ">
            <SendMail />
          </div>
        </>
      )}
    </div>
  );
};

export default App;
