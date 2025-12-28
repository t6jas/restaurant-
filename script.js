window.onload = () => {
    getMenu();
};

async function getMenu() {
    try {
        const response = await fetch('https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json');
        const data = await response.json();
        
        const foodList = document.getElementById('food-list');
        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'food-card';
            card.innerHTML = `
                <img src="${item.imgSrc}" alt="${item.name}">
                <div class="food-info">
                    <div class="food-details">
                        <h4>${item.name}</h4>
                        <p class="price">$${item.price}/-</p>
                    </div>
                    <button class="add-btn">+</button>
                </div>
            `;
            foodList.appendChild(card);
        });

        startOrderProcess();
    } catch (error) {
        console.error("Error fetching menu:", error);
    }
}

function TakeOrder() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const burgers = [
                { id: 1, name: "Cheeseburger", price: 5.99 },
                { id: 2, name: "Classic Burger", price: 4.99 },
                { id: 3, name: "Veggie Burger", price: 5.49 }
            ];
            resolve({ order_items: burgers });
        }, 2500);
    });
}

function orderPrep() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ order_status: true, paid: false });
        }, 1500);
    });
}

function payOrder() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ order_status: true, paid: true });
        }, 1000);
    });
}

function thankyouFnc() {
    alert("thankyou for eating with us today!");
}

async function startOrderProcess() {
    try {
        const order = await TakeOrder();
        console.log("Order Received:", order);

        const prepStatus = await orderPrep();
        console.log("Preparation Status:", prepStatus);

        const paymentStatus = await payOrder();
        console.log("Payment Status:", paymentStatus);

        if (paymentStatus.paid) {
            thankyouFnc();
        }
    } catch (error) {
        console.error("Process interrupted:", error);
    }
}