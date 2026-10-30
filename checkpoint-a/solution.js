import { findAllOrders, findOrderById } from "./orders-db.js";

// 1. Load all orders
export async function loadOrders() {
  return await findAllOrders();
}

// 2. Filter orders from Mansoura with pending status
export function myOrders(orders) {
  return orders.filter(
    order => order.city === "Mansoura" && order.status === "pending"
  );
}

// 3. Calculate total revenue
export function summarize(orders) {
  return orders.reduce(
    (total, order) => total + order.price * order.quantity,
    0
  );
}

// 4. Find and describe an order
export async function describeOrder(id) {
  try {
    const order = await findOrderById(id);

    return `${order.student} ordered ${order.quantity} x ${order.item}`;
  } catch {
    return `No order with id ${id}`;
  }
}

// 5. Convert orders to JSON text
export function toJsonLines(orders) {
  return JSON.stringify(
    orders.map(({ student, item }) => ({ student, item }))
  );
}