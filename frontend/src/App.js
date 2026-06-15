import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Builder from "./pages/Builder";
import Templates from "./pages/Templates";
import AIAssistant from "./pages/AIAssistant";
import Navbar from "./components/Navbar";
import Pricing from "./pages/Pricing";
import Payment from "./pages/Payment";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/ai" element={<AIAssistant />} />

        {/* 🔥 FIXED - INSIDE ROUTES */}
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
    </Router>
  );
}

export default App;