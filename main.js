const { orders } = require("./orders");
const { calculateTotal } = require("./pricing");

function printReceipt(order) {
  const total = calculateTotal(order);
  console.log(`User ${order.userId}: ${order.item} = $${total}`);
}

for (const order of orders) {
  printReceipt(order);
}
