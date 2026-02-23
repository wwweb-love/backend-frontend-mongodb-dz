const mongoose = require("mongoose");

const TestSchema = mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    answer_options: {
        type: Array,
        required: true
    }
});

const Test = mongoose.model("Test", TestSchema);

module.exports = Test;
