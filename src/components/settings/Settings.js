import React, { useContext, useState } from "react";
import { FinanceContext } from "../../context/FinanceContext";
import "./settings.css";

const Settings = () => {
  const { clearTransactions } = useContext(FinanceContext);
  const [message, setMessage] = useState("");

  const onClear = () => {
    clearTransactions();
    setMessage("All transactions cleared successfully.");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Settings</h2>

      {message && (
        <div className="alert alert-success" role="alert">
          {message}
        </div>
      )}

      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Data Management</h5>
        <p className="text-muted">
          Clear all saved transactions from local storage.
        </p>
        <button className="btn btn-danger" onClick={onClear}>
          Clear All Transactions
        </button>
      </div>
    </div>
  );
};

export default Settings;
