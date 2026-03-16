import React, { useContext, useState, useMemo } from "react";
import { FinanceContext } from "../../context/FinanceContext";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";
import "./reports.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

const Reports = () => {
  const { transactions } = useContext(FinanceContext);
  const [selectedMonth, setSelectedMonth] = useState("");

  // Filter transactions by month
  const filteredTransactions = useMemo(() => {
    if (!selectedMonth) return transactions;
    return transactions.filter(
      (t) => new Date(t.date).getMonth() === Number(selectedMonth)
    );
  }, [transactions, selectedMonth]);

  const income = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const expense = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const balance = income - expense;
  const savingsPercent = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;

  // Category breakdown
  const categoryData = {};
  filteredTransactions.forEach((t) => {
    if (t.type === "expense") {
      categoryData[t.category] =
        (categoryData[t.category] || 0) + Number(t.amount);
    }
  });

  const pieData = {
    labels: Object.keys(categoryData),
    datasets: [
      {
        data: Object.values(categoryData),
        backgroundColor: [
          "#4e73df",
          "#1cc88a",
          "#36b9cc",
          "#f6c23e",
          "#e74a3b",
        ],
      },
    ],
  };

  const barData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        label: "Financial Overview",
        data: [income, expense],
        backgroundColor: ["#1cc88a", "#e74a3b"],
      },
    ],
  };

  const months = [...Array(12)].map((_, i) =>
    new Date(0, i).toLocaleString("default", { month: "short" })
  );
  const incomeByMonth = months.map((_, i) =>
    transactions
      .filter((t) => t.type === "income" && new Date(t.date).getMonth() === i)
      .reduce((acc, curr) => acc + Number(curr.amount), 0)
  );
  const expenseByMonth = months.map((_, i) =>
    transactions
      .filter((t) => t.type === "expense" && new Date(t.date).getMonth() === i)
      .reduce((acc, curr) => acc + Number(curr.amount), 0)
  );
  const trendData = {
    labels: months,
    datasets: [
      {
        label: "Income Trend",
        data: incomeByMonth,
        borderColor: "#1cc88a",
        backgroundColor: "rgba(28, 200, 138, 0.2)",
        tension: 0.3,
        pointRadius: 3,
      },
      {
        label: "Expense Trend",
        data: expenseByMonth,
        borderColor: "#e74a3b",
        backgroundColor: "rgba(231, 74, 59, 0.2)",
        tension: 0.3,
        pointRadius: 3,
      },
    ],
  };

  return (
    <div className="container reports-container py-4">
      <h2 className="reports-title mb-4">Financial Reports</h2>

      {/* Month Filter */}
      <div className="card shadow-sm mb-4 p-3">
        <label className="form-label fw-semibold">Filter by Month</label>
        <select
          className="form-select"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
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

      {/* Summary Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="report-card income">
            <h6>Total Income</h6>
            <h4>₹ {income.toFixed(2)}</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="report-card expense">
            <h6>Total Expense</h6>
            <h4>₹ {expense.toFixed(2)}</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="report-card balance">
            <h6>Net Balance</h6>
            <h4>₹ {balance.toFixed(2)}</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="report-card savings">
            <h6>Savings %</h6>
            <h4>{savingsPercent}%</h4>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card shadow-sm p-3">
            <h5 className="mb-3">Income vs Expense</h5>
            <Bar data={barData} />
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm p-3">
            <h5 className="mb-3">Category Breakdown</h5>
            {Object.keys(categoryData).length > 0 ? (
              <Pie data={pieData} />
            ) : (
              <p className="text-muted">No expense data available.</p>
            )}
          </div>
        </div>

        <div className="col-12">
          <div className="card shadow-sm p-3">
            <h5 className="mb-3">Spending Trend</h5>
            <Line data={trendData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
