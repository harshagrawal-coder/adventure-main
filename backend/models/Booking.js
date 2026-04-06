import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  guestName: {
    type: String,
    required: [true, "Please provide guest name"],
  },
  guestEmail: {
    type: String,
    required: [true, "Please provide guest email"],
  },
  guestPhone: String,
  tour: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tour",
    required: true,
  },
  tourName: String,
  travelDate: {
    type: Date,
    required: true,
  },
  guests: {
    adults: { type: Number, default: 1 },
    children: { type: Number, default: 0 },
  },
  amount: {
    type: Number,
    required: true,
  },
  discount: {
    type: Number,
    default: 0,
  },
  finalAmount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "confirmed", "cancelled", "completed"],
    default: "pending",
  },
  paymentStatus: {
    type: String,
    enum: ["unpaid", "paid", "refunded", "partial"],
    default: "unpaid",
  },
  paymentMethod: String,
  paymentId: String,
  specialRequests: String,
  bookedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
