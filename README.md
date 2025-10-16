🐱 Profile + Cat Fact API

A simple Node.js + Express REST API that returns your profile information along with a random cat fact fetched from an external API.
Each request returns a fresh fact and a new UTC timestamp in ISO 8601 format.

📦 Features

Returns static user profile data

Fetches random cat facts from an external API (https://catfact.ninja/fact)

Generates current UTC timestamp dynamically

Uses environment variables for easy configuration

Includes error handling and basic logging

🧩 Example Response
{
"status": "success",
"user": {
"email": "nzubenwanochieama@gmail.com",
"name": "Nwanochieama Nzube Damian",
"stack": "Node.js/Express"
},
"timestamp": "2025-10-15T12:34:56.789Z",
"fact": "Cats can rotate their ears 180 degrees."
}

⚙️ Installation and Setup
1️⃣ Clone the repository
git clone https://github.com/Steve-bankz/profile-catfact-api.git
cd profile-catfact-api

2️⃣ Install dependencies
npm install

3️⃣ Configure environment variables

Create a .env file in the root of your project using .env.example as a guide:

PORT=3000
CAT_FACT_API=https://catfact.ninja/fact

4️⃣ Run the app locally
node server.js

or (if you prefer nodemon)

nodemon server.js

5️⃣ Test your API

Visit:

http://localhost:3000/me

You should see your profile and a random cat fact in JSON format.

📚 Dependencies
express
axios
dotenv
morgan
cors
express-rate-limit

🧠 Author

Nwanochieama Nzube Damian
📧 nzubenwanochieama@gmail.com

💻 Stack: Node.js / Express

📜 License

This project is open source and available under the MIT License
.

🧩 API Documentation
Endpoint: GET /me

Returns the developer’s profile information along with a random cat fact from an external API.

Request
Property Details
Method GET
URL http://localhost:3000/me
Headers Content-Type: application/json
Body None
Success Response Code Description
200 OK Successfully fetched user profile and cat fact

Example:

{
"status": "success",
"user": {
"email": "nzubenwanochieama@gmail.com",
"name": "Nwanochieama Nzube Damian",
"stack": "Node.js/Express"
},
"timestamp": "2025-10-15T12:34:56.789Z",
"fact": "Cats sleep for 70% of their lives."
}

Error Responses Code Description Example
502 Bad Gateway External Cat Fact API unavailable { "error": "Failed to fetch cat fact" }
500 Internal Server Error Unexpected server error { "error": "Internal server error" }

Notes

Each request returns a new cat fact (no caching).

timestamp is always the current UTC time in ISO-8601 format.

The endpoint’s Content-Type header is always application/json.
