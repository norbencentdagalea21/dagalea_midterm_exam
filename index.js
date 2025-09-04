const express = require('express');
const app = express();
const PORT = 3001;

const data = {
  "cars": [
    {id: 1, make: "Toyota", model: "Camry", year: "2023", color: "Silver", quantity:"15", dealer: "Toyota of Glendale"},
    {id: 2, make: "Honda", model: "Civic", year: "2024", color: "Black", quantity:"20", dealer: "Honda of Downtown"},
    {id: 3, make: "Ford", model: "F-150", year: "2023", color: "White", quantity:"10", dealer: "Ford of North Hollywood"},
    {id: 4, make: "Chevrolet", model: "Tahoe", year: "2024", color: "Red", quantity:"8", dealer: "Chevy Malibu"},
    {id: 5, make: "Nissan", model: "Rogue", year: "2023", color: "Blue", quantity:"12", dealer: "Nissan of Burbank"},
    {id: 6, make: "BMW", model: "X5", year: "2024", color: "Gray", quantity:"5", dealer: "BMW of Encino"},
    {id: 7, make: "Mercedes-Benz", model: "C-Class", year: "2023", color: "Black", quantity:"7", dealer: "MB of Bev Hills"},
    {id: 8, make: "Hyundai", model: "Elantra", year: "2024", color: "White", quantity:"18", dealer: "Hyundai of A"}
  ]
}
app.use(express.json());

app.get('/api/developer', (req,res) => {
  res.status(200).json({developer:"Norbencent A. Dagalea"});
});
app.get('/api/cars', (req,res) => {
  res.status(200).json(data.cars);
});
app.get('/api/cars/latest', (req, res) => {
    const cars = data.cars;
  const latest = data.cars.filter(car => car.year === "2024");
  console.log(cars);
  res.status(200).json(latest);
});
app.get('/api/cars/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const car = cars.find(c => c.id === id);
  if (car) {
    res.json(car);
  } else {
    res.status(404).json({ message: "Car not found" });
  }
});
app.post('/api/cars/add', (req, res) => {
  const { make, model, year, color, quantity, dealer } = req.body;
  if (!make || !model || !year || !color || !quantity || !dealer) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newCar = {
    id: cars.length ? cars[cars.length - 1].id + 1 : 1,
    make,
    model,
    year,
    color,
    quantity: parseInt(quantity),
    dealer
  };

  cars.push(newCar);
  res.status(201).json(newCar);
});

app.put('/api/cars/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const carIndex = cars.findIndex(c => c.id === id);

  if (carIndex === -1) {
    return res.status(404).json({ message: "Car not found" });
  }

  const { make, model, year, color, quantity, dealer } = req.body;

  if (!make || !model || !year || !color || !quantity || !dealer) {
    return res.status(400).json({ message: "All fields are required" });
  }

  cars[carIndex] = {
    id,
    make,
    model,
    year,
    color,
    quantity: parseInt(quantity),
    dealer
  };

  res.json(cars[carIndex]);
});
app.delete('/api/cars/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const carIndex = cars.findIndex(c => c.id === id);

  if (carIndex === -1) {
    return res.status(404).json({ message: "Car not found" });
  }

  const deletedCar = cars.splice(carIndex, 1);
  res.json({ message: "Car deleted", car: deletedCar[0] });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});