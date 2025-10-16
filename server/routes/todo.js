import { Router } from "express";
const router = Router();
import todoModel from "../models/Todo.js";

// Create a new todo
router.post("/", async (req, res, next) => {
  try {
    console.log("HERE");

    const { title,userId } = req.body;
    const user = await todoModel.create({ title,userId });
    res.status(201).json({ data: user });
  } catch (err) {
    next({ status: 500, message: err.message });
  }
});

// Get all todos
router.get("/", async (req, res, next) => {
  try {
    const todos = await todoModel.find();
    res.status(200).json({ data: todos });
  } catch (err) {
    next({ status: 500, message: err.message });
  }
});

// Update a todo by ID
router.patch("/:id", async (req, res, next) => {
  // try {
  const { id } = req.params;
  const { title, status } = req.body;
  const updatedTodo = await todoModel.findByIdAndUpdate(
    id,
    { title, status, updatedAt: Date.now() },
    { new: true }
  );
  if (!updatedTodo) {
    return res.status(404).json({ message: "Todo not found" });
  } else if (updatedTodo) {
    res.status(200).json({ data: updatedTodo });
  } else {
    next({ status: 500, message: err.message });
  }

  // } catch (err) {

  // }
});

// Update document by ID with next() for errors
// router.put('/:id', async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const {title} = req.body;

//     // Validate ID format
//     if (!id.match(/^[0-9a-fA-F]{24}$/)) {
//       const error = new Error('Invalid document ID format');
//       error.statusCode = 400;
//       return next(error); // Pass to error handler
//     }

//     // Check if document exists
//     const existingDocument = await Document.findById(id);
//     if (!existingDocument) {
//       const error = new Error('Document not found');
//       error.statusCode = 404;
//       return next(error); // Pass to error handler
//     }

//     // Update document
//     const updatedDocument = await Document.findByIdAndUpdate(
//       id,
//       {title: title,
//       updatedAt: Date.now()},
//       { new: true, runValidators: true }
//     );

//     res.status(200).json({
//       success: true,
//       message: 'Document updated successfully',
//       data: updatedDocument
//     });

//   } catch (error) {
//     // Pass any caught errors to the error handling middleware
//     next(error);
//   }
// });

// Delete a todo by ID
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const todo = await todoModel.findById(id);
    if (!todo) {
      res.status(404).json({ message: "Todo not found" }); // Todo not found
    }
    const deletedTodo = await todoModel.findByIdAndDelete(id);
    res
      .status(200)
      .json({ message: "Todo deleted successfully", todo: deletedTodo }); // Successfully deleted
  } catch (err) {
    next({ status: 500, message: err.message });
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Some errors sent directly
    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No update data provided",
      });
    }

    // Some errors passed to next()
    const todo = await todoModel.findById(id);
    console.log(todo);
    
    if (!todo) {
      console.log("here");
       return res.status(404).json({ message: "Todo not found" });
    }

    const updatedTodo = await todoModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: updatedTodo,
    });
  } catch (error) {
     console.error("❌ Error updating todo:", error);
    // All unexpected errors go to error handler
    next(error);
  }
});

// /todos?limit=10&
// skip=0&status=completed
router.get("/filter", async (req, res, next) => {
  try {
    let { limit, skip, status } = req.query;
    limit = parseInt(limit) || 10; // Default limit to 10 if not provided
    skip = parseInt(skip) || 0; // Default skip to 0 if not provided
    const filter = {};
    if (status) {
      filter.status = status;
    }
    const todos = await todoModel.find(filter).limit(limit).skip(skip);
    res.status(200).json({ data: todos });
  } catch (err) {
    next({ status: 500, message: err.message });
  }
});
export default router;
