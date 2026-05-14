function Stats({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

return (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
    
    <div className="p-5 rounded-2xl shadow-lg bg-green-500 text-white hover:scale-105 transition">
      <h3 className="text-lg">Income</h3>
      <p className="text-3xl font-bold">₹{income}</p>
    </div>

    <div className="p-5 rounded-2xl shadow-lg bg-red-500 text-white hover:scale-105 transition">
      <h3 className="text-lg">Expense</h3>
      <p className="text-3xl font-bold">₹{expense}</p>
    </div>

    <div className="p-5 rounded-2xl shadow-lg bg-blue-500 text-white hover:scale-105 transition">
      <h3 className="text-lg">Balance</h3>
      <p className="text-3xl font-bold">₹{balance}</p>
    </div>

  </div>
);
}

export default Stats;