const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv').config();
const app = express();
app.use(express.json());

// connect to the database
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('connected to the database'))
    .catch((err) => console.log(err));

// create a schema
const personSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: Number,
    favoriteFoods: [String]
});

//  create a model
const persons = mongoose.model('persons', personSchema);


// create a document and save a record of a person
const savePerson = async () => {
    const person = new persons({
        name: 'john',
        age: 25,
        favoriteFoods: ['pizza', 'burger']
    });
    try {
        const savedPerson = await person.save();
        console.log("person saved successfully", savedPerson);
    }
    catch (err) {
        console.log(err);
    }
}
savePerson();

// create many records of a model
const createManyPeople = async () => {
    const arrayOfPeople = [
        { name: 'moatez', age: 29, favoriteFoods: ['couscous', 'salade'] },
        { name: 'salah', age: 30, favoriteFoods: ['kafteji', 'salade'] },
        { name: 'ahmed', age: 27, favoriteFoods: ['lablebi', 'salade'] }
    ];
    try {
        const savedPeople = await persons.create(arrayOfPeople);
        console.log("people saved successfully", savedPeople);
    }
    catch (err) {
        console.log(err);
    }
}
createManyPeople();

// find all the people having a given name
const findPeopleByName = async (peopleName) => {
    try {
        const people = await persons.find({ name : peopleName});
        console.log("people found by name", people);
    }
    catch (err) {
        console.log(err);
    }
};
findPeopleByName("moatez");

// find one person that has a certain food in the person's favoritefooods
const findOneByFood = async (food) => {
    try {
        const person = await persons.findOne({favoriteFoods: food})
        console.log("person found by food", person);
    }
    catch (err) {
        console.log(err);
    }
};
findOneByFood("couscous");

// find a person by id
const findPersonById = async (personId) => {
    try {
        const person = await persons.findById(personId);
        console.log("person found by id", person);
    }
    catch (err) {
        console.log(err);
    }
};
findPersonById('68c817baa02c4b9e54305ab5');

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})