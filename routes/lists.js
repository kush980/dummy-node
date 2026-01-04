var express = require("express");
var router = express.Router();
const {
    getTodos,
    getTodoById,
    getTodosByUserId,
    addTodo,
} = require("../controller/listcontroller");

/* GET home page. */
router.get("/", getTodos);
router.get("/:id", getTodoById);
router.get("/user/:userId", getTodosByUserId);
router.post("/add", addTodo);
// router.put("/update/:id", updateTodo);
// router.delete("/delete/:id", deleteTodo);

module.exports = router;
