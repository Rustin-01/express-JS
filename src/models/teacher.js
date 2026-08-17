
const mongoose = require('mongoose')

const teachersSchema = mongoose.Schema({
    fullname: {
        type: String,
        required: true,
    },
})

const teachersModel = mongoose.model("Teacher", teachersSchema)

module.exports = {teachersModel, teachersSchema}

