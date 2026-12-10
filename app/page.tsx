import MainNav from "./_components/navigation/MainNav";
import Hero from "./_components/Hero";
import Featured from "./_components/Featured";
import LatestNews from "./_components/LatestNews";
import About from "./_components/About";

export default function Home() {
  return (
    <div className="relative">
      <MainNav />
      <main>
        <Hero />
        <Featured />
        {/* <About /> */}
        <LatestNews />
      </main>
    </div>
  );
}
