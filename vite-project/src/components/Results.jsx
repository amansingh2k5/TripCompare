function Results({ data }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-2">
        Results: {data.from} → {data.to}
      </h2>

      <p className="mb-4">
        Distance: <b>{data.distanceKm} km</b> | Duration:{" "}
        <b>{data.durationMin} mins</b>
      </p>

      <div className="space-y-3">
        {data.results.map((item, index) => (
          <div
            key={index}
            className="border p-4 rounded flex justify-between"
          >
            <div>
              <p className="font-bold">{item.mode}</p>
              <p className="text-sm">{item.provider}</p>
              <p>{item.duration}</p>
            </div>
            <div className="text-lg font-bold">₹{item.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Results;
