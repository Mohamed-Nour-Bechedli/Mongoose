# Mongoose Project

A simple Node.js project demonstrating how to use Mongoose with MongoDB to create, save, and find documents.

# Installation

Initialize a Node.js project.

Install Mongoose and dotenv.

# Setup

Create a .env file to store your MongoDB URI and server port.

Connect to the database using Mongoose.

Ensure the URI is correctly formatted with no spaces around =.

# Person Schema

name: string (required)

age: number

favoriteFoods: array of strings

You can add additional fields, validators, or default values.

# Operations

Create and Save a Person: Add a single person to the database.

Create Many People: Add multiple people at once.

Find by Name: Search for all people with a specific name.

Find One by Favorite Food: Search for a single person by their favorite food.

Find by ID: Search for a person using their unique ID.

# Notes

Use async/await or Promises for database operations.

Make sure your MongoDB server is running or your Atlas URI is correct.

# License

Open-source and free to use.