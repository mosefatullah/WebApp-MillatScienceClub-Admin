import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import L from "./components/Layout";

import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Member from "./pages/Member";
import Events from "./pages/Events";
import Resources from "./pages/Resources";
import IDCard from "./pages/IDCard";
import Roles from "./pages/Roles";
import ManualAdd from "./pages/ManualAdd";

function App() {
 return (
  <>
   <BrowserRouter>
    <Routes>
     <Route index element={<Navigate to="/events" replace />} />
     <Route
      path="/admin"
      element={
       <L>
        <Admin />
       </L>
      }
     />
     <Route
      path="/events"
      element={
       <L>
        <Events />
       </L>
      }
     />
     <Route
      path="/members"
      element={
       <L>
        <Member />
       </L>
      }
     />
     <Route
      path="/member-roles"
      element={
       <L>
        <Roles />
       </L>
      }
     />
     <Route
        path="/members/manual-add"
        element={
         <L>
            <ManualAdd />
         </L>
        }/>
     <Route
      path="/id-card"
      element={
       <L>
        <IDCard />
       </L>
      }
     />
     <Route
      path="/resources"
      element={
       <L>
        <Resources />
       </L>
      }
     />
     <Route
      path="/login"
      element={
       <L>
        <Login />
       </L>
      }
     />
     <Route
      path="*"
      element={
       <div className="flex justify-center items-center min-h-screen text-center">
        <div>
         <h1 className="text-6xl font-bold">404</h1>
         <p className="text-2xl font-semibold">Page not found!</p>
        </div>
       </div>
      }
     />
    </Routes>
   </BrowserRouter>
  </>
 );
}

export default App;
