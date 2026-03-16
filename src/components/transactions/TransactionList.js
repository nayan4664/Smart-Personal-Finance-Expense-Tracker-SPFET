import React from "react";

const TransactionList = ({ transactions, onEdit, onDelete }) => {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="mb-3">Transactions</h5>
        {transactions.length === 0 ? (
          <p className="text-muted">No transactions found.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Notes</th>
                  <th style={{ width: 140 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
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
                      ₹ {Number(t.amount).toFixed(2)}
                    </td>
                    <td>{t.notes}</td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => onEdit(t)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-outline-danger"
                          onClick={() => {
                            const ok = window.confirm("Delete this transaction?");
                            if (ok) onDelete(t.id);
                          }}
                        >
                          Delete
                        </button>
                      </div>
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

export default TransactionList;
