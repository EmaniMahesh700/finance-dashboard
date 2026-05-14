import { useState, useEffect } from "react";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Stats from "./components/Stats";
import ExpenseChart from "./components/ExpenseChart";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6"
          : "min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6"
      }
    >
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-extrabold tracking-tight">
            💰 Finance Dashboard
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mt-3 px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 transition text-white"
          >
            Toggle {darkMode ? "Light" : "Dark"} Mode
          </button>
        </div>

        {/* STATS */}
        <Stats transactions={transactions} />

        {/* FORM */}
        <div
          className={
            darkMode
              ? "bg-gray-800 p-6 rounded-2xl shadow-xl mt-6"
              : "bg-white p-6 rounded-2xl shadow-xl mt-6"
          }
        >
          <TransactionForm setTransactions={setTransactions} />
        </div>

        {/* CHART */}
        <div
          className={
            darkMode
              ? "bg-gray-800 p-6 rounded-2xl shadow-xl mt-6 flex justify-center"
              : "bg-white p-6 rounded-2xl shadow-xl mt-6 flex justify-center"
          }
        >
          <ExpenseChart transactions={transactions} />
        </div>

        {/* LIST */}
        <div
          className={
            darkMode
              ? "bg-gray-800 p-6 rounded-2xl shadow-xl mt-6"
              : "bg-white p-6 rounded-2xl shadow-xl mt-6"
          }
        >
          <TransactionList
            transactions={transactions}
            setTransactions={setTransactions}
          />
        </div>

      </div>
    </div>
  );
}

export default App;