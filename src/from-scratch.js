class Rectangle {
  constructor(length, width){
    this.length = length;
    this.width = width
  }
  getArea(){
    return this.length * this.width;
  }
  getPerimeter(){
    return (this.length * 2) + (this.width * 2);
  }
  isSquare(){
    if(this.width === this.length){
      return true
    }
    return false;
  }
}

class Vehicle {
  passengers = [];
  constructor(type, capacity, color = "black"){
    this.type = type;
    this.capacity = capacity;
    this.color = color;
  }
  paint(color){
    this.color = color;
    return this.color;
  }
  addPassenger(passenger){
    if(this.passengers.length >= this.capacity){
      return -1
    } else {
      this.passengers.push(passenger)
      return this.passengers.length;
    }
  }
}

class PasswordManager {
  #password;
  constructor(password){
    this.#password = password;
  }
  checkPassword(attempt){
    if(attempt === this.#password){
      return true
    } else {
      return false;
    }
  }
  setPassword(oldPassword, newPassword){
    if(oldPassword === this.#password){
      this.#password = newPassword
      return true
    } else {
      return false;
    }
  }
}

class TodoList {
  #todo = [];
  constructor(title){
    this.title = title
  }
  addItem(description){
    this.#todo.push(description)
    return this.#todo.length;
  }
  removeItem(description){
    const index = this.#todo.indexOf(description)
    if(index >=0){
     return this.#todo.splice(index, 1)[0]
    }
    return null;
  }
  getItems(){
    return [...this.#todo]
  }
}

class BankAccount {
  #balance;
  static #total=0;
  constructor(firstName, lastName, balance = 0){
    this.firstName = firstName;
    this.lastName = lastName;
    this.#balance = balance;
    BankAccount.#total += balance;
  }
  showBalance(){
    return `Your balance is $${this.#balance.toFixed(2)}`;
  }
  deposit(amount){
    this.#balance += amount;
    BankAccount.#total += amount;
    return `Your balance is $${this.#balance.toFixed(2)}`
  }
  withdraw(amount){
    if(amount > this.#balance){
      return "You do not have enough funds."
    }
      this.#balance -= amount;
      BankAccount.#total -= amount;
      return `Your balance is $${this.#balance.toFixed(2)}.`
  }
  static getTotalHoldings(){
    return this.#total
  }
};

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
