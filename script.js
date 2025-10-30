document.addEventListener("DOMContentLoaded", () => {
  const bookingForm = document.getElementById("bookingForm");
  const trainResults = document.getElementById("trainResults");

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get user input
    const fromCity = document.getElementById("fromCity").value;
    const fromStation = document.getElementById("fromStation").value;
    const toCity = document.getElementById("toCity").value;
    const toStation = document.getElementById("toStation").value;

    // Dummy Train Data
    const trains = [
      { name: "Express 101", time: "06:00 AM", seats: 120 },
      { name: "Superfast 202", time: "09:30 AM", seats: 75 },
      { name: "Rajdhani 303", time: "01:15 PM", seats: 50 },
      { name: "Shatabdi 404", time: "07:00 PM", seats: 20 }
    ];

    // Clear previous results
    trainResults.innerHTML = "";

    // Show heading
    trainResults.innerHTML = `
      <h2>Available Trains</h2>
      <p>From <strong>${fromCity} (${fromStation})</strong> → 
         To <strong>${toCity} (${toStation})</strong></p>
    `;

    // Display train list
    trains.forEach(train => {
      const div = document.createElement("div");
      div.classList.add("train-card");
      div.innerHTML = `
        <h3>${train.name}</h3>
        <p><strong>Departure:</strong> ${train.time}</p>
        <p><strong>Seats Available:</strong> ${train.seats}</p>
        <button onclick="alert('Seat booked on ${train.name}')">Book Now</button>
      `;
      trainResults.appendChild(div);
    });

    // Make results visible
    trainResults.style.display = "block";
  });
});