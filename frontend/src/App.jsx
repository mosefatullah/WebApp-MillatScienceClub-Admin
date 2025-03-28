import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./pages/Login";
import L from "./components/Layout";
import Dash from "./pages/Dash";
import Member from "./pages/Member";
import Events from "./pages/Events";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            index
            element={
              <L>
                <Dash />
              </L>
            }
          />
          <Route path="/admin" element={<L></L>} />
          <Route path="/events" element={<L><Events /></L>} />
          <Route path="/members" element={<L><Member /></L>} />
          <Route path="/resources" element={<L></L>} />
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
