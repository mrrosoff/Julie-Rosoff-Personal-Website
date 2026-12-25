import About from "./About";
import Backdrop from "./Backdrop";
import Contact from "./Contact";
import Fees from "./Fees";
import Header from "./Header";
import Hero from "./Hero";
import Specialties from "./Specialties";
import Training from "./Training";

const App = () => (
    <>
        <a className="skip" href="#main">
            Skip to Content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
            <Backdrop />
            <Hero />
            <About />
            <Specialties />
            <Fees />
            <Training />
        </main>
        <Contact />
    </>
);

export default App;
