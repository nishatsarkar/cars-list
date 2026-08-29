import PropTypes from "prop-types";
import {SquareArrowOutUpRight} from "lucide-react";

function CarCard({car}) {
  return (
    <div className="border border-gray-300 rounded-md p-2 hover:shadow-lg transition-shadow duration-300">
        <h4 className="font-bold mb-1" title={car.name}> {car.name} </h4>
        <h6>Brand: {car.brand} </h6>
        <h6 className="flex items-center gap-2">Model: {car.model} <a href={`https://www.google.com/search?q=${car.brand}+${car.model}+${car.year}`} target="_blank" rel="noopener noreferrer"><SquareArrowOutUpRight size={14} color="orange" /></a></h6>
        <h6>Year: {car.year} </h6>
        <h6>Price: ${car.price.toLocaleString() }</h6>
        <h6>Premium: {car.isPremium ? "Yes" : "No"} </h6>
    </div>
  )
}

CarCard.propTypes = {
  car: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    brand: PropTypes.string.isRequired,
    model: PropTypes.string.isRequired,
    year: PropTypes.number.isRequired,
    price: PropTypes.number.isRequired,
    isPremium: PropTypes.bool.isRequired
  }).isRequired
};

export default CarCard

