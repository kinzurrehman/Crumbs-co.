// Crumbs & Co. - simple form demonstration
// This script checks the form and displays a message in the browser.
// It does not send or save customer information.

const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.getElementById("customerName").value.trim();
    const selectedProduct = document.getElementById("product").value;
    const quantity = document.getElementById("quantity").value;
    const formNotice = document.getElementById("formNotice");

    if (customerName === "" || selectedProduct === "") {
      formNotice.style.display = "block";
      formNotice.textContent = "Please complete the required fields.";
      return;
    }

    formNotice.style.display = "block";
    formNotice.textContent =
      "Thank you, " + customerName + "! Your sample request for " +
      quantity + " " + selectedProduct + "(s) has been recorded on this page.";
    orderForm.reset();
  });
}
