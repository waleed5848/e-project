$(document).ready(function() {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const title = urlParams.get('title');
    const images = urlParams.get('images');
    const price = urlParams.get('price');

    // Populate the page with product details
    let imageArray = [];
    if (title && images && price) {
        $('#product-title').text(decodeURIComponent(title));
        $('#product-price').text(`$${price}`);

        // Parse the images JSON string
        try {
            imageArray = JSON.parse(decodeURIComponent(images));
        } catch (e) {
            console.error('Error parsing images parameter:', e);
            imageArray = [
                'https://placehold.co/400x300?text=Not+Found',
                'https://placehold.co/400x300?text=Not+Found',
                'https://placehold.co/400x300?text=Not+Found'
            ];
        }

        // Set carousel images
        $('#carousel-image-1').attr('src', imageArray[0]).attr('alt', `${decodeURIComponent(title)} - View 1`);
        $('#carousel-image-2').attr('src', imageArray[1]).attr('alt', `${decodeURIComponent(title)} - View 2`);
        $('#carousel-image-3').attr('src', imageArray[2]).attr('alt', `${decodeURIComponent(title)} - View 3`);

        // Add error handling for image loading
        const $carouselImages = [$('#carousel-image-1'), $('#carousel-image-2'), $('#carousel-image-3')];
        $carouselImages.forEach(($img, index) => {
            $img.on('error', function() {
                $(this).attr('src', 'https://placehold.co/400x300?text=Image+Not+Found').attr('alt', 'Image Not Found');
            });
        });
    } else {
        // Fallback for missing parameters
        $('#product-title').text('Product Not Found');
        $('#product-price').text('N/A');
        $('#carousel-image-1').attr('src', 'https://placehold.co/400x300?text=Not+Found').attr('alt', 'Not Found');
        $('#carousel-image-2').attr('src', 'https://placehold.co/400x300?text=Not+Found').attr('alt', 'Not Found');
        $('#carousel-image-3').attr('src', 'https://placehold.co/400x300?text=Not+Found').attr('alt', 'Not Found');
    }

    // Add to cart functionality
    $('#add-to-cart').on('click', function() {
        if (!title || !price || !imageArray.length) {
            alert('Cannot add to cart: Product details are missing.');
            return;
        }

        const productName = decodeURIComponent(title);
        const productPrice = parseFloat(decodeURIComponent(price));
        const productImage = imageArray[0]; // Use the first image

        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find(item => item.name === productName);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1,
                size: 'N/A',
                color: 'N/A'
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`Added ${productName} to cart!`);
    });

    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});