// ------------------------------
// 1. Import dependencies
// ------------------------------
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config(); // Load .env variables

const app = express();

// ------------------------------
// 2. Connect to MongoDB Atlas
// ------------------------------
// Make sure your .env file has: MONGO_URI="your_database_uri_here"
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ------------------------------
// 3. Define Person Schema
// ------------------------------
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Required string
  age: Number, // Number field
  favoriteFoods: [String] // Array of strings
});

// ------------------------------
// 4. Create Person Model
// ------------------------------
const Person = mongoose.model("Person", personSchema);

// ------------------------------
// 5. Create & Save a Single Person
// ------------------------------
const createAndSavePerson = () => {
  const person = new Person({
    name: "John Doe",
    age: 30,
    favoriteFoods: ["Pizza", "Pasta"]
  });

  person.save((err, data) => {
    if (err) return console.error(err);
    console.log("✅ Person saved:", data);
  });
};

// ------------------------------
// 6. Create Many People
// ------------------------------
const createManyPeople = (arrayOfPeople) => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return console.error(err);
    console.log("✅ People created:", people);
  });
};

// ------------------------------
// 7. Find All People by Name
// ------------------------------
const findPeopleByName = (personName) => {
  Person.find({ name: personName }, (err, people) => {
    if (err) return console.error(err);
    console.log(`✅ Found people named ${personName}:`, people);
  });
};

// ------------------------------
// 8. Find One Person by Favorite Food
// ------------------------------
const findOneByFood = (food) => {
  Person.findOne({ favoriteFoods: food }, (err, person) => {
    if (err) return console.error(err);
    console.log(`✅ Found person who likes ${food}:`, person);
  });
};

// ------------------------------
// 9. Find Person by ID
// ------------------------------
const findPersonById = (personId) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);
    console.log("✅ Found person by ID:", person);
  });
};

// ------------------------------
// 10. Find, Edit, and Save
// ------------------------------
const findEditThenSave = (personId) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.error(err);

    person.favoriteFoods.push("hamburger"); // Add new food
    person.save((err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Updated person with hamburger:", updatedPerson);
    });
  });
};

// ------------------------------
// 11. Find One and Update
// ------------------------------
const findAndUpdate = (personName) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true }, // Return updated document
    (err, updatedPerson) => {
      if (err) return console.error(err);
      console.log("✅ Updated person's age to 20:", updatedPerson);
    }
  );
};

// ------------------------------
// 12. Delete by ID
// ------------------------------
const removeById = (personId) => {
  Person.findByIdAndRemove(personId, (err, removedPerson) => {
    if (err) return console.error(err);
    console.log("✅ Removed person:", removedPerson);
  });
};

// ------------------------------
// 13. Delete Many by Name
// ------------------------------
const removeManyPeople = () => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.error(err);
    console.log("✅ Removed all Marys:", result);
  });
};

// ------------------------------
// 14. Chain Query Helpers
// ------------------------------
const queryChain = () => {
  Person.find({ favoriteFoods: "burritos" })
    .sort("name") // Sort by name
    .limit(2) // Limit to 2 results
    .select("-age") // Exclude age field
    .exec((err, data) => {
      if (err) return console.error(err);
      console.log("✅ Burrito lovers (sorted, limited, no age):", data);
    });
};

// ------------------------------
// 15. Example calls (uncomment to run)
// ------------------------------

// createAndSavePerson();

// createManyPeople([
//   { name: "Mary", age: 25, favoriteFoods: ["Burgers", "Salad"] },
//   { name: "Alice", age: 28, favoriteFoods: ["Sushi", "Ramen"] },
//   { name: "Bob", age: 35, favoriteFoods: ["Steak", "Burritos"] }
// ]);

// findPeopleByName("Mary");
// findOneByFood("Sushi");
// findPersonById("PUT_ID_HERE");
// findEditThenSave("PUT_ID_HERE");
// findAndUpdate("Alice");
// removeById("PUT_ID_HERE");
// removeManyPeople();
// queryChain();

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
