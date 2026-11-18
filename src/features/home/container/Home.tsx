import Navbar from "@/shared/components/Navbar";
import Hero from "@/features/home/components/Hero";
import Problem from "@/features/home/components/Problem";
import MeetGeazy from "@/features/home/components/MeetGeazy";
import HowItWorks from "@/features/home/components/HowItWorks";

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <MeetGeazy />
        <HowItWorks />
      </main>
    </>
  );
};

export default Home;
