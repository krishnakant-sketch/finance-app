// import React, { useEffect, useState } from "react";
// import { Button } from "@mui/material";
// import { fetchNiftyData } from "../Reduxthunk/niftySlice";
// import { useDispatch, useSelector } from "react-redux";

// function Investpract() {
//   // const [funds, setFunds] = useState([]);
//   // const [currentPage, setCurrentPage] = useState(1);

//   // const itemsPerPage = 5;
//   // const lastIndex = currentPage * itemsPerPage;
//   // const firstIndex = lastIndex - itemsPerPage;
//   // const currentFunds = funds.slice(firstIndex, lastIndex); // ✅ use slice
//   // const totalPages = Math.ceil(funds.length / itemsPerPage);

//   // useEffect(() => {
//   //   const fetchFunds = async () => {
//   //     try {
//   //       const resp = await fetch("http://localhost:5000/api/nifty", {
//   //         headers: {
//   //           "Content-Type": "application/json",
//   //         },
//   //       });
//   //       const data = await resp.json();
//   //       setFunds(data.data || []); // ✅ ensure it's an array
//   //     } catch (err) {
//   //       console.error("Error fetching funds:", err);
//   //     }
//   //   };

//   //   fetchFunds();
//   // }, []);

//   // return (
//   //   <div>
//   //     <p>Hello</p>
//   //     <ul>
//   //       {currentFunds.map((fund, index) => (
//   //         <li key={index}>{fund.symbol || fund}</li>
//   //       ))}
//   //     </ul>

//   //     <div>
//   //       <Button
//   //         onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//   //         disabled={currentPage === 1}
//   //       >
//   //         Prev
//   //       </Button>
//   //       <span style={{ margin: "0 10px" }}>
//   //         Page {currentPage} of {totalPages}
//   //       </span>
//   //       <Button
//   //         onClick={() =>
//   //           setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//   //         }
//   //         disabled={currentPage === totalPages}
//   //       >
//   //         Next
//   //       </Button>
//   //     </div>
//   //   </div>
//   // );
//   const dispatch = useDispatch();
//   const { loading, data, error } = useSelector((state) => state.nifty);
//   console.log("NIFTY state:", { data });
//   useEffect(() => {
//     dispatch(fetchNiftyData());
//   }, [dispatch]);
//   if (loading) return <p>Loading NIFTY data...</p>;
//   if (error) return <p>Error: {error}</p>;
//   return (
//     <div>
//       {" "}
//       <h2>NIFTY 50 Index</h2>{" "}
//       {data?.data && (
//         <table>
//           {" "}
//           <thead>
//             {" "}
//             <tr>
//               {" "}
//               <th>Symbol</th> <th>Last Price</th> <th>Change %</th>{" "}
//             </tr>{" "}
//           </thead>{" "}
//           <tbody>
//             {" "}
//             {data.data.map((stock) => (
//               <tr key={stock.symbol}>
//                 {" "}
//                 <td>{stock.symbol}</td> <td>{stock.lastPrice}</td>{" "}
//                 <td>{stock.pChange}%</td>{" "}
//               </tr>
//             ))}{" "}
//           </tbody>{" "}
//         </table>
//       )}{" "}
//     </div>
//   );
// }

// export default Investpract;

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchNiftyData } from "../Reduxthunk/niftySlice"; // adjust import
import axios from "axios";

function Investpract() {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state.nifty);

  const [filter, setFilter] = useState("");

  useEffect(() => {
    dispatch(fetchNiftyData());
  }, [dispatch]);

  if (loading) return <p>Loading NIFTY data...</p>;
  if (error) return <p>Error: {error}</p>;

  // ✅ Only match symbols that START with the filter text
  const filteredData = data?.data?.filter((stock) =>
    stock.symbol.toLowerCase().startsWith(filter.toLowerCase())
  );

  const handleClick=()=>{
    axios.post("http://localhost:5000/api/data").then((response)=>{
      console.log(response.data);
    }).catch((error)=>{
      console.error("Error fetching API data:", error);
    });
  }

  return (
    <div>
      <h2>NIFTY 50 Index</h2>

      {/* Filter input */}
      <input
        type="text"
        placeholder="Filter by starting letters..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border p-2 mb-4"
      />
      <button onClick={handleClick}>Click here</button>
       {filteredData && (
        <table>
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Last Price</th>
              <th>Change %</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((stock) => {
              const prefix = stock.symbol.slice(0, filter.length);
              const rest = stock.symbol.slice(filter.length);

              return (
                <tr key={stock.symbol}>
                  <td>
                    {/* Highlight prefix */}
                    <span className="text-red-600 font-bold">{prefix}</span>
                    {rest}
                  </td>
                  <td>{stock.lastPrice}</td>
                  <td>{stock.pChange}%</td>
                </tr>
              );
            })}
          </tbody>
        </table> )}
    </div>
  );
}

export default Investpract;

