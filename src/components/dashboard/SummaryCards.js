import React from "react";

const SummaryCards = ({ balance, income, expense, savingsPercent }) => {
  return (
    <div className="row g-4 mb-4">
      {/* Balance */}
      <div className="col-md-3">
        <div className="summary-card balance-card">
          <h6>Total Balance</h6>
          <h3>₹ {balance.toFixed(2)}</h3>
        </div>
      </div>

      {/* Income */}
      <div className="col-md-3">
        <div className="summary-card income-card">
          <h6>Total Income</h6>
          <h3>₹ {income.toFixed(2)}</h3>
        </div>
      </div>

      {/* Expense */}
      <div className="col-md-3">
        <div className="summary-card expense-card">
          <h6>Total Expense</h6>
          <h3>₹ {expense.toFixed(2)}</h3>
        </div>
      </div>

      {/* Savings */}
      <div className="col-md-3">
        <div className="summary-card savings-card">
          <h6>Savings %</h6>
          <h3>{savingsPercent}%</h3>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;