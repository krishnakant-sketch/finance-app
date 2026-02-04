// import React, { useState, useEffect } from "react";
// import { Button, TextField } from "@mui/material";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "../styles/Invest.css";
// //import { set } from "mongoose";

// function Invest({ url }) {
//   const [funds, setFunds] = useState([]);
//   const [selectedFund, setSelectedFund] = useState("");
//   const [amount, setAmount] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 8;
//   const navigate = useNavigate();

//   // ✅ Fetch funds dynamically
//   useEffect(() => {
//     const fetchFunds = async () => {
//       try {
//         const res = await fetch(url, {
//           headers: {
//             "Accept": "application/json", 
//             "User-Agent": "Mozilla/5.0", 
//             "Referer": "https://www.nseindia.com/",
//           },
//         });
//         const data = await res.json();

//         const normalizedFunds = (data) => {
//           if (Array.isArray(data)) { // mfapi.in format 
//             return data.map(f => ({
//               name: f.schemeName, open: f.open || "-", // mfapi doesn’t have open 
//             }));
//           } else if (data.data) { // NSE format 
//             return data.data.map(f => ({ name: f.symbol, open: f.open, }));
//           } return [];
//         };
//         setFunds(normalizedFunds);

//       } catch (err) {
//         console.error("Error fetching funds:", err);
//       }
//     };
//     fetchFunds();
//   }, []);

//   // ✅ Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentFunds = funds.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(funds.length / itemsPerPage);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const userId = localStorage.getItem("userId");
//       if (!userId) {
//         alert("User not logged in");
//         return;
//       }
//       await axios.post("http://localhost:5000/invest", {
//         fund: selectedFund,
//         amount,
//         userId,
//       });

//       alert("Amount invested successfully");
//       setSelectedFund("");
//       setAmount("");
//       navigate("/investmentdisplay");
//     } catch (err) {
//       console.error(
//         "Error while sending amount:",
//         err.response?.data || err.message,
//       );
//       alert("Failed to invest amount");
//     }
//   };

//   return (
//     <div className="invest-container">
//       <h4>Welcome to mutual funds smart Investment</h4>
//       <h6 className="mt-4 font-semibold">Select a fund to get started</h6>

//       {/* ✅ Render list instead of dropdown */}
//       <ul className="fund-list"> {currentFunds.map((fund, index) => (<li key={index} 
//       onClick={() => setSelectedFund(fund.name)} 
//       className={`fund-item ${selectedFund === fund.name ? "selected" : ""}`} 
//       style={{ cursor: "pointer", padding: "8px", border: "1px solid #ccc", marginBottom: "5px", borderRadius: "4px", backgroundColor: selectedFund === fund.name ? "#53a25fff" : "#fff", }} > {fund.name} — {fund.open} </li>))} </ul>
//       {/* Pagination controls */}
//       <div className="pagination-controls" style={{ marginTop: "10px" }}>
//         <Button
//           onClick={() => {
//             setCurrentPage((prev) => Math.max(prev - 1, 1));
//             setSelectedFund("");
//             setAmount("");
//           }}
//           disabled={currentPage === 1}
//         >
//           Prev
//         </Button>
//         <span style={{ margin: "0 10px" }}>
//           Page {currentPage} of {totalPages}
//         </span>
//         <Button
//           onClick={() => {
//             setCurrentPage((prev) => Math.min(prev + 1, totalPages));
//             setSelectedFund("");
//             setAmount("");
//           }}
//           disabled={currentPage === totalPages}
//         >
//           Next
//         </Button>
//       </div>

//       {/* ✅ Show invest form only when a fund is selected */}
//       {selectedFund && (
//         <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
//           <h6>Invest in: {selectedFund}</h6>
//           {/* <TextField
//             type="number"
//             fullWidth
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             placeholder="Enter amount"
//           /> */}
//           <TextField
//             type="number"
//             fullWidth
//             variant="outlined"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             placeholder="Enter amount"
//             InputProps={{
//               inputProps: {
//                 min: 0,
//                 step: 100, // optional: controls up/down increment
//               },
//               style: { padding: "10px", fontSize: "16px" },
//             }}
//             sx={{
//               marginTop: 2,
//               marginBottom: 2,
//               backgroundColor: "#fff",
//               borderRadius: "4px",
//             }}
//           />
//           <Button
//             type="submit"
//             variant="contained"
//             color="primary"
//             style={{ marginTop: "15px" }}
//           >
//             Submit
//           </Button>
//         </form>
//       )}

