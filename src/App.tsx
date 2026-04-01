import "./App.css";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Router from "./components/router/Router";
import { HashRouter } from "react-router-dom";

function App() {
  return (
    <>
      <HashRouter>
        <Header></Header>
        <Router />
        <Footer></Footer>
      </HashRouter>
    </>
  );
}

export default App;
