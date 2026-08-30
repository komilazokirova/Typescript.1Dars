"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let product = {
    name: "Laptop",
    price: 800,
    quantity: 3,
    isAvailable: true
};
function getTotalPrice(product) {
    return product.price * product.quantity;
}
console.log(getTotalPrice(product));
//# sourceMappingURL=index.js.map