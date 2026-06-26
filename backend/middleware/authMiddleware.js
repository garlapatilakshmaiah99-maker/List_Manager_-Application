const jwt = require("jsonwebtoken");      // checks the who is user/ auther 

function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;     // gets token from header 
    console.log("AUTH HEADER:", authHeader);


    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No token provided"
      });
    }

    const token = authHeader.split(" ")[1];     // Separates actual token from Bearer.

    const decoded = jwt.verify(token, process.env.JWT_SECRET);   // Checks token is valid.

    req.user = decoded;   //Checks token is valid.  

    next();
  } catch (error) {
    
 console.log("JWT ERROR:", error.message);
    res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
 

}

module.exports = authMiddleware;