// booking.js
//
// Handles the "Book a Room" form on booking.html.
// Use rooms.js as your reference for how to fetch data and build
// HTML with template strings.

async function populateRoomSelect() {
  const select = document.getElementById("room-select");
const rooms = await getRooms();
rooms.forEach((room)=>{
  const option=document.createElement("option");
  option.value=room.id;
  option.textContent=room.name;
  select.appendChild(option);
});
  // TODO:
  // 1. Call getRooms() from api.js
  // 2. For each room, create an <option value="ROOM_ID">ROOM_NAME</option>
  // 3. Append the options to `select`
}

async function handleBookingSubmit(event) {
  event.preventDefault();
  const form = event.target;

  const statusEl = document.getElementById("form-status");
  const bookingData = {
    roomId: document.getElementById("room-select").value,
    clubName: document.getElementById("club-name").value,
    date: document.getElementById("date").value,
    startTime: document.getElementById("start-time").value,
    endTime: document.getElementById("end-time").value,
    purpose: document.getElementById("purpose").value,
  };
  try {
    await createBooking(bookingData);
    statusEl.textContent = "Booking created!";
    statusEl.className = "status-message success";
    form.reset();
  } catch (error) {
    statusEl.textContent = "Could not create booking. Please try again.";
    statusEl.className = "status-message error";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateRoomSelect();
  document
    .getElementById("booking-form")
    .addEventListener("submit", handleBookingSubmit);
});
