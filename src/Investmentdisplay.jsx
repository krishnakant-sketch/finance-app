// import React from "react";
// import { useGetInvestmentsQuery } from "./apiSlice";
// import { fetchNiftyData } from "./Reduxthunk/niftySlice";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect } from "react";
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// function InvestmentDisplay() {
//   // Pass userId into the query hook

//   const userId = localStorage.getItem("userId");
//   const username = localStorage.getItem("username");
//   const {
//     data: investments,
//     error,
//     isLoading,
//   } = useGetInvestmentsQuery(userId);

//   if (isLoading) return <p>Loading investments...</p>;
//   if (error) return <p>Error fetching investments</p>;

//   const aggregatedData = investments?.reduce((acc, inv) => {
//     const existing = acc.find(item => item.name === inv.fund);
//     if (existing) {
//       existing.amount += inv.amount;
//     } else {
//       acc.push({ name: inv.fund, amount: inv.amount });
//     }
//     return acc;
//   }, []);

// // bg-white shadow-md rounded-lg p-6
//   return (
//     <div className="min-h-screen bg-gradient-to-r from-green-100 via-white to-blue-200">
//       <h2 className="text-600 font-bold text-center text-gray-800 mb-4">My Investments</h2>
//       <h4 className="mb-4 font-semibold text-gray-600">{username}</h4>

//       <div className="overflow-x-auto">
//         <table className="min-w-full border border-gray-200 rounded-lg">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="text-left px-4 py-2 text-gray-700 font-semibold border-b border-gray-300">Fund</th>
//               <th className="text-right px-4 py-2 text-gray-700 font-semibold border-b border-gray-300">Amount</th>

//             </tr>
//           </thead>
//           <tbody>
//             {investments?.map((inv) => (
//               <tr key={inv._id} className="border-b border-gray-300">
//                 <td className="px-4 py-2 text-gray-700">{inv.fund}</td>
//                 <td className="px-4 py-2 text-green-600 font-semibold text-right">
//                   ₹{inv.amount.toLocaleString()}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//           <tfoot className="bg-gray-50">
//             <tr>
//               <td className="px-4 py-2 text-gray-800 font-bold">Total Investment</td>
//               <td className="px-4 py-2 text-green-700 font-bold text-right">
//                 ₹{investments?.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
//               </td>
//             </tr>
//           </tfoot>
//         </table>
//         <div className="w-[1000px] h-[350px] p-4 bg-white shadow rounded-lg">
//           <h6 className="text-sm font-semibold mb-2">Total Investment</h6>
//           <h4>The below chart shows only your first <span className="font-bold text-red-500">5</span> investments</h4>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart
//               data={aggregatedData.slice(0,5)}
//               barSize={20}            // thinner bars
//               barCategoryGap="5%"    // more space between categories
//               barGap={0}              // small gap between grouped bars
//             >
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis
//                 dataKey="name"
//                 tick={{ fontSize: 10 }}   // smaller font for labels
//                 angle={-30}               // rotate labels if long
//                 textAnchor="end"
//               />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="amount" fill="#53a25f" />
//             </BarChart>
//           </ResponsiveContainer>

//         </div>

//       </div>

//     </div>
//   );
// }



// export default InvestmentDisplay;

import React, { useState } from "react";
import { useGetInvestmentsQuery } from "./apiSlice";


function InvestmentDisplay() {
  const userId = localStorage.getItem("userId");
  const username = localStorage.getItem("username");
  const [showAlert, setShowAlert] = useState(false);
  const { data: investments, error, isLoading } = useGetInvestmentsQuery(userId);

  const [selectedId, setSelectedId] = useState(null);
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");


  if (isLoading) return <p className="mt-5 text-gray-400">Loading investments...</p>;
  if (error) return <p className="px-4 py-3 text-lg text-center bg-blue-100 text-green-800 rounded-md shadow">
    You don’t have any investments yet — a great time to start building your portfolio!<a href="/invest" className="ml-2 font-semibold text-blue-600 hover:text-blue-800" > Click here to Invest </a>
  </p>


  const requestOtp = async (_id) => {
    try {
      const resp = await fetch(`/api/investments/${_id}/request-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await resp.json();
      setMessage(data.message);
      setSelectedId(_id);
      
    } catch (err) {
      setMessage("Error requesting OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const resp = await fetch(`/api/investments/${selectedId}/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ otp }),
      });
      const data = await resp.json();
      setMessage(data.message || data.error);
      setShowAlert(true);
      if (data.message) window.location.reload();
    } catch (err) {
      setMessage("Error verifying OTP");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">My Investments</h2>
      <h4 className="mb-4">{username}</h4>

      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2">Fund</th>
            <th className="px-4 py-2 text-right">Amount</th>
            <th className="px-4 py-2 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {investments
            ?.filter(inv => inv.status !== "sold")   // ✅ hide sold investments
            .map((inv) => (
              <tr key={inv._id} className="border-b">
                <td className="px-4 py-2">{inv.fund}</td>
                <td className="px-4 py-2 text-right">
                  ₹{inv.amount.toLocaleString()}
                </td>
                <td className="px-4 py-2 text-center">
                  <button
                    onClick={() => requestOtp(inv._id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Sell
                  </button>
                </td>
              </tr>
            ))}
        </tbody>

      </table>
      {message && (<div className="mt-4 flex items-center justify-between px-4 py-3 rounded-md bg-green-100 border border-green-400 text-green-700"> <span>✅ {message}</span> 
      <button onClick={() => setMessage("")} className="ml-4 text-green-700 hover:text-green-900 font-bold" > ✕ </button> </div>)}
      


      {/* OTP Modal */}
      {selectedId && (
        <div className="mt-4 p-4 border rounded bg-gray-50">
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="border p-2 rounded mr-2"
          />
          <button
            onClick={verifyOtp}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Confirm Sell
          </button>
        </div>
      )}

    </div>
  );
}

export default InvestmentDisplay;
