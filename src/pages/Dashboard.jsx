// import React, { useEffect } from "react";
// import "../styles/Dashboard.css";
// import axios from "axios";
// import img1 from "../images/img.png";
// import gold_img from "../../src/images/Gold_etf.webp";
// import stocks_img from "../../src/images/stocks.webp";
// import bonds_img from "../../src/images/bonds.webp";
// import { useNavigate } from "react-router-dom";
// import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";


// function Dashboard() {
//   const [name, setName] = React.useState("");
//   const [date, setDate] = React.useState("");
//   const [nav, setNav] = React.useState("");
//   const [rate, setRate] = React.useState("");
//   const [nifty, setNifty] = React.useState("");
//   const [govbonds, setGovBond] = React.useState("");
//   const [funds, setFunds] = React.useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchNifty = async () => {
//       try {
//         const resp = await axios.get("http://localhost:5000/api/nifty");
//         setFunds(resp.data.data);
//         setNifty(resp.data.marketStatus.last);
//       } catch (err) {
//         console.error("Error while fetching:", err);
//       }
//     };
//     fetchNifty();
//   }, []);

//   const handleLogout = () => {
//     // ✅ remove token from localStorage
//     localStorage.removeItem("token");

//     // ✅ redirect to login page
//     navigate("/");
//   };

//   useEffect(() => {
//     const fetchBondrate = async () => {
//       try {
//         const resp = await axios.get("http://localhost:5000/api/govbonds");
//         console.log(resp.data.info.companyName); // inspect the payload // Example: NSE API returns { data: [...] } // You may need to adjust depending on structure
//         setGovBond(resp.data.info.companyName);
//       } catch (err) {
//         console.error("Error while fetching:", err);
//       }
//     };
//     fetchBondrate();
//   }, []);
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch("https://api.mfapi.in/mf/100038");
//         const result = await response.json(); // Extract correct fields
//         setName(result.meta.scheme_name);
//         setDate(result.data[0].date);
//         setNav(result.data[0].nav);

//         // const Rate=await fetch("https://api.metalpriceapi.com/v1/latest?api_key=c5f179670c0df2460a40fbd243c4b0b0&base=INR&currencies=USD");
//         // const rateResult=await Rate.json();

//         // setRate(rateResult.rates.USD);
//       } catch (err) {
//         console.log("Error fetching dashboard data:", err);
//       }
//     };
//     fetchData();
//   }, []);
//   return (
//     <div className="dashboard-container">
//       {/* <Home/>
//             <Portfolio/>
//             <Account/>
//             <Settings/> */}
//       <h2>Welcome to Investment Minds</h2>
//       <button onClick={handleLogout}>Logout</button>

//       <br />
//       <br />
//       {/* <h4>We have a wide range of choices tailored as per your choice</h4> */}
//       <div className="options">
//         <div
//           className="card"
//           style={{
//             width: "16rem",
//             borderRadius: "8px",
//             borderColor: "rgba(0, 0, 0, 0.5)",
//           }}
//         >
//           <img src={img1} alt="..." />
//           <div
//             className="card-body"
//             style={{
//               borderRadius: "8px",
//               borderColor: "hsla(0, 28%, 5%, 0.50)",
//             }}
//           >
//             <h5 className="card-title">Mutual Funds</h5>
//             <p className="card-text">
//               <h6>{name}</h6>
//               <h6>
//                 Current NAV:{" "}
//                 <span style={{ fontWeight: "bold", color: "green" }}>
//                   {nav}
//                 </span>{" "}
//                 <br />
//                 {date}
//               </h6>
//             </p>
//             <a href="/invest" className="btn btn-primary">
//               Start Investing
//             </a>
//           </div>
//         </div>

//         <div
//           className="card"
//           style={{
//             width: "18rem",
//             borderRadius: "8px",
//             borderColor: "rgba(0, 0, 0, 0.5)",
//           }}
//         >
//           <img src={gold_img} alt="..." />
//           <div
//             className="card-body"
//             style={{
//               borderRadius: "8px",
//               borderColor: "hsla(0, 28%, 5%, 0.50)",
//             }}
//           >
//             <h5 className="card-title">ETFs</h5>
//             <p className="card-text">
//               <h6>{name}</h6>
//               <h6>
//                 Gold rates:{" "}
//                 <span style={{ fontWeight: "bold", color: "green" }}>
//                   {rate}
//                 </span>{" "}
//                 <br />
//               </h6>
//             </p>
//             <a href="#" className="btn btn-primary">
//               Start Buying
//             </a>
//           </div>
//         </div>

