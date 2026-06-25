import Navbar from "../components/Navbar";
import StockCard from "../components/StockCard";

function Dashboard() {

    const watchlist = [
  {
    name: "NVIDIA",
    price: "$182.32",
    change: "+2.31%",
  },
  {
    name: "Apple",
    price: "$211.87",
    change: "-0.54%",
  },
  {
    name: "Microsoft",
    price: "$498.41",
    change: "+1.02%",
  },
];

  return (
    <div className="min-h-screen bg-slate-100">
       
       <Navbar />

      <div className="px-8 pt-8">
        <h1 className="text-4xl font-bold text-slate-800">
          Stocks App Advisor
        </h1>
      </div>

      
      <div className="px-8 mt-8">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search ticker (AAPL, NVDA, IBM...)"
            className="flex-1 p-4 rounded-xl border border-slate-300 bg-white shadow-sm"
          />

          <button className="px-6 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            Search
          </button>
        </div>
      </div>


      <div className="px-8 mt-10">
        <h2 className="text-2xl font-semibold text-slate-800">
          Popular Stocks
        </h2>

        <div className="flex flex-wrap gap-3 mt-4">
          {["AAPL", "NVDA", "MSFT", "GOOGL", "IBM"].map((stock) => (
            <button
              key={stock}
              className="bg-white px-4 py-2 rounded-xl shadow hover:shadow-md"
            >
              {stock}
            </button>
          ))}
        </div>
      </div>


            <div className="grid md:grid-cols-3 gap-4 mt-4">
        {watchlist.map((stock) => (
            <StockCard
            key={stock.name}
            name={stock.name}
            price={stock.price}
            change={stock.change}
            />
        ))}
        </div>

      
      <div className="px-8 mt-12 pb-10">
        <h2 className="text-2xl font-semibold text-slate-800">
          Market Overview
        </h2>

        <div className="grid md:grid-cols-3 gap-4 mt-4">

          <div className="bg-white rounded-xl p-5 shadow">
            <h3 className="font-bold">S&P 500</h3>
            <p className="text-green-600 mt-2">
              +0.85%
            </p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow">
            <h3 className="font-bold">NASDAQ</h3>
            <p className="text-green-600 mt-2">
              +1.12%
            </p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow">
            <h3 className="font-bold">DOW JONES</h3>
            <p className="text-red-600 mt-2">
              -0.18%
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;