class Room {
    constructor(name) {
        this.name = name;
    }

    turnOnLight() {
        console.log(`${this.name} Light ON`);
    }

    turnOnFan() {
        console.log(`${this.name} Fan ON`);
    }
}

// Room1 ka object
let room1 = new Room("Room 1");

// Room2 ka object
let room2 = new Room("Room 2");

// Use
room1.turnOnLight();  // Room 1 Light ON
room1.turnOnFan();    // Room 1 Fan ON

room2.turnOnLight();  // Room 2 Light ON
room2.turnOnFan();    // Room 2 Fan ON
