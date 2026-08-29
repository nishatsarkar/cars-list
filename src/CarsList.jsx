import CarCard from "./CarCard.jsx";

const CARS = [
  {
    id: 1,
    name: "Luxury Sedan",
    brand: "Mercedes",
    model: "S-Class",
    img: "https://source.unsplash.com/800x600/?mercedes,s-class",
    year: 2023,
    price: 80000,
    isPremium: true,
  },
  {
    id: 2,
    name: "Family SUV",
    brand: "Toyota",
    model: "Highlander",
    img: "https://source.unsplash.com/800x600/?toyota,highlander",
    year: 2022,
    price: 45000,
    isPremium: false,
  },
  {
    id: 3,
    name: "Sports Car",
    brand: "Porsche",
    model: "911 Carrera",
    img: "https://source.unsplash.com/800x600/?porsche,911",
    year: 2023,
    price: 120000,
    isPremium: true,
  },
  {
    id: 4,
    name: "Electric Hatchback",
    brand: "Nissan",
    model: "Leaf",
    img: "https://source.unsplash.com/800x600/?nissan,leaf",
    year: 2022,
    price: 35000,
    isPremium: false,
  },
  {
    id: 5,
    name: "Luxury SUV",
    brand: "BMW",
    model: "X5",
    img: "https://source.unsplash.com/800x600/?bmw,x5",
    year: 2023,
    price: 90000,
    isPremium: true,
  },
  {
    id: 6,
    name: "Compact Sedan",
    brand: "Honda",
    model: "Civic",
    img: "https://source.unsplash.com/800x600/?honda,civic",
    year: 2023,
    price: 25000,
    isPremium: false,
  },
  {
    id: 7,
    name: "Electric Sedan",
    brand: "Tesla",
    model: "Model S",
    img: "https://source.unsplash.com/800x600/?tesla,model-s",
    year: 2023,
    price: 75000,
    isPremium: true,
  },
  {
    id: 8,
    name: "Pickup Truck",
    brand: "Ford",
    model: "F-150",
    img: "https://source.unsplash.com/800x600/?ford,f150",
    year: 2022,
    price: 55000,
    isPremium: false,
  },
  {
    id: 9,
    name: "Minivan",
    brand: "Honda",
    model: "Odyssey",
    img: "https://source.unsplash.com/800x600/?honda,odyssey",
    year: 2023,
    price: 48000,
    isPremium: false,
  },
  {
    id: 10,
    name: "Luxury Coupe",
    brand: "Audi",
    model: "A5",
    img: "https://source.unsplash.com/800x600/?audi,a5",
    year: 2023,
    price: 95000,
    isPremium: true,
  },
  {
    id: 11,
    name: "Hybrid Sedan",
    brand: "Toyota",
    model: "Camry Hybrid",
    img: "https://source.unsplash.com/800x600/?toyota,camry",
    year: 2022,
    price: 32000,
    isPremium: false,
  },
];

function CarsList() {
  return (
    <ul className="grid grid-cols-3 gap-3 w-full">
      {CARS.map((car) => (
        <li key={car.id}>
          <CarCard car={car} />
        </li>
      ))}
    </ul>
  );
}

export default CarsList;
