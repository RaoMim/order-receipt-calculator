const { orders } = require("./orders");
const { getOrderTotal } = require("./pricing");

function printReceipt(order) {
  const total = getOrderTotal(order);
  console.log(`User ${order.userId}: ${order.item} = $${total}`);
}

for (const order of orders) {
  printReceipt(order);
}
