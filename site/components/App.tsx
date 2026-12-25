import About from "./About";
import Backdrop from "./Backdrop";
import Contact from "./Contact";
import Fees from "./Fees";
import Header from "./Header";
import Hero from "./Hero";
import Questions from "./Questions";
import Specialties from "./Specialties";
import TopicPage from "./TopicPage";
import Training from "./Training";
import type { Topic } from "../topics";

const App = ({ topic }: { topic?: Topic }) => (
    <>
        <a className="skip" href="#main">
            Skip to content
        </a>
        <Header />
        <main id="main">
            <Backdrop />
            {topic ? <TopicPage topic={topic} /> : <Home />}
        </main>
        <Contact />
    </>
);

const Home = () => (
    <>
        <Hero />
        <About />
        <Specialties />
        <Fees />
        <Training />
        <Questions />
    </>
);

export default App;
