import React, { useEffect, useState } from "react";

function MutualFundsList() {
  const [funds, setFunds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchFunds = async () => {
      try {
        const res = await fetch(
          "https://www.nseindia.com/api/equity-stockIndices?index=NIFTY%2050",
          {
            headers: {
              "User-Agent": "Mozilla/5.0", // NSE requires this
              "Accept": "application/json",
            },
          }
        );
        const data = await res.json();
        // NSE returns { data: [...] }
        setFunds(data.data.marketStatus || []);
      } catch (err) {
        console.error("Error fetching funds:", err);
      }
    };

    fetchFunds();
  }, []);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentFunds = funds.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(funds.length / itemsPerPage);

  return (
    <div>
      <h2>NIFTY 50 Funds</h2>
      <ul>
        {currentFunds.map((fund, idx) => (
          <li key={idx}>
            {fund.symbol} - {fund.open} / {fund.close}
          </li>
        ))}
      </ul>

      {/* Pagination Controls */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default MutualFundsList;
