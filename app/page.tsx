import { About } from "./components/About";
import { BackgroundPattern } from "./components/BackgroundPattern";
import { Blog } from "./components/Blog";
import { Education } from "./components/Education";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Journey } from "./components/Journey";
import { Loader } from "./components/Loader";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";

export default function Home() {
  return (
    <>
      <Loader />
      <BackgroundPattern />
      <Header />
      <main id="top" className="relative z-10 flex min-h-screen flex-col">
        <About />
        <Journey />
        <TechStack />
        <Projects />
        <Education />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
