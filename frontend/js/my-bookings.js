
async function renderBookings() {
  const container = document.getElementById("bookings-list");

  try {
    const bookings = await getBookings();
    const rooms = await getRooms();

    container.replaceChildren();

    if (bookings.length === 0) {
      container.textContent = "You have no bookings yet.";
      return;
    }

    bookings.forEach((booking) => {
      const room = rooms.find((r) => r.id === booking.roomId);

      const item = document.createElement("div");
      item.className = "booking-item";

      const details = document.createElement("div");

      const heading = document.createElement("h3");
      heading.textContent = room ? room.name : booking.roomId;
      details.appendChild(heading);

      const lines = [
        "Club: " + booking.clubName,
        "Date: " + booking.date,
        "Time: " + booking.startTime + " - " + booking.endTime,
        "Purpose: " + booking.purpose
      ];

      lines.forEach((line) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        details.appendChild(paragraph);
      });

      const button = document.createElement("button");
      button.textContent = "Cancel";
      button.dataset.id = booking.id;

      button.addEventListener("click", () => {
        handleCancelClick(booking.id);
      });

      item.appendChild(details);
      item.appendChild(button);
      container.appendChild(item);
    });
  } catch (error) {
    container.textContent = error.message;
  }
}

async function handleCancelClick(bookingId) {
  try {
    await deleteBooking(bookingId);
    await renderBookings();
  } catch (error) {
    alert(error.message);
  }
}

document.addEventListener("DOMContentLoaded", renderBookings);
