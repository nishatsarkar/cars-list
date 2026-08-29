function CarsSearch() {
  return (
    <div className="grid grid-cols-2 items-center mb-3 gap-3">
      <div className="w-full">
        <input
          type="text"
          className="border border-gray-300 rounded-md py-[3px] px-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full hover:shadow-lg transition-shadow duration-300"
          placeholder="Search cars..."
        />
      </div>
      <div className="w-full">
        <input type="checkbox" className="hover:shadow-lg transition-shadow duration-300"/>
        <p className="inline ml-2">Show Premium Only</p>
      </div>
    </div>
  );
}

export default CarsSearch;
