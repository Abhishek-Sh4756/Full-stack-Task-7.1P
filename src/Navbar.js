import { Link, useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = () => {
    const auth = getAuth();
    signOut(auth)
      .then(() => {
        navigate("/login");
      })
      .catch((error) => {
        console.error("Sign-out error:", error);
      });
  };

  return (
    <nav className="navbar">
      <h2>DEV@Deakin</h2>
      <input type="text" placeholder="Search..." />
      <Link to="/post">Post</Link>
      <Link to="/pricing">Plans</Link>
      {!user ? (
        <Link to="/login">Login</Link>
      ) : (
        <button onClick={handleSignOut}>Sign Out</button>
      )}
    </nav>
  );
}

export default Navbar;