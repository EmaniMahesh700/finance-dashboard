import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ transactions }) {
  // Group expenses by CATEGORY
  const expenseData = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      expenseData[t.category] =
        (expenseData[t.category] || 0) + t.amount;
    }
  });

  const labels = Object.keys(expenseData);
  const values = Object.values(expenseData);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4CAF50",
          "#9966FF",
          "#FF9F40",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="mt-6 flex flex-col items-center">

      {/* TITLE */}
      <h2 className="text-2xl font-bold mb-4">
        📊 Expense Breakdown
      </h2>

      {/* CHART BOX */}
      <div className="w-80 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-lg flex justify-center">

        {values.length > 0 ? (
          <Doughnut data={data} />
        ) : (
          <p className="text-gray-500">No expense data yet</p>
        )}

      </div>
    </div>
  );
}

export default ExpenseChart;