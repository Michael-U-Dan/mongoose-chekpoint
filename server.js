require('dotenv').config(); // To read .env file
const mongoose = require('mongoose');
const Person = require('./models/person');

// Connect to MongoDB using Mongoose
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("✅ Connected to MongoDB!");
  // You can call your functions here
}).catch(err => {
  console.error("❌ MongoDB connection error:", err);
});



const createAndSavePerson = () => {
  const person = new Person({
    name: 'Alice',
    age: 28,
    favoriteFoods: ['Pizza', 'Ice Cream']
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log('📌 Person saved:', data);
  });
};




createAndSavePerson();



const createManyPeople = () => {
  const people = [
    { name: 'John', age: 25, favoriteFoods: ['Tacos'] },
    { name: 'Mary', age: 30, favoriteFoods: ['Burritos'] },
    { name: 'Steve', age: 40, favoriteFoods: ['Steak'] },
  ];

  Person.create(people, (err, data) => {
    if (err) return console.error(err);
    console.log('📌 People created:', data);
  });
};



const findPeopleByName = (personName) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.error(err);
    console.log('📌 Found by name:', data);
  });
};



const findOneByFood = (food) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.error(err);
    console.log('📌 Found by food:', data);
  });
};



const findPersonById = (id) => {
  Person.findById(id, (err, data) => {
    if (err) return console.error(err);
    console.log('📌 Found by ID:', data);
  });
};



const updateFavoriteFoods = (id) => {
  Person.findById(id, (err, person) => {
    if (err) return console.error(err);
    
    person.favoriteFoods.push('hamburger');
    
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log('📌 Updated foods:', updatedPerson);
    });
  });
};




const updateAgeByName = (name) => {
  Person.findOneAndUpdate(
    { name: name },
    { age: 20 },
    { new: true },
    (err, data) => {
      if (err) return console.error(err);
      console.log('📌 Age updated:', data);
    }
  );
};




const deleteById = (id) => {
  Person.findByIdAndRemove(id, (err, data) => {
    if (err) return console.error(err);
    console.log('📌 Deleted by ID:', data);
  });
};


const deleteManyMary = () => {
  Person.deleteMany({ name: 'Mary' }, (err, result) => {
    if (err) return console.error(err);
    console.log('📌 Deleted Marys:', result);
  });
};



const chainQuery = () => {
  Person.find({ favoriteFoods: 'burritos' })
    .sort('name')      // Sort by name (A-Z)
    .limit(2)          // Only 2 results
    .select('-age')    // Exclude age
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log('📌 Chained query result:', data);
    });
};



mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("✅ Connected to MongoDB!");
  
  // Pick any one to test
  createAndSavePerson();
  // createManyPeople();
  // findPeopleByName("John");
  // findOneByFood("Burritos");
  // findPersonById("SOME_ID_HERE");
  // updateFavoriteFoods("SOME_ID_HERE");
  // updateAgeByName("John");
  // deleteById("SOME_ID_HERE");
  // deleteManyMary();
  // chainQuery();

}).catch(err => {
  console.error("❌ MongoDB connection error:", err);
});