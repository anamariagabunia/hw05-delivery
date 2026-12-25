// delivery.js - Figures out the delivery fee and whether it's on the house
// Rules: Members or 50+ orders ride free; otherwise 3 + 0.5 per km
// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;
// calculation
const dropStart = 3;
const ratePerKm = 0.5;
const meterFee = dropStart + distanceKm * ratePerKm;

// decision
let shippingCost;
let deliveryStatus;

if (isMember || orderTotal >= 50) {
  shippingCost = 0;
  deliveryStatus = "on the house";
} else {
  shippingCost = meterFee;
  deliveryStatus = "paid delivery"; 
}

const finalTotal = orderTotal + shippingCost;

// result
console.log(
  `Result: ${deliveryStatus} — shipping cost: ${shippingCost} (total to pay: ${finalTotal}).`
);