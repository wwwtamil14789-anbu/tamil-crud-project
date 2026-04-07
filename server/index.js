const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors({
    origin: [
        "http://localhost:3000",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());

mongoose.connect("mongodb+srv://rose:rose@cluster0.bugc4ez.mongodb.net/?appName=Cluster0/food")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB error:", err));

const FoodModel = require("./modules/food");

app.get("/", (req, res) => {
    res.send("API is working");
})

// CREATE
app.post("/insert", async (req, res) => {

    const { foodName, description } = req.body;

    const food = new FoodModel({ foodName, description });

    try {
        const result = await food.save();
        res.send(result);
    }
    catch (err) {
        console.log(err);
        res.status(500).send(err);
    }
});

// READ
app.get("/read", async (req, res) => {
    try {
        const food = await FoodModel.find();
        res.send(food);
    }
    catch (err) {
        res.status(500).send(err);
    }
});

// UPDATE  FIXED
app.put("/update", async (req, res) => {

    const { id, newFoodName } = req.body;

    try {
        const updatedFood = await FoodModel.findById(id);

        if (!updatedFood) {
            return res.status(404).send("Food not found");
        }

        updatedFood.foodName = newFoodName;
        await updatedFood.save();

        res.send("Updated successfully");
    } catch (err) {
        console.log(err);
        res.status(500).send(err);
    }
});

// DELETE  FIXED
app.delete("/delete/:id", async (req, res) => {

    const id = req.params.id;
    try {
        const result = await FoodModel.findByIdAndDelete(id);

        if (!result) {
            return res.status(404).send("Food not found");
        }

        res.send("Deleted successfully");
    } catch (err) {
        console.log(err);
        res.status(500).send(err);
    }
});

//  SERVER
app.listen(3001, () => {
    console.log("Server running on port 3001");
});