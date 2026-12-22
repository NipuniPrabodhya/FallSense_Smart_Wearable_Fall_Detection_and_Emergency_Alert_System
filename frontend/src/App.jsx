import { BrowserRouter } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import "./styles/dashboard.css";

function App() {
  return (
    <BrowserRouter>
      <Sidebar />
    </BrowserRouter>
  );
}

export default App;