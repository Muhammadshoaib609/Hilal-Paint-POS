let subtotal = 0;
let invoiceCounter = 101;

// Set today's date automatically on load
document.getElementById("current-date").innerText = new Date().toLocaleDateString();

// Add a new item row to the bill
function addItem() {
    const name = document.getElementById("item-name").value;
    const qty = Number(document.getElementById("item-qty").value);
    const price = Number(document.getElementById("item-price").value);

    if (name === "" || qty <= 0 || price <= 0) {
        alert("Please enter valid item name, quantity, and price!");
        return;
    }

    const amount = qty * price;
    subtotal += amount;

    const row = `<tr>
        <td>${name}</td>
        <td>${qty}</td>
        <td>Rs. ${price}</td>
        <td>Rs. ${amount}</td>
    </tr>`;
    document.getElementById("bill-items").innerHTML += row;

    updateTotals();

    // Clear input fields
    document.getElementById("item-name").value = "";
    document.getElementById("item-qty").value = "";
    document.getElementById("item-price").value = "";
}

// Calculate Tax, Discount, and Grand Total
function updateTotals() {
    const tax = subtotal * 0.10;
    const discount = Number(document.getElementById("discount-input").value) || 0;
    const grandTotal = subtotal + tax - discount;

    document.getElementById("subtotal").innerText = subtotal;
    document.getElementById("tax").innerText = tax.toFixed(0);
    document.getElementById("discount-display").innerText = discount;
    document.getElementById("grand-total").innerText = grandTotal > 0 ? grandTotal.toFixed(0) : 0;
}

// Reset everything for the next customer
function newBill() {
    subtotal = 0;
    invoiceCounter++;
    document.getElementById("inv-no").innerText = "INV-" + invoiceCounter;
    document.getElementById("customer-name").value = "";
    document.getElementById("discount-input").value = "0";
    document.getElementById("bill-items").innerHTML = "";
    updateTotals();
}