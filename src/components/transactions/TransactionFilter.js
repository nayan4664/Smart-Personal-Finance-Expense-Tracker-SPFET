import React from "react";

const TransactionFilter = ({ filters, onChange }) => {
  const setField = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <div className="row g-3">
      <div className="col-md-3">
        <label className="form-label">Type</label>
        <select
          className="form-select"
          value={filters.type}
          onChange={(e) => setField("type", e.target.value)}
        >
          <option value="">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="col-md-3">
        <label className="form-label">Category</label>
        <input
          type="text"
          className="form-control"
          placeholder="e.g., Food"
          value={filters.category}
          onChange={(e) => setField("category", e.target.value)}
        />
      </div>

      <div className="col-md-3">
        <label className="form-label">Month</label>
        <select
          className="form-select"
          value={filters.month}
          onChange={(e) => setField("month", e.target.value)}
        >
          <option value="">All Months</option>
          {[...Array(12)].map((_, index) => (
            <option key={index} value={index}>
              {new Date(0, index).toLocaleString("default", {
                month: "long",
              })}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-3">
        <label className="form-label">Search</label>
        <input
          type="text"
          className="form-control"
          placeholder="Search notes/category"
          value={filters.search}
          onChange={(e) => setField("search", e.target.value)}
        />
      </div>
    </div>
  );
};

export default TransactionFilter;
