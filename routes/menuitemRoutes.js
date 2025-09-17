const express = require('express');
const router = express.Router();
const MenuItem = require('./../models/MenuItem'); // Mongoose model 
const Person = require('../models/person');

// Add a new menu item
router.post('/', async (req, res) => {
    try {
      const data = req.body;
      const newMenuItem = new MenuItem(data);
      const response = await newMenuItem.save();
      console.log('Menu item saved successfully');
      res.status(201).json(response);
    } catch (error) {
      console.log('error:', error);
      res.status(500).json({ error: 'Failed to save menu item' });
    }
  });

  // Get all menu items
  router.get('/', async (req, res) => {
    try {
      const data = await MenuItem.find();
      console.log('Menu items retrieved successfully');
      res.status(200).json(data);
    } catch (error) {
      console.log('error:', error);
      res.status(500).json({ error: 'Failed to retrieve menu items' });
    }
  });

  router.put('/:id', async (req, res) => {
    try {
        const personId = req.params.id;
        const updatedData = req.body;

        const response = await Person.findByIdAndUpdate(personId, updatedData, 
            { 
                new: true , 
                runValidators: true
             });
             if (!updatedPerson) {
                return res.status(404).json({ error: 'Person not found' });
             }

             console.log('Data updated successfully');
             res.status(200).json(response);

    }catch (error) {
        console.log('error:', error);

    }

    })

    // commented added by me

module.exports = router;