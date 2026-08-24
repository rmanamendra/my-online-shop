let cart = [];


function addToCart(name, price) {

    const existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(name + " added to your cart!");
}


function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");


    cartItems.innerHTML = "";


    let total = 0;

    let itemCount = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }


    cart.forEach((product, index) => {

        total += product.price * product.quantity;

        itemCount += product.quantity;


        const item = document.createElement("div");

        item.className = "cart-item";


        item.innerHTML = `

            <div>

                <strong>${product.name}</strong>

                <br>

                $${product.price.toFixed(2)}

            </div>


            <div class="quantity">

                <button onclick="decreaseQuantity(${index})">
                    -
                </button>


                ${product.quantity}


                <button onclick="increaseQuantity(${index})">
                    +
                </button>

            </div>


            <button
                class="remove-button"
                onclick="removeFromCart(${index})">

                Remove

            </button>

        `;


        cartItems.appendChild(item);

    });


    cartCount.textContent = itemCount;

    cartTotal.textContent = total.toFixed(2);

}


function increaseQuantity(index) {

    cart[index].quantity++;

    updateCart();

}


function decreaseQuantity(index) {

    cart[index].quantity--;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    updateCart();

}


function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


function openCart() {

    document.getElementById("cart").style.display = "flex";

}


function closeCart() {

    document.getElementById("cart").style.display = "none";

}


function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    alert(
        "Checkout is not connected yet. We can add real payments next!"
    );

}