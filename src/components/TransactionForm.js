import { useState } from "react";

function TransactionForm({ setTransactions }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount) return; // simple validation

    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
      category,
    };

    setTransactions((prev) => [newTransaction, ...prev]);

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">
        ➕ Add Transaction
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* TITLE */}
        <input
          className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          placeholder="Enter title (e.g. Grocery)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* AMOUNT */}
        <input
          className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          placeholder="Enter amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* TYPE */}
        <select
          className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* CATEGORY */}
        <select
          className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Food">Food</option>
          <option value="Rent">Rent</option>
          <option value="Salary">Salary</option>
          <option value="Shopping">Shopping</option>
          <option value="Transport">Transport</option>
        </select>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition transform hover:scale-[1.02]"
        >
          Add Transaction
        </button>

      </form>
    </div>
  );
}

export default TransactionForm;