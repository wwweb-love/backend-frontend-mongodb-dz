const chalk = require("chalk");
const express = require("express");
const server = express();
const PORT = 3000;
const cors = require("cors");
const { getTest, putTest, editTrueAnswerTest, compareAnswerTest, getTrueAnswerTestOnId, createTestNew, createServerTrueAnswerTest, removeTest } = require("./module");
const mongoose = require("mongoose");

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

server.use(express.json())

server.get("/tests", async (req, res) => {
    console.log("tests")
    const test = await getTest()
    res.json(test);
});

server.get("/server_true_answer_test/:id", async (req, res) => {
    const serverTrueAnswerTest = await getTrueAnswerTestOnId(req.params.id)
    res.json(...serverTrueAnswerTest)
})


server.post("/compare_local_true_answer_test_on_server", async (req, res) => {
    res.json(await compareAnswerTest(req))
})

server.post("/test/add", async (req, res) => {
    const testNew = await createTestNew(req)
    const testRes = await getTest()
    res.json(testRes)
})

server.post("/answer_test/add", async (req, res) => {
    const server_true_answer_test = await createServerTrueAnswerTest(req)
    res.json(server_true_answer_test)
})

server.put('/test/:id/edit/true-answer', async (req, res) => {
    await editTrueAnswerTest(req.body)
    res.json({ statusCode: "ok" })
})

server.put("/test/:id/edit", (req, res) => {
    putTest(req.body)
    res.json({statusCode: "ok"})
})

server.delete("/remove_test/:id", async (req, res) => {
    await removeTest(req.params.id)
    res.json({ status_code: 200 })
})

mongoose.connect("mongodb://user:mongopass@localhost:27017/").then(async () => {
    console.log(chalk.bgGreen("SUCCES BD CONECTED!!!"))

    server.listen(PORT, () => {
        console.log(chalk.bgGreen(`Run server on port ${PORT}...`));
    });
});
 