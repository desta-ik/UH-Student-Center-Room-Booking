
const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

router.get("/", (req, res) => {
  const bookings = readData("bookings.json");
  res.json(bookings);
});

router.post("/", (req, res) => {
  const {
    roomId,
    clubName,
    date,
    startTime,
    endTime,
    purpose
  } = req.body;

  if (!roomId || !clubName || !date || !startTime || !endTime || !purpose) {
    return res.status(400).json({
      error: "Please fill in all required fields."
    });
  }

  const rooms = readData("rooms.json");

  if (!rooms.some((room) => room.id === roomId)) {
    return res.status(404).json({
      error: "Room not found."
    });
  }

  if (endTime <= startTime) {
    return res.status(400).json({
      error: "End time must be after start time."
    });
  }

  const bookings = readData("bookings.json");

  const conflict = bookings.some((booking) =>
    booking.roomId === roomId &&
    booking.date === date &&
    startTime < booking.endTime &&
    endTime > booking.startTime
  );

  if (conflict) {
    return res.status(409).json({
      error: "This room is already booked for that time."
    });
  }

  const newBooking = {
    id: Date.now().toString(),
    roomId,
    clubName,
    date,
    startTime,
    endTime,
    purpose
  };

  bookings.push(newBooking);

  writeData("bookings.json", bookings);

  res.status(201).json(newBooking);
});

router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");

  const updatedBookings = bookings.filter(
    (booking) => booking.id !== req.params.id
  );

  if (updatedBookings.length === bookings.length) {
    return res.status(404).json({
      error: "Booking not found"
    });
  }

  writeData("bookings.json", updatedBookings);

  res.status(200).json({
    message: "Booking canceled"
  });
});

module.exports = router;
