class Vehicle {
    start() {
        console.log("Vehicle started");
    }
}

class Car extends Vehicle {
    drive() {
        console.log("Car is driving");
    }
}

class Truck extends Vehicle {
    load() {
        console.log("Truck is loading goods");
    }
}

class ElectricCar extends Car {
    charge() {
        console.log("Electric car is charging");
    }
}

let myCar = new ElectricCar();
myCar.start();
myCar.drive();
myCar.charge();

let myTruck = new Truck();
myTruck.start();
myTruck.load();
