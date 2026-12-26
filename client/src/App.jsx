
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Event from "./pages/Event";
import Events from "./pages/Events";
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/events" element={<Events />} />
  <Route path="/event/:id" element={<Event />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;
