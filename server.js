// server.js

const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db'); // Ensure this connects to your MongoDB
// const Person = require('./models/person'); // Mongoose model
const MenuItem = require('./models/MenuItem'); // Mongoose model


const app = express();

// Middleware
app.use(bodyParser.json());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('Welcome to my hotel');
});
// Save person data to MongoDB
// app.post('/people', async (req, res) => {
//   try {
//     const newPerson = new Person(data);
//     const response = await newPerson.save();
//     console.log('Data is saved successfully');
//     res.status(201).json(response);
//   } 
//   catch (error) {
//     console.log('error:', error);
//     res.status(500).json({ error: 'Failed to save data' });
//   }
// });
// Get all people data from MongoDB
// app.get('/people', async (req, res) => {
//   try {
//     const data = await Person.find();
//     console.log('Data retrieved successfully');
//     res.status(200).json(data);
//   }
//   catch (error) {
//     console.log('error:', error);
//     res.status(500).json({ error: 'Failed to retrieve data' });
//   }
// });


  // Add a new menu item
  app.post('/menu-items', async (req, res) => {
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
  app.get('/menu-items', async (req, res) => {
    try {
      const data = await MenuItem.find();
      console.log('Menu items retrieved successfully');
      res.status(200).json(data);
    } catch (error) {
      console.log('error:', error);
      res.status(500).json({ error: 'Failed to retrieve menu items' });
    }
  });


  // app.get('/people/:workType',async(req,res)=>{
  //   try{
  //   const worktype = req.params.workType;
  //     if(worktype== 'chif'|| worktype == 'manager'||worktype=='waiter'|| worktype=='Owner'){
  //       const response=await Person.find({work:worktype});
  //       console.log(response);
  //       res.status(200).json(response);

  //     }else{
  //       res.status(400).json({error:'Invalid work type'});
  //     }
  //   }catch(error){
  //     console.log('error:',error);
  //     res.status(500).json({error:'Failed to retrieve data'});
  //   }
  // })

      const personRoutes = require('./routes/personRoutes');
      const menuItemRoutes = require('./routes/menuitemRoutes');

      app.use('/person', personRoutes);
      app.use('/menu-items', menuItemRoutes);

// Start server
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});