








const canteenName = "Campus Canteen";

const gstRate = 0.05;

let cart = {};

let customerName = "";




const foodMenu = [
    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80,
        emoji: "🍚"
    },

    {
        id: 2,
        name: "Chicken Biryani",
        price: 150,
        emoji: "🍛"
    },

    {
        id: 3,
        name: "Masala Dosa",
        price: 60,
        emoji: "🥞"
    },

    {
        id: 4,
        name: "Sandwich",
        price: 50,
        emoji: "🥪"
    },

    {
        id: 5,
        name: "Fresh Juice",
        price: 40,
        emoji: "🧃"
    }
];




function money(amount) {
    return "₹" + amount.toFixed(2);
}






function exploreVariableScope() {

    var oldStyle = "Example of var";

    let cartItems = 2;

    const sampleGST = 5;

    console.log("Global scope:", canteenName);

    console.log("var:", oldStyle);

    console.log("let:", cartItems);

    console.log("const:", sampleGST);


    

    function functionScope() {

        let temporaryBill = 230;

        console.log("Function scope:", temporaryBill);

    }

    functionScope();


    

    if (true) {

        let discount = 20;

        const tax = 5;

        console.log("Block scope:", discount, tax);

    }


    

    function outerFunction() {

        let total = 500;

        function innerFunction() {

            console.log("Lexical scope:", total);

        }

        innerFunction();

    }

    outerFunction();

    alert("Check the browser console for scope examples.");

}









function calculateItemTotal(price, quantity) {

    return price * quantity;

}




const calculateGST = function(amount) {

    return amount * gstRate;

};




const calculateDiscount = (amount) => {

    if (amount >= 200) {

        return amount * 0.10;

    }

    return 0;

};




function welcomeMessage() {

    alert("Welcome to " + canteenName);

}






const foodGrid = document.getElementById("foodGrid");

const cartItemsContainer =
    document.getElementById("cartItems");




