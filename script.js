
// LOAD SERVICES FROM CSV
async function loadServices() {
    const serviceList = document.getElementById("service-list");
    const serviceDropdown = document.getElementById("selected-service");

    try {
        const response = await fetch("data/practice-data.csv");

        if (!response.ok) {
            throw new Error("CSV file not found");
        }

        const csvText = await response.text();
        const rows = csvText.trim().split(/\r?\n/);
        const headers = rows[0].split(",").map(item => item.trim());

        serviceList.innerHTML = "";
        serviceDropdown.innerHTML =
            '<option value="">Choose a service</option>';

        rows.slice(1).forEach(row => {
            const values = row.split(",").map(item => item.trim());

            if (values.length !== headers.length) return;

            const service = {};

            headers.forEach((header, index) => {
                service[header] = values[index];
            });

            // SERVICE CARD
            const card = document.createElement("div");
            card.className = "service-card";

            const heading = document.createElement("h3");
            heading.textContent = service.name || "Service";

            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " + (service.duration_min || "N/A") + " minutes";

            const price = document.createElement("p");
            price.textContent =
                "Price: ₹" + (service.price || "N/A");

            const slot = document.createElement("p");
            slot.textContent =
                "Available Slot: " + (service.available_slot || "N/A");

            card.append(heading, duration, price, slot);
            serviceList.appendChild(card);

            // BOOKING DROPDOWN
            const option = document.createElement("option");
            option.value = service.name;
            option.textContent = service.name;
            serviceDropdown.appendChild(option);
        });

    } catch (error) {
        serviceList.textContent =
            "Unable to load services. Please check the data file.";
        console.error(error);
    }
}


// BOOKING FORM
const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName =
        document.getElementById("customer-name").value.trim();

    const selectedService =
        document.getElementById("selected-service").value;

    const bookingDate =
        document.getElementById("booking-date").value;

    const bookingSlot =
        document.getElementById("booking-slot").value.trim();

    if (!customerName || !selectedService ||
        !bookingDate || !bookingSlot) {
        alert("Please fill all the fields!");
        return;
    }

    // CHECK BOOKING DATE
    const today = new Date().toISOString().split("T")[0];

    if (bookingDate < today) {
        alert("Please select today or a future date!");
        return;
    }

    const booking = {
        name: customerName,
        service: selectedService,
        date: bookingDate,
        slot: bookingSlot
    };

    let bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    document.getElementById("booking-message").textContent =
        "Booking submitted successfully!";

    bookingForm.reset();

    // UPDATE MY BOOKINGS
    displayBookings();
});


// RUN WEBSITE
loadServices();

// DISPLAY MY BOOKINGS
function displayBookings() {
    const bookingList = document.getElementById("booking-list");

    const bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.textContent = "No bookings yet.";
        return;
    }

    bookings.forEach((booking, index) => {
        const card = document.createElement("div");
        card.className = "service-card";

        const heading = document.createElement("h3");
        heading.textContent = "Booking " + (index + 1);

        const name = document.createElement("p");
        name.textContent = "Name: " + booking.name;

        const service = document.createElement("p");
        service.textContent = "Service: " + booking.service;

        const date = document.createElement("p");
        date.textContent = "Date: " + booking.date;

        const slot = document.createElement("p");
        slot.textContent = "Slot: " + booking.slot;

        card.append(heading, name, service, date, slot);
        bookingList.appendChild(card);
    });
}

displayBookings();
