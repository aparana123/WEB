
// class Parent {
//   greet() {
//     console.log("Hello from Parent");
//   }
// }

// class Child extends Parent {
//  greet1() {
//     console.log("Hello from Pare121212nt");
//   }
// }

// const child = new Child();
// child.greet(); // Hello from Parent
// // child.greet1();


// // child = Object.create(parent); // child का prototype है parent

// // child.greet(); // Hello from parent


// // parent.greet();










// class Student {
//   // koi constructor nahi
// }

// let s1 = new Student();
// s1.name = "Aman";
// s1.age = 15;

// let s2 = new Student();
// s2.name = "Riya";
// s2.age = 16;

// console.log(s1); // { name: 'Aman', age: 15 }
// console.log(s2); // { name: 'Riya', age: 16 }



// class Student {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
// }

// let s1 = new Student("Aman", 15);
// let s2 = new Student("Riya", 16);
// let s3 = new Student("Riya12", 16);

// console.log(s1); // { name: 'Aman', age: 15 }
// console.log(s2); // { name: 'Riya', age: 16 }
// console.log(s3); // { name: 'Riya12', age: 16 }



// let s1 = { name: "Aman", age: 15 };
// let s2 = { name: "Riya", age: 16 };
// let s3 = { name: "Anu", age: 55 };
// let s4 = { name: "Rubi", age: 27 };
// let s5 = { name: "Ronak", age: 37 };

// console.log(s1);
// console.log(s2);
// console.log(s3);
// console.log(s4);
// console.log(s5);

// w/o --> constructor 

// let s1 = { name: "Aman", age: 15, fatherName: "Ramesh", motherName: "Sita" };
// let s2 = { name: "Riya", age: 16, fatherName: "Sanjay", motherName: "Geeta" };
// let s3 = { name: "Anu", age: 55, fatherName: "Mahesh", motherName: "Lata" };
// let s4 = { name: "Rubi", age: 27, fatherName: "Raj", motherName: "Meena" };
// let s5 = { name: "Ronak", age: 37, fatherName: "Amit", motherName: "Sunita" };

// console.log(s1, s2, s3, s4, s5);





// class Student {
//   constructor(name, age, fatherName, motherName,classA) {
//     this.name = name;
//     this.age = age;
//     this.fatherName = fatherName;
//     this.motherName = motherName;
//     this.classA = classA;
//   }
// }

// let s1 = new Student("Aman", 15, "Ramesh", "Sita",12);
// let s2 = new Student("Riya", 16, "Sanjay", "Geeta",7);
// let s3 = new Student("Anu", 55, "Mahesh", "Lata",12);
// let s4 = new Student("Rubi", 27, "Raj", "Meena",12);
// let s5 = new Student("Ronak", 37, "Amit", "Sunita",11);

// console.log(s1, s2, s3, s4, s5);



class Student {
  constructor(name, age, classGrade) {
    this.name = name;
    this.age = age;
    this.classGrade = classGrade;
  }
}

let names = ["Aman", "Riya", "Anu", "Rubi", "Ronak", "Neha", "Amit", "Tina", "Vikas", "Pooja"];
let students = [];

for (let i = 0; i < names.length; i++) {
  students.push(new Student(names[i], 15 + i, "10A"));
}

console.log(students);
