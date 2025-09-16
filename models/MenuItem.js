const Mongoose = require('mongoose');

const menuItemSchema = new Mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true ,  },
    taste: { type: String, required: true ,enum : ['sweet', 'spicy', 'savory', 'bitter', 'sour']  },
    is_drink: { type: Boolean, default: 'false' },
    ingredients: { type: [String], default: []   },
    num_sales: { type: Number, default: 0 },

}, { timestamps: true });
const MenuItem = Mongoose.model('MenuItem', menuItemSchema);
module.exports = MenuItem;