import { useContext } from "react";
import { Navigate } from "react-router-dom";
import "../styles/Home.css";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import Hero from "../components/Hero";
import Guide from "../components/Guide";
import Technologies from "../components/Technologies";
import Instructor from "../components/Instructor";
import { Context } from "../context/Context";

// Protected page: only signed-in users can see it
const Home = () => {
  const { isAuthenticated, authLoading } = useContext(Context);

  if (authLoading) {
    return (
      <div className="page-loader">
        <span className="spinner" />
      </div>
    );
  }
  if (!isAuthenticated) return <Navigate to="/auth" replace />;

  return (
    <div className="home">
      <Navbar />
      <main>
        <Hero />
        <Guide />
        <Technologies />
        <Instructor />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
