const chalk = require("chalk");
const express = require("express");
const server = express();
const PORT = 3000;
const cors = require("cors");
const { getTest } = require("./module");
const mongoose = require("mongoose")
const Test = require("./test-model")


server.set("view engine", "ejs");
server.set("views", "client");

server.use(
    cors({
        origin: "http://localhost:5173", // Разрешить только с React сервера
    }),
);

server.use(
    express.urlencoded({
        extended: true,
    }),
);

server.get("/", async (req, res) => {
    const test = await getTest()
    console.log(chalk.bgBlue("TEST - ", test))
    res.json(test);
    console.log(chalk.bgBlue("Client fetch on server"));
});

server.post("/", (req, res) => {});

mongoose.connect("mongodb://user:mongopass@localhost:27017/").then(async () => {
    // await Test.create({ question: "Кто такой Юрий?", answer_options: ["Космонавт", "Строитель", "Водитель", "Писатель"] })
    console.log(chalk.bgGreen("SUCCES BD CONECTED!!!"))

    server.listen(PORT, () => {
        console.log(chalk.bgGreen(`Run server on port ${PORT}...`));
    });
});
 