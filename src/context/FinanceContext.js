import React, { createContext, useState, useEffect } from "react";

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const stored = localStorage.getItem("spfet_transactions");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "spfet_transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const newId = () => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
  };

  const isValidTransaction = (t) => {
    if (!t) return false;
    const validType = t.type === "income" || t.type === "expense";
    const validAmount = typeof t.amount === "number" && isFinite(t.amount) && t.amount > 0;
    const validDate = !!t.date && !isNaN(new Date(t.date).getTime());
    const validCategory = typeof t.category === "string" && t.category.trim().length > 0;
    return validType && validAmount && validDate && validCategory;
  };

  const ensureUniqueIds = (list) => {
    const seen = new Set();
    let changed = false;
    const result = list.map((t) => {
      if (seen.has(t.id)) {
        changed = true;
        return { ...t, id: newId() };
      }
      seen.add(t.id);
      return t;
    });
    return changed ? result : list;
  };

  useEffect(() => {
    setTransactions((prev) => ensureUniqueIds(prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ADD (Only Add)
  const addTransaction = (transaction) => {
    const candidate = { ...transaction };
    candidate.id = newId();
    candidate.amount = Number(candidate.amount);
    if (!isValidTransaction(candidate)) return;
    const newTransaction = candidate;

    setTransactions((prev) => [...prev, newTransaction]);
  };

  // EDIT (Only Update)
  const editTransaction = (updatedTransaction) => {
    setTransactions((prev) => {
      if (!updatedTransaction || updatedTransaction.id == null) return prev;
      const idx = prev.findIndex((t) => t.id === updatedTransaction.id);
      if (idx === -1) return prev;
      const next = [...prev];
      const merged = { ...next[idx], ...updatedTransaction };
      merged.amount = Number(merged.amount);
      if (!isValidTransaction(merged)) return prev;
      next[idx] = merged;
      return next;
    });
  };

  // DELETE
  const deleteTransaction = (id) => {
    setTransactions((prev) => {
      if (id == null) return prev;
      const exists = prev.some((t) => t.id === id);
      if (!exists) return prev;
      return prev.filter((t) => t.id !== id);
    });
  };

  const clearTransactions = () => {
    setTransactions([]);
    localStorage.removeItem("spfet_transactions");
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        clearTransactions,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
