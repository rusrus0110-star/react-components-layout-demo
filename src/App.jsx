import "./App.css";
import ImageComponent from "./components/imageComponent/index";
import VideoComponent from "./components/videoComponent/index";
import ParagraphsComponent from "./components/paragraphsComponent/index";
import ListsComponent from "./components/listsComponent/index";

function App() {
  return (
    <div className="app">
      {/* HERO */}
      <header className="hero">
        <div className="hero__content">
          <ImageComponent />
          <h1 className="hero__title">All About Cats</h1>
        </div>
        <div className="video-section__overlay">
          <h2>Discover Cat Breeds</h2>
          <p>Learn about personalities and lifestyles</p>
        </div>
      </header>

      {/* VIDEO BACKGROUND SECTION */}
      <section className="video-section">
        <VideoComponent />

        {/*<div className="video-section__overlay">
          <h2>Discover Cat Breeds</h2>
          <p>Learn about personalities and lifestyles</p>
        </div>*/}
      </section>

      {/* MAIN CONTENT */}
      <main className="content">
        <ParagraphsComponent />
        <ListsComponent />
      </main>
    </div>
  );
}

export default App;
