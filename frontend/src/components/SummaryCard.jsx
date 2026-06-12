function SummaryCard({ title, value, color }) {

  return (

    <div
      className={`${color} text-white rounded-xl shadow-lg p-6 hover:scale-105 transition duration-300`}
    >

      <h2 className="text-lg font-semibold">
        {title}
      </h2>

      <h1 className="text-4xl font-bold mt-3">
        {value}
      </h1>

    </div>

  );

}

export default SummaryCard;