const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

export async function placeOrder(orderDetails) {
  await wait(900);
  if (!orderDetails.payment.cardNumber || !orderDetails.shipping.email) {
    throw new Error("Order details are incomplete.");
  }
  return {
    id: `SQ-${Math.floor(100000 + Math.random() * 900000)}`,
    total: orderDetails.total,
  };
}

export async function getOrderHistory() {
  await wait(500);
  return [
    {
      id: "SQ-804213",
      date: "Nov 12, 2026",
      status: "Delivered",
      total: 182,
      items: 3,
    },
    {
      id: "SQ-771904",
      date: "Sep 28, 2026",
      status: "Delivered",
      total: 96,
      items: 1,
    },
    {
      id: "SQ-701552",
      date: "Aug 07, 2026",
      status: "Returned",
      total: 64,
      items: 2,
    },
  ];
}
