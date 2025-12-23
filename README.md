# Bonz.ai – Booking API

This project is a **Serverless Booking API** built for the Bonz.ai hotel using **AWS Lambda**, **API Gateway**, **DynamoDB**, and the **Serverless Framework**.

The API allows guests to create, view, update, and delete hotel bookings.  
Room data and availability are stored in DynamoDB.

---

## Tech Stack

- AWS Lambda
- API Gateway (HTTP API)
- DynamoDB
- Serverless Framework
- Node.js

---

## Authentication (API Key)

This API uses a **simple API Key authentication** via HTTP headers.

### How it works
- A secret API key is stored as an environment variable in AWS.
- Every request must include the API key in the request headers.
- If the key is missing or incorrect, the request is rejected.

### Required Header


x-api-key: YOUR_SECRET_API_KEY


Requests without this header will return:


401 Unauthorized


---

## Setup & Deployment

### 1. Clone the repository
```bash


Install dependencies
npm install

Install Serverless Framework
npm install -g serverless

Deploy to AWS
serverless deploy

Available Endpoints

All endpoints require the x-api-key header.

Method	Endpoint	Description
GET	/rooms	Get available room types
POST	/bookings	Create a booking
GET	/bookings	Get all bookings
GET	/bookings/{bookingId}	Get booking by ID
PUT	/bookings/{bookingId}	Update a booking
DELETE	/bookings/{bookingId}	Delete a booking
Example: Create Booking

POST /bookings

Headers:

Content-Type: application/json
x-api-key: YOUR_SECRET_API_KEY


Body:

{
  "guestName": "Test Person",
  "guestEmail": "test@test.com",
  "guestCount": 3,
  "checkIn": "2025-10-01",
  "checkOut": "2025-10-04",
  "roomTypes": [
    { "type": "enkel", "rooms": 1, "guests": 1 },
    { "type": "dubbel", "rooms": 1, "guests": 2 }
  ]
}

Room Types

Room information is stored in DynamoDB.

Type	Capacity	Price / Night
enkel	1 guest	500 SEK
dubbel	2 guests	1000 SEK
svit	3 guests	1500 SEK
Notes

Authentication is handled via API Key.

DynamoDB handles room availability and bookings.

The project follows a serverless architecture.