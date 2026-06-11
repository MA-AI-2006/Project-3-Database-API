Project 3: Database Integration (State Persistence)

Overview

A RESTful API connected to a cloud MongoDB database (MongoDB Atlas) using Mongoose. Proves architectural integrity by persisting state beyond the server lifecycle.

Tech Stack

1.Node.js / Express
2.MongoDB Atlas (Cloud NoSQL Database)
3.Mongoose (ORM for bridging and validation)
4.Dotenv (Security for environment variables)

Key Features

1.Blueprint: Mongoose Schema with strict validation (required, enum).
2.The Bridge: Connected via mongodb+srv using Mongoose.
3.The Action: Full CRUD operations mapped to HTTP methods.
4.The Shield: .env file used to hide database credentials. Parameterized queries via Mongoose prevent injection.