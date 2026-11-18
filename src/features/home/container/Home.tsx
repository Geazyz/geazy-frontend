import Navbar from "@/shared/components/Navbar";
import Hero from "@/features/home/components/Hero";
import Problem from "@/features/home/components/Problem";

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
      </main>
    </>
  );
};

export default Home;
