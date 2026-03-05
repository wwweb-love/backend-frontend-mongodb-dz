const mongoose = require("mongoose");

const TrueAnswerTestSchema = mongoose.Schema({
    id_test: {
        type: String,
        require: true
    },
    true_answer: {
        type: Array,
        require: true
    }
});

const TrueAnswerTest = mongoose.model("true_answer_test", TrueAnswerTestSchema);

module.exports = TrueAnswerTest;
