$(document).ready(function() {
    // Initialize cart from localStorage or empty array
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Function to render cart items
    function renderCart() {
        const $cartItems = $('#cart-items');
        $cartItems.empty();
        let total = 0;

        if (cart.length === 0) {
            $cartItems.html('<div class="col-12 text-center text-muted">Your cart is empty.</div>');
            $('#cart-total').text('$0.00');
            return;
        }

        cart.forEach((item, index) => {
            const subtotal = (item.price * item.quantity).toFixed(2);
            total += parseFloat(subtotal);
            const cartItemHtml = `
                <div class="d-flex flex-row justify-content-between align-items-center p-2 cart-item mt-4 px-3 rounded">
                    <div class="product-details">
                        <span class="font-weight-bold">${item.name}</span>
                    </div>
                    <div class="d-flex flex-row align-items-center qty">
                        <i class="fa fa-minus text-danger decrease-qty" data-index="${index}"></i>
                        <h5 class="text-grey mt-1 mr-1 ml-1">${item.quantity}</h5>
                        <i class="fa fa-plus text-success increase-qty" data-index="${index}"></i>
                    </div>
                    <div>
                        <h5 class="text-grey">$${subtotal}</h5>
                    </div>
                    <div class="d-flex align-items-center">
                        <i class="fa fa-trash mb-1 text-danger remove-item" data-index="${index}"></i>
                    </div>
                </div>
            `;
            $cartItems.append(cartItemHtml);
        });

        $('#cart-total').text(`$${total.toFixed(2)}`);
    }

    // Function to save cart to localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Function to sort cart items
    function sortCart(sortType) {
        if (sortType === 'price-asc') {
            cart.sort((a, b) => a.price - b.price);
        } else if (sortType === 'price-desc') {
            cart.sort((a, b) => b.price - a.price);
        } else if (sortType === 'name-asc') {
            cart.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortType === 'name-desc') {
            cart.sort((a, b) => b.name.localeCompare(b.name));
        }
        renderCart();
        saveCart();
    }

    // Handle increase quantity
    $('#cart-items').on('click', '.increase-qty', function() {
        const index = $(this).data('index');
        cart[index].quantity += 1;
        renderCart();
        saveCart();
    });

    // Handle decrease quantity
    $('#cart-items').on('click', '.decrease-qty', function() {
        const index = $(this).data('index');
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            cart.splice(index, 1); // Remove item if quantity becomes 0
        }
        renderCart();
        saveCart();
    });

    // Handle remove item
    $('#cart-items').on('click', '.remove-item', function() {
        const index = $(this).data('index');
        cart.splice(index, 1);
        renderCart();
        saveCart();
    });

    // Handle sort options
    $('.sort-option').on('click', function(e) {
        e.preventDefault();
        const sortType = $(this).data('sort');
        $('#sortDropdown').text(`Sort by: ${$(this).text()}`);
        sortCart(sortType);
    });

    // Handle discount code
    $('#apply-discount').on('click', function() {
        const code = $('#discount-code').val().trim().toUpperCase();
        if (code === 'SAVE10') {
            alert('10% discount applied!');
            let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            total *= 0.9; // 10% discount
            $('#cart-total').text(`$${total.toFixed(2)}`);
        } else {
            alert('Invalid discount code.');
        }
    });

    // Handle proceed to pay
    $('#proceed-to-pay').on('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        $('#checkout-form').show();
    });

    // Handle payment form submission
    $('#payment-form').on('submit', function(e) {
        e.preventDefault();
        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const address = $('#address').val().trim();
        const cardNumber = $('#card-number').val().trim();
        const expiry = $('#expiry').val().trim();
        const cvc = $('#cvc').val().trim();

        if (name && email && address && cardNumber && expiry && cvc) {
            alert('Payment processed successfully!');
            cart = [];
            saveCart();
            renderCart();
            $('#checkout-form').hide();
            $('#payment-form')[0].reset();
        } else {
            alert('Please fill in all fields.');
        }
    });

    // Set current year in footer
    $('#currentYear').text(new Date().getFullYear());

    // Initial render
    renderCart();
});