//       <Link
//         to={"/investmentdisplay"}
//         style={{ marginTop: "20px", display: "block" }}
//       >
//         View Investments
//       </Link>
//     </div>
//   );
// }

// export default Invest;

import React, { useState, useEffect } from "react";
import { Button, TextField } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Invest.css";

function Invest({ url }) {
  const [funds, setFunds] = useState([]);
  const [selectedFund, setSelectedFund] = useState("");
  const [amount, setAmount] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const navigate = useNavigate();
  const [loading, setloading] = useState(true);

  // ✅ Normalize API responses into a consistent shape
  const normalizeFunds = (data) => {
    if (Array.isArray(data)) {
      // mfapi.in format
      return data.map((f) => ({
        name: f.schemeName,
        open: f.open || "N/A", // mfapi doesn’t have open
      }));
    } else if (data.data) {
      // NSE format
      return data.data.map((f) => ({
        name: f.symbol,
        open: f.open,
      }));
    }
    return [];
  };

  // ✅ Fetch funds dynamically
  useEffect(() => {
    const fetchFunds = async () => {
      try {
        const res = await fetch(url, {
          headers: {
            Accept: "application/json",
            "User-Agent": "Mozilla/5.0",
            Referer: "https://www.nseindia.com/",
          },
        });
        const data = await res.json();
        setFunds(normalizeFunds(data));
      } catch (err) {
        console.error("Error fetching funds:", err);
      } finally {
        setloading(false);
    }};
    fetchFunds();
  }, [url]);

  // ✅ Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentFunds = funds.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(funds.length / itemsPerPage);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("User not logged in");
        return;
      }
      await axios.post("http://localhost:5000/invest", {
        fund: selectedFund,
        amount,
        userId,
      });

      alert("Amount invested successfully");
      setSelectedFund("");
      setAmount("");
      navigate("/investmentdisplay");
    } catch (err) {
      console.error(
        "Error while sending amount:",
        err.response?.data || err.message
      );
      alert("Failed to invest amount");
    }
  };

  return (
    <div className="invest-container">
      <h4>Welcome to mutual funds smart Investment</h4>
      <h6 className="bg-[#007bff] text-white px-3 py-2 rounded inline-block">Select a fund to get started</h6>

      {/* ✅ Render list instead of dropdown */}

      {loading ? ( <p>Loading funds...</p> ) : (
      <ul className="fund-list">
        {currentFunds.map((fund, index) => (
          <li
            key={index}
            onClick={() => setSelectedFund(fund.name)}
            className={`fund-item ${
              selectedFund === fund.name ? "selected" : ""
            }`}
            style={{
              cursor: "pointer",
              padding: "8px",
              border: "1px solid #ccc",
              marginBottom: "5px",
              borderRadius: "4px",
              backgroundColor:
                selectedFund === fund.name ? "#53a25fff" : "#fff",
            }}
          >
            {fund.name} — {fund.open}
          </li>
        ))}
      </ul>)}

      {/* Pagination controls */}
      <div className="pagination-controls" style={{ marginTop: "10px" }}>
        <Button
          onClick={() => {
            setCurrentPage((prev) => Math.max(prev - 1, 1));
            setSelectedFund("");
            setAmount("");
          }}
          disabled={currentPage === 1}
        >
          Prev
        </Button>
        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages}
        </span>
        <Button
          onClick={() => {
            setCurrentPage((prev) => Math.min(prev + 1, totalPages));
            setSelectedFund("");
            setAmount("");
          }}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>

      {/* ✅ Show invest form only when a fund is selected */}
      {selectedFund && (
        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
          <h6>Invest in: {selectedFund}</h6>
          <TextField
            type="number"
            fullWidth
            variant="outlined"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            InputProps={{
              inputProps: {
                min: 0,
                step: 100,
              },
              style: { padding: "10px", fontSize: "16px" },
            }}
            sx={{
              marginTop: 2,
              marginBottom: 2,
              backgroundColor: "#fff",
              borderRadius: "4px",
            }}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            style={{ marginTop: "15px" }}
          >
            Submit
          </Button>
        </form>
      )}

      <Link
        to={"/investmentdisplay"}
        style={{ marginTop: "20px", display: "block" }}
      >
        View Investments
      </Link>
      <Link
        to={"/dashboard"}
        style={{ marginTop: "20px", display: "block" }}
      >
        Home
      </Link>
    </div>
  );
}

export default Invest;
