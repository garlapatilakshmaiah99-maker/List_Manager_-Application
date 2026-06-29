   ###    Full-stack MERN Reading List Manager Application.

  -> In this project, a user can :
Register
Login                         
Add books
View books
Update books
Delete books
Search books
Filter books
Sort books
Logout

  #   Project Flow 
User Register
↓
Password hashed using bcrypt
↓
User saved in MongoDB
↓
User Login
↓
JWT token generated
↓
Frontend stores token in AuthContext/localStorage
↓
Dashboard opens
↓
User manages only their own books
###  Backend ________________________________________________________________________________________

Node.js
Express.js
MongoDB
Mongoose
bcryptjs
jsonwebtoken
cors
dotenv

 # Backend Folder Structure
 
 backend
├── models
│   ├── User.js
│   └── Book.js
├── controllers
│   ├── authController.js
│   └── bookController.js
├── routes
│   ├── authRoutes.js
│   └── bookRoutes.js
├── middleware
│   ├── authMiddleware.js
│   └── errorMiddleware.js
├── db.js
└── server.js

# server.js
  
  starts Express server
connects MongoDB
uses JSON data
enables CORS
connects routes
uses error middleware

# Routes are separated

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

So,
 /api/auth/register → auth route
/api/auth/login    → auth route
/api/books         → book route


# db.js  (This connects backend to MongoDB Compass/local database.)

MongoDB URL:
mongodb://127.0.0.1:27017/reading_list_manager

# Models (scema)

-> User scema : 
 name
email
password

-> Book scema : 

 title
author
genre
status
userId  : It important because every book belongs to one logged-in user.
createdAt
updatedAt

# Authentication Flow

-> Register Api  : POST /api/auth/register

Flow : 

Get name, email, password
↓
Check empty fields
↓
Check user already exists
↓
Hash password using bcrypt
↓
Save user in MongoDB


-> Login Api  : POST /api/auth/login

Flow : 

Get email and password
↓
Find user by email
↓
Compare password using bcrypt.compare()
↓
Generate JWT token
↓
Send token and user data to frontend

# JWT Middleware  (authMiddleware.js protects book APIs.)

Flow : 

Frontend sends token
↓
Authorization: Bearer token
↓
Middleware verifies token
↓
Decoded user id stored in req.user
↓
Book API continues

  NOTE :- This helps backend know 
      * Which user is logged in?
      *  Which books belong to that user?

# Book APIs
  -> POST /api/books  ( Adds a book with logged-in user id.)
  -> GET /api/books ( Gets only logged-in user’s books)  Book.find({ userId: req.user.id })
  -> PUT /api/books/:id ( Updates only the logged-in user’s book.)
  -> DELETE /api/books/:id ( Deletes only the logged-in user’s book.)

  # Search, Filter, Sort (used query parameters)

  /api/books?search=atomic
/api/books?genre=Science
/api/books?status=Reading
/api/books?sort=oldest

-> Backend builds a filter object:  
  userId
title search
genre
status
sort option

###   Frontend________________________________________________________________________________________

-> Build with : 
  
  React.js
React Router
Axios
Context API
CSS

# Frontend Folder Structure

frontend/src
├── context
│   └── AuthContext.js
├── routes
│   └── AppRoutes.js
├── components
│   ├── Navbar.js
│   └── ProtectedRoute.js
├── pages
│   ├── Register.js
│   ├── Login.js
│   └── Dashboard.js
├── App.js
└── App.css

# AuthContext.js (This manages authentication globally.)

It stores : 

token
user
login()
logout()

-> When login succeeds: 

token saved in localStorage
user saved in localStorage
state updated

-> When logout happens:
  
token removed
user removed
redirect to login

# AppRoutes.js

/          → Login
/login     → Login
/register  → Register
/dashboard → Protected Dashboard

# ProtectedRoute.js
 -> If token exists: show Dashboard
 -> If missing : redirect to Login


 # Register.js

 -> User enters: 
   name
email
password
->  Axios sends data to:  POST /api/auth/register

* After success, user goes to Login page.

# Login.js

-> User enters:
email
password

-> Axios sends Data to : POST /api/auth/login

-> After success:

token stored
user stored
navigate to dashboard

# Navbar.js
-> Shows app title, username, and logout button.

# Dashboard.js (Main - Page)

Add book form
View books
Edit book
Delete book
Search
Genre filter
Status filter
Sort latest/oldest

-> Dashboard sends token in every book API request:  Authorization: Bearer token
-> Because book routes are protected.

 ###   Final  Flow 

 First I register a user.
Then I login with email and password.
After login, JWT token is stored in AuthContext and localStorage.
Then dashboard opens.
Here I can add books.
Each book is saved with userId.
So every user can see only their own books.
I can update, delete, search, filter and sort books.
Finally, logout removes token and protects dashboard from direct access.




  
   


    
     







                