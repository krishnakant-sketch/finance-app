import logo from "./logo.svg";
import "./App.css";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Invest from "./pages/Invest";
import { Link, Route, Routes, Router, BrowserRouter } from "react-router-dom";
import Contextapi from "./Contextapi";
import { ContextProvider } from "./Context";
import Register from "./pages/Register";
import InvestmentDisplay from "./Investmentdisplay";
import Investpract from "./pages/Investpractice";


function App() {
  return (
    <BrowserRouter>
      {" "}
      <nav>
        {" "}
        
      </nav>{" "}
      <Routes>
        {" "}
        <Route path="/" element={<Login />} />{" "}
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/invest" element={<Invest url="https://api.mfapi.in/mf"/>}/>
        <Route path="/investstocks" element={<Invest url="http://localhost:5000/api/nifty"/>}/>
        <Route path="/investpractice" element={<Investpract/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/investmentdisplay" element={<InvestmentDisplay/>}/>
      </Routes>{" "}
    </BrowserRouter>


    // <div>
    //   <ContextProvider>
    //   <Contextapi/>
    //   </ContextProvider>
      
    // </div>
  );
}

export default App;
