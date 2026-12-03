// ATM Class
class ATM {
    #pin = 1111;
    #balance = 0;
  constructor(upin) {
    this.upin = upin;
    
  }
  
  #authenticate(){
    if(this.#pin == this.upin){
        return true;
    } else{
        return false;
    }
  }

  withdraw(amount) {
    let secure = this.#authenticate();
    if (secure){
        if (amount > this.#balance) {
          console.log("⚠️ Insufficient Balance");
        } else {
          this.#balance -= amount;
          console.log(`💵 Withdrawn: ${amount}`);
          console.log(`Remaining Balance: ${this.#balance}`);
        }
    } 
    else{
        console.log("❌ Wrong PIN");
    }
  }

  deposit(amount) {
    this.balance += amount;
    console.log(`💰 Deposited: ${amount}`);
    console.log(`Updated Balance: ${this.balance}`);
  }

  checkBalance() {
    console.log(`💳 Current Balance: ${this.balance}`);
  }
}

// 🔹 Simulation (like user interaction)
// let atm = new ATM(1221, 5000); // PIN = 1221, Balance = 5000

// User entered PIN
let userPin = 1111;

let atm = new ATM(userPin);
atm.withdraw(1000)


// if (userPin === atm.pin) {
//   console.log("✅ PIN Verified");
//   console.log("Choose Option:\n1.Withdraw\n2.Deposit\n3.Check Balance\n4.Exit");

//   // Example choices (hardcoded here, normally input lena hota hai)
//   let choice = 1;   // suppose user chooses 1 (Withdraw)


//   switch (choice) {
//     case 1:
//         atm.withdraw(2000);
        
//         break;
//     case 2:
//         atm.deposit(1000);
        
//         break;
//     case 3:
//         atm.checkBalance();
        
//         break;
//     default:
//         console.log("thank YOU ");

//        break;
//   }

// } else {
//   console.log("❌ Wrong PIN");
// }
