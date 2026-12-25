import About from "./About";
import Backdrop from "./Backdrop";
import Contact from "./Contact";
import Fees from "./Fees";
import Header from "./Header";
import Hero from "./Hero";
import Questions from "./Questions";
import Specialties from "./Specialties";
import Training from "./Training";

const App = () => (
    <>
        <a className="skip" href="#about">
            Skip to content
        </a>
        <Header />
        <main>
            <Backdrop />
            <Hero />
            <About />
            <Specialties />
            <Fees />
            <Training />
            <Questions />
        </main>
        <Contact />
    </>
);

export default App;
