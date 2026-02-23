const chalk = require("chalk");
const Test = require("./test-model");

async function getTest() {
    const test = await Test.find()
    return test
}


// async function addTest() {
//     await Note.create({question: "test"})
// }
 

module.exports = {
    getTest
}
