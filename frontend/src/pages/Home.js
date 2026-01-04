import React, { useEffect, useState } from "react";
import axios from "../api";
import { Link } from "react-router-dom";

function Home() {
  const [invoices, setInvoices] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const res = await axios.get("/invoices");
      setInvoices(res.data);
    } catch (error) {
      console.error("Error fetching invoices", error);
    }
  };

  const deleteInvoice = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`/invoices/${id}`);
      fetchInvoices();
    } catch (error) {
      alert("Failed to delete invoice");
    }
  };

  const filteredInvoices =
    filter === "all"
      ? invoices
      : invoices.filter((inv) => inv.status === filter);

  return (
    <div style={styles.container}>
      <h2>Invoice Dashboard</h2>

      <div style={styles.topBar}>
        <Link to="/add-invoice">
          <button style={styles.addBtn}>+ Add Invoice</button>
        </Link>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All</option>
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>#</th>
            <th>Invoice No</th>
            <th>Client</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredInvoices.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No invoices found
              </td>
            </tr>
          ) : (
            filteredInvoices.map((inv, index) => (
              <tr key={inv.id}>
                <td>{index + 1}</td>
                <td>{inv.invoice_number}</td>
                <td>{inv.client_name}</td>
                <td>{inv.date}</td>
                <td>₹{inv.amount}</td>
                <td>{inv.status}</td>
                <td>
                  <button
                    onClick={() => deleteInvoice(inv.id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },
  addBtn: {
    padding: "8px 12px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  select: {
    padding: "6px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  deleteBtn: {
    padding: "5px 8px",
    background: "red",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default Home;

