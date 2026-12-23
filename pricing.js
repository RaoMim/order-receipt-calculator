// getOrderTotal adds shipping to the item cost.
function getOrderTotal(order) {
  const subtotal = order.price * order.quantity;
  const total = subtotal + Number(order.shipping);
  return total;
}

module.exports = { getOrderTotal };
