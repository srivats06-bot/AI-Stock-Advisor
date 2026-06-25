function StockCard({ name, price, change }) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      p-5
      shadow-sm
      hover:shadow-lg
      transition
      cursor-pointer
      mx-
      "
    >
      <h3 className="font-bold text-lg">
        {name}
      </h3>

      <p className="text-slate-600">
        {price}
      </p>

      <p
        className={`font-medium ${
          change.startsWith("+")
            ? "text-green-600"
            : "text-red-600"
        }`}
      >
        {change}
      </p>
    </div>
  );
}

export default StockCard;