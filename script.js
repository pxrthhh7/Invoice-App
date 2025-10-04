const products = [];
const form = document.getElementById("invoiceForm");
const tableBody = document.querySelector("#invoiceTable tbody");

const subtotalEl = document.getElementById("subtotal");
const discountTotalEl = document.getElementById("discountTotal");
const taxEl = document.getElementById("tax");
const grandTotalEl = document.getElementById("grandTotal");
const resetBtn = document.getElementById("resetBtn");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const qty = parseFloat(document.getElementById("quantity").value);
    const price = parseFloat(document.getElementById("price").value);
    const discount = parseFloat(document.getElementById("discount").value) || 0;

    const totalBeforeDiscount = qty * price;
    const discountAmount = (totalBeforeDiscount * discount) / 100;
    const finalTotal = totalBeforeDiscount - discountAmount;

    const item = {
        name,
        qty,
        price,
        discount,
        total: finalTotal,
        discountAmount
    };

    products.push(item);
    updateTable();
    form.reset();
});

function updateTable() {
    tableBody.innerHTML = "";

    let subtotal = 0;
    let totalDiscount = 0;

    products.forEach(p => {
        subtotal += p.total;
        totalDiscount += p.discountAmount;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.name}</td>
            <td>${p.qty}</td>
            <td>${p.price}</td>
            <td>${p.discount}</td>
            <td>${p.total.toFixed(2)}</td>
        `;
        tableBody.appendChild(tr);
    });

    const tax = subtotal * 0.18;
    const grandTotal = subtotal + tax;

    subtotalEl.textContent = `Subtotal: ${subtotal.toFixed(2)}`;
    discountTotalEl.textContent = `Total Discount: ${totalDiscount.toFixed(2)}`;
    taxEl.textContent = `Tax (18% GST): ${tax.toFixed(2)}`;
    grandTotalEl.textContent = `Grand Total: ${grandTotal.toFixed(2)}`;
}

resetBtn.addEventListener("click", () => {
    products.length = 0;
    tableBody.innerHTML = "";
    subtotalEl.textContent = "Subtotal: 0";
    discountTotalEl.textContent = "Total Discount: 0";
    taxEl.textContent = "Tax (18% GST): 0";
    grandTotalEl.textContent = "Grand Total: 0";
});
