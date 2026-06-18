// =====================
// DARK MODE
// =====================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}

// =====================
// TODO LIST
// =====================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    if (!taskList) return;

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <button onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {

    if (!taskInput) return;

    const task = taskInput.value.trim();

    if (task === "") return;

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();
}

if (addTaskBtn) {
    addTaskBtn.addEventListener("click", addTask);
}

renderTasks();

// =====================
// PRODUCTS
// =====================

const products = [

{
    name: "Python Course",
    category: "Programming",
    price: 999,
    rating: 4.8
},

{
    name: "JavaScript Course",
    category: "Programming",
    price: 1299,
    rating: 4.9
},

{
    name: "Data Analytics Course",
    category: "Analytics",
    price: 1499,
    rating: 4.7
},

{
    name: "HTML & CSS Course",
    category: "Web",
    price: 799,
    rating: 4.6
}

];

const productContainer =
document.getElementById("productContainer");

function displayProducts(data) {

    if (!productContainer) return;

    productContainer.innerHTML = "";

    data.forEach(product => {

        productContainer.innerHTML += `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price}</p>
            <p>Rating: ⭐ ${product.rating}</p>
        </div>
        `;
    });
}

displayProducts(products);

// =====================
// CATEGORY FILTER
// =====================

const categoryFilter =
document.getElementById("categoryFilter");

if (categoryFilter) {

    categoryFilter.addEventListener("change", () => {

        let filtered = products;

        if (categoryFilter.value !== "all") {

            filtered = products.filter(
                product =>
                product.category === categoryFilter.value
            );
        }

        displayProducts(filtered);
    });
}

// =====================
// SORTING
// =====================

const sortOption =
document.getElementById("sortOption");

if (sortOption) {

    sortOption.addEventListener("change", () => {

        let sorted = [...products];

        if (sortOption.value === "price") {

            sorted.sort(
                (a, b) => a.price - b.price
            );
        }

        if (sortOption.value === "rating") {

            sorted.sort(
                (a, b) => b.rating - a.rating
            );
        }

        displayProducts(sorted);
    });
}

// =====================
// CONTACT FORM
// =====================

const contactForm =
document.getElementById("contactForm");

const formMessage =
document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            formMessage.innerHTML =
                "Message Sent Successfully!";

            formMessage.style.color =
                "green";

            contactForm.reset();
        }
    );
}