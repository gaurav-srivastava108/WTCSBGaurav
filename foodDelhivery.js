function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

//  1️⃣ place order
function placeOrder(item, delay) {
  return wait(delay).then(() => {
    console.log("Order confirmed:", item);
    return 101; // orderId
  });
}

// 2️⃣ assign rider
function assignRider(orderId, delay) {
  return wait(delay).then(() => {
    console.log("Rider assigned");
    return 501; // riderId
  });
}

// 3️⃣ pickup order
function pickupOrder(riderId, delay) {
  return wait(delay).then(() => {
    console.log("On the way");
    return 101; // orderId again
  });
}

// 4️⃣ deliver order
function deliverOrder(orderId, delay) {
  return wait(delay).then(() => {
    console.log("Delivered");
  });
}

// 🔗 Promise chaining
placeOrder("Pizza", 1000)
  .then(orderId => assignRider(orderId, 2000))
  .then(riderId => pickupOrder(riderId, 2000))
  .then(orderId => deliverOrder(orderId, 3000))
  .catch(err => console.log("Error:", err))
  .finally(() => console.log("Tracking closed"));