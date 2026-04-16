const mongoose = require('mongoose');
const { Schema } = mongoose;

const AddressSchema = new Schema({
  street: { type: String },
  city: { type: String },
  state: { type: String },
  postalCode: { type: String },
  country: { type: String },
}, { _id: false });

const ProductSchema = new Schema({
  // productId may be a Mongo ObjectId or a numeric/local id from frontend
  productId: { type: Schema.Types.Mixed, required: false },
  name: { type: String, required: true },
  productName: { type: String },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
}, { _id: false });

// Unified order schema supporting both controller and route usages
const OrderSchema = new Schema({
  // canonical user reference used by controllers
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  // alternate field used in some routes
  userId: { type: Schema.Types.ObjectId, ref: 'User' },

  // customer details (used by placeOrder controller)
  customerName: { type: String },
  email: { type: String },
  phone: { type: String },
  deliveryAddress: { type: AddressSchema },

  // products array (supports both `name` and `productName` keys)
  products: { type: [ProductSchema], default: [] },

  // totals (some code uses totalAmount, other uses totalPrice)
  totalAmount: { type: Number },
  totalPrice: { type: Number },

  // status fields (normalize both usages)
  status: {
    type: String,
    enum: ['pending', 'processing', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
  },
  orderStatus: { type: String },

  paymentMethod: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);

