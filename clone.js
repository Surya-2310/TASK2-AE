function vehicle() {
  let car = {
    name: "kia",
    model: 2024,
    variant: "diesel",
    price: 1200000,
    insurance: {
      amount: 15000
    }
  };
  let newCar = JSON.parse(JSON.stringify(car));

  newCar.insurance.amount = 20000;

  console.log(car.insurance.amount);
}

vehicle();
