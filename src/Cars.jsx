import CarsHeader from "./CarsHeader.jsx";
import CarsSearch from "./CarsSearch.jsx";
import CarsList from "./CarsList.jsx";

function Cars() {
  return (
    <div className="p-4">
      <CarsHeader />
      <CarsSearch />
      <CarsList />
    </div>
  );
}

export default Cars;
