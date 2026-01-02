import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProjectMan from "./pages/ProjectMan";
import Extension from "./pages/Extension";
import Custom from "./pages/Customise";
import Plan from "./pages/Plan";
import Work from "./pages/Work";
import DataIcon from "./pages/DataIcon";



function App() {
  return (
    <>
      <Navbar />
      <Home />
      <ProjectMan/>
      <Extension/>
      <Custom/>
      <Plan/>
      <Work/>
      <DataIcon/>
    </>
  );
}

export default App;
