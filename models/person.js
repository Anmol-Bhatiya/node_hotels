const mongoose = require('mongoose');
const { MdOilBarrel } = require('react-icons/md');

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    work: {
        type: String,
        required: true,
        enum:['cheif','waiter','manager','Owner']
    
    },
    mobile: {
    type: String,
    required: true,
    unique: true,
    match: [/^\d{10}$/, 'Please enter a valid 10-digit mobile number']
          },

    email: {
        type: String,
        required: true,
        unique: true
    },
    address: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },


});

const Person = mongoose.model('Person', personSchema);
module.exports = Person;