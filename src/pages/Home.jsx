// Landing Page Components
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Advantages from "../components/Advantages/Advantages";
import Features from "../components/Features/Features";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Advantages />
      <Features />
      <Footer />
    </>
  );
}

export default Home;