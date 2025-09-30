import DisplaySection from "./components/DisplaySection.jsx";
import Jumbotron from "./components/Jumbotron.jsx";
import Navbar from "./components/Navbar.jsx";
import SoundSection from "./components/SoundSection.jsx";
import WebgiViewer from "./components/WebgiViewer.jsx";
function App() {

  return (
    <div className="App">
      <Navbar/>
      <Jumbotron/>
      <SoundSection/>
      <DisplaySection/>
      {/* <WebgiViewer/> */}
    </div>
  );
}

export default App;
