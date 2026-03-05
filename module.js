const chalk = require("chalk");
const Test = require("./test-model");
const TrueAnswerTest = require("./true_answer_test")

async function getTest() {
    const test = await Test.find()

    return test
}


async function getTrueAnswerTest() {
    const trueAnswerTest = await TrueAnswerTest.find()
    return trueAnswerTest
}

async function putTest(test) {
    await Test.updateOne({_id: test._id}, {test: test.test})
}

async function editTrueAnswerTest(answer_test) {
    console.log(answer_test)
    TrueAnswerTest.updateOne({id_test: answer_test.id}, {true_answer: answer_test.true_answer_test})
    // await TrueAnswerTest.updateOne({id_test: answer_test.id_test}, {true_answer: answer_test.true_answer})
}

// async function addTest() {
//     await Note.create({question: "test"})
// }


module.exports = {
    getTest, getTrueAnswerTest, putTest, editTrueAnswerTest
}
