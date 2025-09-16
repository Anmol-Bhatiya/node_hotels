const mongoose = require('mongoose');

const mongooseURL = 'mongodb://localhost:27017/hotel';

mongoose.connect(mongooseURL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');    
    })

    const db = mongoose.connection;
    
    db.on(('connected'), () => {
        console.log('MongoDB connected!');
    });
    db.on(('error'), (err) => {
        console.log('MongoDB connection error:', err);
    });
    db.on(('disconnected'), () => {
        console.log('MongoDB disconnected!');
    }); 

    module.exports = db;