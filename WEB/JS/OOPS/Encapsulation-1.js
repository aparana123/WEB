class CoffeeMachine {
start() {
console.log("Machine started...");
}


brewCoffee() {
console.log("Coffee ready ☕");
}

makeCoffee() {
this.start(); 
this.brewCoffee();
}
}
p=new makeCoffee();
p.start();