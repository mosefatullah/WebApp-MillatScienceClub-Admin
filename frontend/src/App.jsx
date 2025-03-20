import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./pages/Login";
import L from "./components/Layout";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<L></L>} />
          <Route path="/admin" element={<L></L>} />
          <Route path="/events" element={<L></L>} />
          <Route path="/members" element={<L></L>} />
          <Route path="/resources" element={<L></L>} />
          <Route
            path="/login"
            element={
              <L>
                <Login />
              </L>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
