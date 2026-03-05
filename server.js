const chalk = require("chalk");
const express = require("express");
const server = express();
const PORT = 3000;
const cors = require("cors");
const { getTest, getTrueAnswerTest, putTest, editTrueAnswerTest } = require("./module");
const mongoose = require("mongoose")
const Test = require("./test-model")
const { getDate } = require("./utils/get-date")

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
    const test = await getTest()
    res.json(test);
});

server.get("/true_answer_test", async (req, res) => {
    const answer_test = await getTrueAnswerTest()
    console.log(answer_test)
    res.json(answer_test)
})
server.post("/answer_test", async (req, res) => {
    // console.log('Client Post')
    const answerTestPost = req.body
    const trueAnswerTest = await getTrueAnswerTest()
    let countTrue = 0;
    let countFalse = 0;
    let test_id = ''
    trueAnswerTest.forEach((element, index) => {
        if (element.id_test == answerTestPost.id_test) {
            test_id = element.id_test
            answerTestPost.answer_test.forEach((el, ind) => {
                if (el == element.true_answer[ind]) {
                    countTrue += 1
                } else countFalse += 1
            })
        }
    });

    server.post('/test/:id/edit/true-answer', async (req, res) => {
        const trueAnswer = await editTrueAnswerTest(req.body)
        res.json(trueAnswer)
    })

    res.json({
        date: getDate(),
        countTrue,
        countFalse,
        test_id
    })

});



server.put("/test/:id/edit", (req, res) => {
    putTest(req.body)
    res.json({statusCode: "ok"})
})

mongoose.connect("mongodb://user:mongopass@localhost:27017/").then(async () => {
    console.log(chalk.bgGreen("SUCCES BD CONECTED!!!"))

    server.listen(PORT, () => {
        console.log(chalk.bgGreen(`Run server on port ${PORT}...`));
    });
});
 