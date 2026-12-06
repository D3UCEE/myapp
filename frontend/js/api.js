// api.js
//
// This file is the ONLY place that talks to the backend.
// rooms.js / booking.js / my-bookings.js all call the functions below -
// they never use fetch() directly. This keeps things organized and
// makes Stage 3 (integration) simple: you only edit this one file.
//
// STAGE 1 (Frontend only, no backend yet):
//   Leave this file as-is. The functions below return hardcoded
//   "mock" data so you can build and style your pages first.
//
// STAGE 3 (Integration):
//   Replace the body of each function with a real fetch() call to
//   your Express server, started with "npm start" at http://localhost:3000.
//   Examples are shown in the comments below each function.

// ---------- Mock data used only in Stage 1 ----------

// ---------- Rooms ----------

async function getRooms() {
  const response = await fetch("/api/rooms");
  return await response.json();
}

async function getRoomById(id) {
   const response = await fetch(`/api/rooms/${id}`);
  return await response.json();
}

// ---------- Bookings ----------

async function getBookings() { 
  const response = await fetch("/api/bookings");
  return await response.json();
}
async function createBooking(bookingData) {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });

  if (!response.ok) {
    throw new Error("Could not create booking");
  }

  return await response.json();
}

async function deleteBooking(id) {
  const response = await fetch(`/api/bookings/${id}`, { method: "DELETE" });

  if (!response.ok) {
    throw new Error("Could not cancel booking");
  }
}
