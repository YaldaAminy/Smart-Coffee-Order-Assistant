function startCoffeeAssistant() {
  // --- Part 1: Login ---
  const validUsers = ["admin", "user"];
  const password = "1234";

  const username = prompt("Enter username (admin or user):")?.toLowerCase();
  const enteredPass = prompt("Enter password:");

  if (!validUsers.includes(username) || enteredPass !== password) {
    alert("Invalid credentials. Access denied.");
    return;
  }

  const role = username === "admin" ? "high" : "low";

  // --- Part 2: Coffee Order ---
  const customerName = prompt("What is your name?");
  const age = parseInt(prompt("Enter your age:"));
  const coffeeType = prompt("Choose coffee: espresso ($2.5), latte ($3.5), cappuccino ($4.0)")
    ?.toLowerCase();
  const quantity = parseInt(prompt("How many cups?"));

  let pricePerCup = 0;
  if (coffeeType === "espresso") pricePerCup = 2.5;
  else if (coffeeType === "latte") pricePerCup = 3.5;
  else if (coffeeType === "cappuccino") pricePerCup = 4.0;
  else {
    alert("Invalid coffee type.");
    return;
  }

  let total = pricePerCup * quantity;
  let discount = 0;

  if (age < 18 || age > 60) {
    discount = total * 0.1;
  }

  // --- Part 3: Bill Splitter with Tip ---
  const people = parseInt(prompt("How many people splitting the bill? (1, 2, or 3)"));
  const tipPercent = parseInt(prompt("Tip percentage? (0, 5, 10, or 15)")) / 100;

  const tipAmount = (total - discount) * tipPercent;
  const finalTotal = total - discount + tipAmount;
  const perPerson = finalTotal / people;

  // --- Output ---
  const message =
    `Hello ${customerName}!\n` +
    `You ordered ${quantity} ${coffeeType}(s).\n` +
    `Original total: $${total.toFixed(2)}\n` +
    `Discount: $${discount.toFixed(2)}\n` +
    `Tip: $${tipAmount.toFixed(2)}\n` +
    `Total with Tip: $${finalTotal.toFixed(2)}\n` +
    `Split between ${people} people: $${perPerson.toFixed(2)} each`;

  alert(message);

  // Show in page
  const resultBox = document.getElementById("result");
  resultBox.innerHTML = message.replace(/\n/g, "<br>");
  resultBox.classList.remove("d-none");
}