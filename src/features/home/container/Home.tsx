import Navbar from "@/shared/components/Navbar";
import Hero from "@/features/home/components/Hero";
import Problem from "@/features/home/components/Problem";
import MeetGeazy from "@/features/home/components/MeetGeazy";
import HowItWorks from "@/features/home/components/HowItWorks";
import CTA from "@/features/home/components/CTA";
import Footer from "@/features/home/components/Footer";
import HomeAnimation from "@/features/home/animations/HomeAnimation";

const Home = () => {
  return (
    <>
      <Navbar />

      <HomeAnimation>
        <main>
          <Hero />
          <Problem />
          <MeetGeazy />
          <HowItWorks />
          <CTA />
        </main>
        <Footer />
      </HomeAnimation>
    </>
  );
};

export default Home;
