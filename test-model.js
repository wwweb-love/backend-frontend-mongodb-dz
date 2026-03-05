const mongoose = require("mongoose");

const TestSchema = mongoose.Schema({
    test: {
        type: Array,
        required: true
    }
});

const Test = mongoose.model("Test", TestSchema);

module.exports = Test;
