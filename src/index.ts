let product: {
    name: string;
    price: number;
    quantity: number;
    isAvailable: boolean;
} = {
    name: "Laptop",
    price: 800,
    quantity: 3,
    isAvailable: true
};
function getTotalPrice(product: {
    name: string;
    price: number;
    quantity: number;
    isAvailable: boolean;
}): number {
    return product.price * product.quantity;
}

console.log(getTotalPrice(product));