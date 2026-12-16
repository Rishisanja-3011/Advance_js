function CreateBiscuits(name, price, qty, company, category) {
    this.name = name;
    this.price = price;
    this.qty = qty;
    this.company = company;
    this.category = category;
}

CreateBiscuits.prototype.winner = "Rishi";
// ! if the constructor make a prototype field than the object will have the prototype access
// ! that prototype thing is the shared fields so all the object can use it we dont to pass it everytime and dont have to use the extra space for that fixe or shared vlaue fields
let bis1 = new CreateBiscuits("parle", 50, "500", "parle", "regular");

// ! Make a function that is a constructor/class which is a main class and we can make a unlimited object of that class which contains all the vallues and the variables of the class
