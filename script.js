let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });

  let cartList = document.getElementById("cart");
  let item = document.createElement("li");

  item.textContent = name + " - ₦" + price;

  cartList.appendChild(item);
}

unction payWithPaystack() {
  let handler = PaystackPop.setup({
    key: 'YOUR_PUBLIC_KEY',
    email: customerEmail,
    amount: cartTotal * 100,
    currency: "NGN",
    callback: function(response) {
      alert('Transaction successful! Reference: ' + response.reference);
      
    },
    onClose: function() {
      alert('Transaction was not completed.');
    }
  });
  handler.openIframe();