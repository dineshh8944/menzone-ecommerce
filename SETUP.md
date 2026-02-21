# ⚡ MenZone - Quick Setup Guide

## Step 1: Setup Backend

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
node server.js
```

Server runs at: http://localhost:5000

## Step 2: Seed Products (Important!)

Once server is running, call this once to add sample products:
```
POST http://localhost:5000/api/products/seed
```
Use Postman or Thunder Client in VS Code.

## Step 3: Setup Frontend

Open a NEW terminal:
```bash
cd client
npm install
npm start
```

Frontend runs at: http://localhost:3000

---

## API Quick Test (Postman)

| Action          | Method | URL                                  | Body                                           |
|----------------|--------|--------------------------------------|------------------------------------------------|
| Seed products  | POST   | localhost:5000/api/products/seed     | none                                           |
| Get products   | GET    | localhost:5000/api/products          | none                                           |
| Register       | POST   | localhost:5000/api/auth/register     | `{"name":"Ali","email":"a@a.com","password":"123456"}` |
| Login          | POST   | localhost:5000/api/auth/login        | `{"email":"a@a.com","password":"123456"}`      |
| Get cart       | GET    | localhost:5000/api/cart              | Header: `Authorization: Bearer <token>`        |
| Add to cart    | POST   | localhost:5000/api/cart/add          | `{"productId":"<id>"}` + Auth header           |

---

## .env file (server/.env)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/menzone
JWT_SECRET=menzone_super_secret_key
NODE_ENV=development
```

For MongoDB Atlas (cloud):
```
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/menzone
```

---

## Tools you need

- Node.js: https://nodejs.org
- MongoDB: https://www.mongodb.com/try/download/community
- MongoDB Compass (GUI): https://www.mongodb.com/products/compass
- Postman (API testing): https://www.postman.com/downloads/
