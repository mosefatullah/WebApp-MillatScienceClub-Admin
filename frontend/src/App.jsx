import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<></>} />
          <Route
            path="/login"
            element={
              <>
                <Navbar />
                <Login />
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
