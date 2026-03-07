const chalk = require("chalk");
const Test = require("./test-model");
const TrueAnswerTest = require("./true_answer_test")
const { getDate } = require("./utils/get-date")


async function getTest() {
    const test = await Test.find()
    return test
}

async function getTrueAnswerTest() {
    const trueAnswerTest = await TrueAnswerTest.find()
    return trueAnswerTest
}

async function getTrueAnswerTestOnId(id) {
    const trueAnswerTest = await getTrueAnswerTest()
    const trueAnswerTestRes = trueAnswerTest.filter((element, index) => element.id_test == id)
    return trueAnswerTestRes
}

async function compareAnswerTest(req) {
    const answerTestPost = req.body
    const trueAnswerTest = await getTrueAnswerTest()
    
    let countTrue = 0
    let countFalse = 0

    trueAnswerTest.forEach((element) => {
        if (element.id_test == answerTestPost.id_test) {
            test_id = element.id_test
            answerTestPost.answer_test.forEach((el, ind) => {
                if (el == element.true_answer[ind]) {
                    countTrue += 1
                } else countFalse += 1
            })
        }
    });

    return {
        date: getDate(),
        countTrue,
        countFalse,
        test_id
    }

}
async function createTestNew(req) {
    const newTest = { test: req.body.test }
    await Test.create(newTest)
    return newTest
}

async function createServerTrueAnswerTest(req) {
    const server_true_answer_test = { id_test: req.body.id_test, true_answer: req.body.true_answer }
    await TrueAnswerTest.create(server_true_answer_test)
    
    return server_true_answer_test
}
async function putTest(test) {
    await Test.updateOne({ _id: test.id }, { test: test.test.test })
}

async function editTrueAnswerTest(answer_test) {
    await TrueAnswerTest.updateOne({ id_test: answer_test.id }, { true_answer: answer_test.true_answer.true_answer })
}

async function removeTest(id) {
    await Test.deleteOne({ _id: id });
}

module.exports = {
    getTest, 
    getTrueAnswerTest, 
    putTest, 
    editTrueAnswerTest, 
    compareAnswerTest, 
    getTrueAnswerTestOnId, 
    createTestNew, 
    createServerTrueAnswerTest,
    removeTest
}