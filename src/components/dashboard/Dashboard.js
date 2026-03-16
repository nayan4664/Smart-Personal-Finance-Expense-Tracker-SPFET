import React, { useContext } from "react";
import { FinanceContext } from "../../context/FinanceContext";
import SummaryCards from "./SummaryCards";
import RecentTransactions from "./RecentTransactions";
import "./dashboard.css";

const Dashboard = () => {
  const { transactions } = useContext(FinanceContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const balance = income - expense;
  const savingsPercent = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;

  return (
    <div className="dashboard-container container py-4">
      <h2 className="dashboard-title mb-4">Financial Dashboard</h2>

      <SummaryCards
        balance={balance}
        income={income}
        expense={expense}
        savingsPercent={savingsPercent}
      />

      <RecentTransactions transactions={transactions} />
    </div>
  );
};

export default Dashboard;