//         <div
//           className="card"
//           style={{
//             width: "18rem",
//             borderRadius: "8px",
//             borderColor: "rgba(0, 0, 0, 0.5)",
//           }}
//         >
//           <img src={stocks_img} alt="..." />
//           <div
//             className="card-body"
//             style={{
//               borderRadius: "8px",
//               borderColor: "hsla(0, 28%, 5%, 0.50)",
//             }}
//           >
//             <h5 className="card-title">Stocks</h5>
//             <p className="card-text">
//               <h6 className="card-subtitle mb-2 text-muted">NSE and BSE</h6>
//               <h6>
//                 Nifty index :{" "}
//                 <span style={{ fontWeight: "bold", color: "green" }}>
//                   {nifty}
//                 </span>{" "}
//                 <br />
//               </h6>
//             </p>
//             <a href="/investstocks" className="btn btn-primary">
//               Start Buying
//             </a>
//           </div>
//         </div>

//         <div
//           className="card"
//           style={{
//             width: "18rem",
//             borderRadius: "8px",
//             borderColor: "rgba(0, 0, 0, 0.5)",
//           }}
//         >
//           <img src={bonds_img} alt="..." />
//           <div
//             className="card-body"
//             style={{
//               borderRadius: "8px",
//               borderColor: "hsla(0, 28%, 5%, 0.50)",
//             }}
//           >
//             <h5 className="card-title">Bonds</h5>
//             <p className="card-text">
//               <h6>{name}</h6>
//               <h6>
//                 Gov Bonds :{" "}
//                 <span style={{ fontWeight: "bold" }}>{govbonds}</span> <br />
//               </h6>
//             </p>
//             <a href="#" className="btn btn-primary">
//               Start Investing
//             </a>
//           </div>
//         </div>
//       </div>
      
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [nav, setNav] = useState("");
  const [rate, setRate] = useState("");
  const [nifty, setNifty] = useState("");
  const [govbonds, setGovBond] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [niftyResp, bondsResp, mfResp] = await Promise.all([
          axios.get("http://localhost:5000/api/nifty"),
          axios.get("http://localhost:5000/api/govbonds"),
          fetch("https://api.mfapi.in/mf/100038"),
        ]);

        setNifty(niftyResp.data.marketStatus.last);
        setGovBond(bondsResp.data.info.companyName);

        const mfResult = await mfResp.json();
        setName(mfResult.meta.scheme_name);
        setDate(mfResult.data[0].date);
        setNav(mfResult.data[0].nav);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-200  to-blue-200 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Welcome to Investment Minds</h2>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded shadow hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Mutual Funds */}
        <div className="bg-white shadow rounded-lg p-4">
          <h5 className="font-semibold mb-2">Mutual Funds</h5>
          {loading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ) : (
            <>
              <p>{name}</p>
              <p>
                Current NAV:{" "}
                <span className="font-bold text-green-600">{nav}</span>
              </p>
              <p>{date}</p>
            </>
          )}
          <Link
            to="/invest"
            className="mt-3 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Start Investing
          </Link>
        </div>

        {/* ETFs */}
        <div className="bg-white shadow rounded-lg p-4">
          <h5 className="font-semibold mb-2">ETFs</h5>
          {loading ? (
            <div className="animate-pulse h-4 bg-gray-200 rounded w-1/2"></div>
          ) : (
            <p>
              Gold rates:{" "}
              <span className="font-bold text-green-600">{rate || "N/A"}</span>
            </p>
          )}
          <Link
            to="/invest-etf"
            className="mt-3 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Start Buying
          </Link>
        </div>

        {/* Stocks */}
        <div className="bg-white shadow rounded-lg p-4">
          <h5 className="font-semibold mb-2">Stocks</h5>
          {loading ? (
            <div className="animate-pulse h-4 bg-gray-200 rounded w-1/2"></div>
          ) : (
            <p>
              Nifty index:{" "}
              <span className="font-bold text-green-600">{nifty}</span>
            </p>
          )}
          <Link
            to="/investstocks"
            className="mt-3 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Start Buying
          </Link>
        </div>

        {/* Bonds */}
        <div className="bg-white shadow rounded-lg p-4">
          <h5 className="font-semibold mb-2">Bonds</h5>
          {loading ? (
            <div className="animate-pulse h-4 bg-gray-200 rounded w-1/2"></div>
          ) : (
            <p>
              Gov Bonds: <span className="font-bold">{govbonds}</span>
            </p>
          )}
          <Link
            to="/invest-bonds"
            className="mt-3 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Start Investing
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

