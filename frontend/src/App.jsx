import { BrowserRouter } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";

import "./styles/dashboard.css";

function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <Header />
      <Footer />
    </BrowserRouter>
  );
}

export default App;