 ----- Finance Tracker Backend API -----
This backend handles authentication, transactions, and financial analytics securely using JWT.

----- Features -----
🔐 Secure User Authentication (Register/Login)
🔑 JWT-based Authorization
🛡️ Protected Routes using Middleware
💵 Add & Fetch Transactions (Income/Expense)
📊 Dashboard Analytics (Income, Expense, Balance)
👤 Role-Based Access Control (Admin/User)


---- Tech Stack ----
Node.js ->	Runtime
Express.js ->	Backend Framework
MongoDB ->	Database
Mongoose ->	ODM
JWT	Authentication
bcryptjs ->	Password Hashing
dotenv ->	Environment Variables


------ Environment Variables -----
Create a .env file in root directory:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

👉 Example:
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=supersecretkey


------ Run Project Locally -----
npm install
npm run dev
Server will start at:
http://localhost:5000
