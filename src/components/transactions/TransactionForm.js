import React, { useReducer, useState, useContext, useMemo } from "react";
import { FinanceContext } from "../../context/FinanceContext";
import TransactionFilter from "./TransactionFilter";
import TransactionList from "./TransactionList";
import "./transactions.css";

const initialForm = {
  id: null,
  date: "",
  category: "",
  type: "income",
  amount: "",
  notes: "",
};

function formReducer(state, action) {
  switch (action.type) {
    case "update":
      return { ...state, [action.field]: action.value };
    case "load":
      return { ...action.payload };
    case "reset":
      return { ...initialForm };
    default:
      return state;
  }
}

const TransactionForm = () => {
  const { transactions, addTransaction, editTransaction, deleteTransaction } =
    useContext(FinanceContext);

  const [form, dispatch] = useReducer(formReducer, initialForm);
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState({});

  const categories = [
    "Salary",
    "Business",
    "Food",
    "Transport",
    "Rent",
    "Utilities",
    "Entertainment",
    "Healthcare",
    "Education",
    "Other",
  ];

  const [filters, setFilters] = useState({
    type: "",
    category: "",
    month: "",
    search: "",
  });

  // Filtered Transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesType = filters.type ? t.type === filters.type : true;
      const matchesCategory = filters.category
        ? t.category.toLowerCase() === filters.category.toLowerCase()
        : true;
      const matchesMonth =
        filters.month !== ""
          ? new Date(t.date).getMonth() === Number(filters.month)
          : true;
      const matchesSearch = filters.search
        ? `${t.category} ${t.notes}`
            .toLowerCase()
            .includes(filters.search.toLowerCase())
        : true;

      return (
        matchesType && matchesCategory && matchesMonth && matchesSearch
      );
    });
  }, [transactions, filters]);

  // Submit
  const onSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {};

    if (!form.amount || Number(form.amount) <= 0) {
      nextErrors.amount = "Amount must be greater than 0";
    }

    if (!form.date || isNaN(new Date(form.date).getTime())) {
      nextErrors.date = "Invalid date";
    }

    if (!form.category) {
      nextErrors.category = "Category is required";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      ...form,
      amount: Number(form.amount),
    };

    if (isEditing) {
      editTransaction(payload);
    } else {
      addTransaction(payload);
    }

    dispatch({ type: "reset" });
    setIsEditing(false);
    setErrors({});
  };

  // Edit
  const onEdit = (transaction) => {
    dispatch({ type: "load", payload: transaction });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete
  const onDelete = (id) => {
    deleteTransaction(id);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">
        {isEditing ? "Edit Transaction" : "Add Transaction"}
      </h2>

      {/* FORM */}
      <form className="card shadow-sm p-3 mb-4" onSubmit={onSubmit}>
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label">Date</label>
            <input
              type="date"
              className="form-control"
              value={form.date}
              onChange={(e) =>
                dispatch({
                  type: "update",
                  field: "date",
                  value: e.target.value,
                })
              }
              required
            />
            {errors.date && (
              <div className="text-danger mt-1">{errors.date}</div>
            )}
          </div>

          <div className="col-md-3">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={categories.includes(form.category) ? form.category : ""}
              onChange={(e) =>
                dispatch({
                  type: "update",
                  field: "category",
                  value: e.target.value === "Other" ? "" : e.target.value,
                })
              }
              required
            >
              <option value="">Select</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Custom Category */}
            {(!form.category || !categories.includes(form.category)) && (
              <input
                type="text"
                className="form-control mt-2"
                placeholder="Custom category"
                value={form.category}
                onChange={(e) =>
                  dispatch({
                    type: "update",
                    field: "category",
                    value: e.target.value,
                  })
                }
              />
            )}

            {errors.category && (
              <div className="text-danger mt-1">{errors.category}</div>
            )}
          </div>

          <div className="col-md-3">
            <label className="form-label">Type</label>
            <select
              className="form-select"
              value={form.type}
              onChange={(e) =>
                dispatch({
                  type: "update",
                  field: "type",
                  value: e.target.value,
                })
              }
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label">Amount</label>
            <input
              type="number"
              className="form-control"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={(e) =>
                dispatch({
                  type: "update",
                  field: "amount",
                  value: e.target.value,
                })
              }
              required
            />
            {errors.amount && (
              <div className="text-danger mt-1">{errors.amount}</div>
            )}
          </div>

          <div className="col-12">
            <label className="form-label">Notes</label>
            <input
              type="text"
              className="form-control"
              placeholder="Optional notes"
              value={form.notes}
              onChange={(e) =>
                dispatch({
                  type: "update",
                  field: "notes",
                  value: e.target.value,
                })
              }
            />
          </div>
        </div>

        <div className="mt-3 d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {isEditing ? "Update" : "Add"}
          </button>

          {isEditing && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                dispatch({ type: "reset" });
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* FILTER */}
      <div className="card shadow-sm p-3 mb-3">
        <TransactionFilter filters={filters} onChange={setFilters} />
      </div>

      {/* LIST */}
      <TransactionList
        transactions={filteredTransactions}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
};

export default TransactionForm;