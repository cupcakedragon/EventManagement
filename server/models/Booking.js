const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
{
customerName: {
type: String,
required: true,
},
email: {
type: String,
required: true,
},
service: {
type: String,
required: true,
},
packageName: {
type: String,
required: true,
},
eventDate: {
type: String,
required: true,
},
customization: {
type: String,
},
amount: {
type: Number,
required: true,
},


// NEW FIELD
status: {
  type: String,
  enum: ["Pending", "Confirmed", "Rejected"],
  default: "Pending",
},


},
{ timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
