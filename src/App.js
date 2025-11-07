import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import Home from "./Home";
import Post from "./Post";
import Pricing from "./Pricing";
import Payment from "./Payment";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/home" element={<Home />} />
        <Route path="/post" element={<Post />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/payment" element={<Payment />} />
        
      </Routes>
    </>
  );
}

export default App;
