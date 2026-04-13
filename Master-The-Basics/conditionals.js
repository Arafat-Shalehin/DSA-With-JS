// Conditional Statements

// Shop Discount

let finalPrice = Number(
  prompt("What is the total amount of shopping you did: "),
);

let dis = 0;

if (isNaN(finalPrice)) {
  console.log("Enter a valid number");
}

if (finalPrice < 0) {
  console.log("Enter Positive Value");
}

if (finalPrice > 0 && finalPrice <= 5000) {
  console.log("You got no discount on this purchase range");
  console.log("You have to pay ", finalPrice);
} else if (finalPrice > 5000 && finalPrice <= 7000) {
  console.log("You got 5% discount on your purchase");
  dis = 5;
} else if (finalPrice > 7000 && finalPrice <= 9000) {
  console.log("You got 10% discount on your purchase");
  dis = 10;
} else if (finalPrice > 9000) {
  console.log("You got 20% discount on your purchase");
  dis = 20;
}

console.log(
  "You have to pay: ",
  finalPrice - Math.floor(finalPrice * (dis / 100)),
);

// Bijli Bill Problem

// INR Denomination Problem

/**
 * Revise topics, and those are
 * ternary operators
 * nested ternary operators
 * switch cases
 */