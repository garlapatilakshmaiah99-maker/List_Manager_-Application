const Book = require("../models/Book");

async function addBook(req, res,next) {
  try {                                                   //post
    const { title, author, genre, status } = req.body;

    if (!title || !author || !genre || !status) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const newBook = new Book({
      title,
      author,
      genre,
      status,
      userId: req.user.id
    });

    await newBook.save();

    res.status(201).json({
      success: true,
      message: "Book added successfully",
      book: newBook
    });
  } catch (error) {
  next(error);
}
}


// async function getBooks(req, res) {
//   try {                                          //get
//     const books = await Book.find({
//       userId: req.user.id
//     }).sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       books
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch books"
//     });
//   }
// }


async function getBooks(req, res,next) {
  try {
    const { search, genre, status, sort } = req.query;   // Reading query parameters from URL    ex: /api/books?search=atomic

    const filter = {
      userId: req.user.id
    };

    if (search) {
      filter.title = { $regex: search, $options: "i" }; // i = case insensitive 
    }

    if (genre) {
      filter.genre = genre;
    }

    if (status) {
      filter.status = status;
    }

    let sortOption = { createdAt: -1 };   // latest 1 st 

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    }

    const books = await Book.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      books
    });
  } catch (error) {
  next(error);
}
}



async function updateBook(req, res,next) {            // put/update
  try {
    const { title, author, genre, status } = req.body;

    const updatedBook = await Book.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      {
        title,
        author,
        genre,
        status
      },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      book: updatedBook
    });
  } catch (error) {
  next(error);
}
}
                                          // delete

async function deleteBook(req, res,next) {
  try {
    const deletedBook = await Book.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully"
    });
  } catch (error) {
  next(error);
}
}
module.exports = { addBook,getBooks,updateBook,deleteBook };