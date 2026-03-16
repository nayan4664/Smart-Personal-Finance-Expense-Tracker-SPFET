import React from "react";

const RecentTransactions = ({ transactions }) => {
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="recent-card card shadow-sm">
      <div className="card-body">
        <h5 className="mb-3">Recent Transactions</h5>

        {recent.length === 0 ? (
          <p className="text-muted">No transactions yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((t) => (
                  <tr key={t.id}>
                    <td>{t.date}</td>
                    <td>{t.category}</td>
                    <td>
                      <span
                        className={
                          t.type === "income"
                            ? "badge bg-success"
                            : "badge bg-danger"
                        }
                      >
                        {t.type}
                      </span>
                    </td>
                    <td
                      className={
                        t.type === "income"
                          ? "text-success fw-bold"
                          : "text-danger fw-bold"
                      }
                    >
                      ₹ {t.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentTransactions;