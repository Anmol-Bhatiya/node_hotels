const express=require('express');
 const router=express.Router();
 const Person = require('./../models/person'); // Mongoose model


 router.post('/', async (req, res) => {
  try {
  const newPerson = new Person(req.body);
    const response = await newPerson.save();
    console.log('Data is saved successfully');
    res.status(201).json(response);
  } 
  catch (error) {
    console.log('error:', error);
    res.status(500).json({ error: 'Failed to save data' });
  }
});

router.get('/', async (req, res) => {
  try {
    const data = await Person.find();
    console.log('Data retrieved successfully');
    res.status(200).json(data);
  }
  catch (error) {
    console.log('error:', error);
    res.status(500).json({ error: 'Failed to retrieve data' });
  }
});

router.get('/:workType',async(req,res)=>{
    try{
    const worktype = req.params.workType;
      if(worktype== 'chif'|| worktype == 'manager'||worktype=='waiter'|| worktype=='Ower'){
        const response=await Person.find({work:worktype});
        console.log(response);
        res.status(200).json(response);

      }else{
        res.status(400).json({error:'Invalid work type'});
      }
    }catch(error){
      console.log('error:',error);
      res.status(500).json({error:'Failed to retrieve data'});
    }
  })


    module.exports=router;

  // Update a person by ID
  router.put('/:id', async (req, res) => {
    try {
      const personId = req.params.id;
      const updatedData = req.body;
      const updatedPerson = await Person.findByIdAndUpdate(personId, updatedData, {
        new: true,
        runValidators: true
      });
      if (!updatedPerson) {
        return res.status(404).json({ error: 'Person not found' });
      }
      res.status(200).json(updatedPerson);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update person' });
    }
  });

  // Delete a person by ID 
  
  router.delete('/:id', async (req, res) => {
    try {
      const personId = req.params.id;
      const deletedPerson = await Person.findByIdAndDelete(personId);
      if (!deletedPerson) {
        return res.status(404).json({ error: 'Person not found' });
      }
      res.status(200).json({ message: 'Person deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete person' });
    }
  });