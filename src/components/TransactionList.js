function TransactionList({ transactions, setTransactions }) {

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">
        📒 Transactions
      </h2>

      {transactions.length === 0 ? (
        <p className="text-center text-gray-500">
          No transactions yet
        </p>
      ) : (
        <div className="space-y-3">

          {transactions.map((t) => (
            <div
              key={t.id}
              className="flex justify-between items-center p-4 rounded-xl shadow-sm border hover:shadow-md transition bg-white dark:bg-gray-800"
            >

              {/* TITLE + CATEGORY */}
              <div>
                <p className="font-semibold">{t.title}</p>
                <p className="text-sm text-gray-500">
                  {t.category}
                </p>
              </div>

              {/* AMOUNT + DELETE */}
              <div className="flex items-center gap-4">

                <span
                  className={
                    t.type === "income"
                      ? "text-green-600 font-bold"
                      : "text-red-600 font-bold"
                  }
                >
                  {t.type === "income" ? "+" : "-"}₹{t.amount}
                </span>

                <button
                  onClick={() => handleDelete(t.id)}
                  className="text-red-500 hover:text-red-700 font-semibold transition"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default TransactionList;