function displayFoodMenu(items = foodMenu) {

    foodGrid.innerHTML = "";

    if (items.length === 0) {

        foodGrid.textContent = "No matching food items found.";

        return;

    }

    items.forEach(function(food) {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

            <div style="font-size:40px">
                ${food.emoji}
            </div>

            <h3>${food.name}</h3>

            <p>${money(food.price)}</p>

            <button
                class="add-btn"
                data-id="${food.id}">

                Add to Cart

            </button>

        `;


        

        card.addEventListener("mouseover", function() {

            card.style.transform = "translateY(-3px)";

        });


        

        card.addEventListener("mouseout", function() {

            card.style.transform = "translateY(0)";

        });


        

        card.addEventListener("dblclick", function() {

            alert(food.name + " costs " + money(food.price));

        });


        foodGrid.appendChild(card);

    });

}






function addToCart(foodId) {

    const food = foodMenu.find(function(item) {

        return item.id === Number(foodId);

    });

    if (!food) return;


    if (cart[food.id]) {

        cart[food.id].quantity++;

    } else {

        cart[food.id] = {

            ...food,

            quantity: 1

        };

    }


    renderCart();


    

    cartItemsContainer.dispatchEvent(
        new Event("cartUpdated")
    );

}






function renderCart() {

    cartItemsContainer.innerHTML = "";

    const cartArray = Object.values(cart);

    let subtotal = 0;

    let totalQuantity = 0;


    if (cartArray.length === 0) {

        cartItemsContainer.innerHTML =
            "<p>Your cart is empty.</p>";

    }


    cartArray.forEach(function(item) {

        const itemSubtotal =
            calculateItemTotal(item.price, item.quantity);

        subtotal += itemSubtotal;

        totalQuantity += item.quantity;


        const row = document.createElement("div");

        row.className = "cart-row";

        row.innerHTML = `

            <div>

                <strong>${item.name}</strong>

                <p>
                    Price: ${money(item.price)}
                    <br>
                    Subtotal: ${money(itemSubtotal)}
                </p>

            </div>


            <div class="qty-controls">

                <button
                    class="decrease-btn"
                    data-id="${item.id}">

                    -

                </button>

                <strong>${item.quantity}</strong>

                <button
                    class="increase-btn"
                    data-id="${item.id}">

                    +

                </button>

            </div>


            <button
                class="remove-btn"
                data-id="${item.id}">

                Remove

            </button>

        `;


        cartItemsContainer.appendChild(row);

    });


    

    const gst = calculateGST(subtotal);


    

    const discount = calculateDiscount(subtotal);


    

    const finalTotal = subtotal + gst - discount;


    document.getElementById("subtotal").textContent =
        money(subtotal);

    document.getElementById("gst").textContent =
        money(gst);

    document.getElementById("discount").textContent =
        "-" + money(discount);

    document.getElementById("finalTotal").textContent =
        money(finalTotal);


    document.getElementById("cartCount").textContent =
        totalQuantity + " items";

}






foodGrid.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-btn")) {

        addToCart(event.target.dataset.id);

    }

});






cartItemsContainer.addEventListener("click", function(event) {

    const id = Number(event.target.dataset.id);


    if (
        event.target.classList.contains("increase-btn")
        && cart[id]
    ) {

        cart[id].quantity++;

    }


    else if (
        event.target.classList.contains("decrease-btn")
        && cart[id]
    ) {

        cart[id].quantity--;

        if (cart[id].quantity <= 0) {

            delete cart[id];

        }

    }


    else if (
        event.target.classList.contains("remove-btn")
    ) {

        delete cart[id];

    }


    else {

        return;

    }


    renderCart();

});






const searchInput =
    document.getElementById("foodSearch");


searchInput.addEventListener("input", function() {

    const searchText =
        this.value.toLowerCase().trim();


    const filteredFoods = foodMenu.filter(function(food) {

        return food.name.toLowerCase().includes(searchText);

    });


    displayFoodMenu(filteredFoods);

});




searchInput.addEventListener("keyup", function(event) {

    document.getElementById("eventOutput").textContent =
        "Key released: " + event.key;

});




document.addEventListener("keydown", function(event) {

    if (event.target.tagName !== "INPUT") {

        document.getElementById("eventOutput").textContent =
            "Key pressed: " + event.key;

    }

});






const mouseArea =
    document.getElementById("mouseArea");


mouseArea.addEventListener("mouseover", function() {

    mouseArea.classList.add("active");

    document.getElementById("eventOutput").textContent =
        "Mouse entered the area.";

});


mouseArea.addEventListener("mouseout", function() {

    mouseArea.classList.remove("active");

    document.getElementById("eventOutput").textContent =
        "Mouse left the area.";

});


mouseArea.addEventListener("dblclick", function() {

    document.getElementById("eventOutput").textContent =
        "Double click detected.";

});






const demoNameInput =
    document.getElementById("demoName");


demoNameInput.addEventListener("focus", function() {

    demoNameInput.style.background = "#fff0e6";

});


demoNameInput.addEventListener("blur", function() {

    demoNameInput.style.background = "white";

});


document.getElementById("demoForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("eventOutput").textContent =
            "Form submitted by " + demoNameInput.value;

    });









document.getElementById("propertyBtn").onclick = function() {

    document.getElementById("triggerOutput").textContent =
        "DOM onclick event executed.";

};




function listenerDemo() {

    document.getElementById("triggerOutput").textContent =
        "addEventListener executed.";

}


document.getElementById("listenerBtn")
    .addEventListener("click", listenerDemo);




document.getElementById("removeListenerBtn")
    .addEventListener("click", function() {

        document.getElementById("listenerBtn")
            .removeEventListener("click", listenerDemo);

        document.getElementById("triggerOutput").textContent =
            "Event listener removed.";

    });




document.getElementById("autoAddBtn")
    .addEventListener("click", function() {

        const firstButton =
            document.querySelector(".add-btn");

        if (firstButton) {

            firstButton.click();

        }

    });




cartItemsContainer.addEventListener("cartUpdated", function() {

    document.getElementById("triggerOutput").textContent =
        "Cart updated using dispatchEvent().";

});




document.getElementById("customEventBtn")
    .addEventListener("click", function() {

        const orderEvent = new CustomEvent("orderPlacedDemo", {

            detail: {

                orderId: 101,

                status: "Success"

            }

        });


        document.dispatchEvent(orderEvent);

    });


document.addEventListener("orderPlacedDemo", function(event) {

    document.getElementById("triggerOutput").textContent =
        "Order ID: " + event.detail.orderId +
        ", Status: " + event.detail.status;

});









document.getElementById("alertBtn")
    .addEventListener("click", function() {

        alert("Welcome to Campus Canteen!");

        document.getElementById("popupOutput").textContent =
            "Alert executed.";

    });




document.getElementById("confirmBtn")
    .addEventListener("click", function() {

        const answer = confirm("Do you want to continue?");

        if (answer) {

            document.getElementById("popupOutput").textContent =
                "You selected OK.";

        } else {

            document.getElementById("popupOutput").textContent =
                "You selected Cancel.";

        }

    });




document.getElementById("promptBtn")
    .addEventListener("click", function() {

        const name = prompt("Enter your name:");

        if (name && name.trim()) {

            document.getElementById("popupOutput").textContent =
                "Welcome " + name + "!";

        } else {

            document.getElementById("popupOutput").textContent =
                "No name entered.";

        }

    });






document.getElementById("placeOrderBtn")
    .addEventListener("click", function() {


        const items = Object.values(cart);


        if (items.length === 0) {

            alert("Your cart is empty!");

            return;

        }


        

        const confirmed = confirm(
            "Do you want to place your order?"
        );


        if (!confirmed) {

            document.getElementById("orderStatus").textContent =
                "Order cancelled.";

            return;

        }


        

        const enteredName = prompt(
            "Enter your name:"
        );


        if (
            enteredName === null ||
            enteredName.trim() === ""
        ) {

            document.getElementById("orderStatus").textContent =
                "Please enter your name.";

            return;

        }


        customerName = enteredName.trim();


        const finalAmount =

            Number(

                document.getElementById("finalTotal")
                    .textContent.replace("₹", "")

            );


        document.getElementById("orderStatus").textContent =

            "Thank you " + customerName +
            "! Your order total is " +
            money(finalAmount);


        

        document.dispatchEvent(

            new CustomEvent("orderPlaced", {

                detail: {

                    customer: customerName,

                    amount: finalAmount

                }

            })

        );


        alert(
            "Order placed successfully, " +
            customerName + "!"
        );


        cart = {};

        renderCart();

    });




document.addEventListener("orderPlaced", function(event) {

    console.log(
        "Order placed:",
        event.detail.customer,
        event.detail.amount
    );

});




document.getElementById("clearCartBtn")
    .addEventListener("click", function() {

        cart = {};

        renderCart();

        document.getElementById("orderStatus").textContent =
            "Cart cleared.";

    });






(function initializeCanteen() {

    console.log("Campus Canteen Initialized");

    displayFoodMenu();

    renderCart();

})();






document.getElementById("scopeBtn")
    .addEventListener("click", exploreVariableScope);


document.getElementById("declarationBtn")
    .addEventListener("click", function() {

        document.getElementById("functionOutput").textContent =

            "100 x 2 = ₹" +
            calculateItemTotal(100, 2);

    });


document.getElementById("expressionBtn")
    .addEventListener("click", function() {

        document.getElementById("functionOutput").textContent =

            "GST on ₹500 = " +
            money(calculateGST(500));

    });


document.getElementById("arrowBtn")
    .addEventListener("click", function() {

        document.getElementById("functionOutput").textContent =

            "Discount on ₹500 = " +
            money(calculateDiscount(500));

    });


document.getElementById("anonymousBtn")
    .addEventListener("click", function() {

        document.getElementById("functionOutput").textContent =
            "Anonymous function executed.";

    });


document.getElementById("iifeBtn")
    .addEventListener("click", function() {

        (function() {

            document.getElementById("functionOutput").textContent =
                "IIFE executed.";

        })();

    });




document.addEventListener("DOMContentLoaded", function() {

    console.log("HTML document loaded.");

});


window.addEventListener("resize", function() {

    console.log("Window width:", window.innerWidth);

});


window.addEventListener("load", function() {

    console.log("Page fully loaded.");

});
particlesJS("particles-js", {
    particles: {
        number: {
            value: 60
        },
        color: {
            value:"#0e0bb8"
        },
        shape: {
            type: "star"
        },
        opacity: {
            value: 1.0
        },
        size: {
            value: 2
        },
        move: {
            enable: true,
            speed: 3
        },
        onhover:{
            enable: true,
            mode:"repulse"

        }
    }
});
