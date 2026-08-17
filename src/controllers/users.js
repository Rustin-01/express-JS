
const registerValidator = require('../validators/register')
const usersModel = require('../models/users')
const { isValidObjectId } = require('mongoose')




exports.register = async (req, res) => {

    const validationResult = registerValidator(req.body)

    console.log(validationResult);
    

    if (validationResult !== true) {
        return res.status(422).json(validationResult)
    }

    let { name, username, email, age, password } = req.body

    const result = await users.create({
        name,
        email,
        username,
        age,
        password,
    })

    res.status(201).json({
        message: 'New user created successfully',
        result
    })

}

exports.delete = async (req, res) => {
    const { id } = req.params

    if (isValidObjectId(id)) {
        const deletedUser = await usersModel.findByIdAndDelete({ _id: id })

        if (!deletedUser) {
            return res.status(404).json({
                message: 'there is no user!!'
            })
        } else {
            return res.status(422).json({
                message: "user is not valid !!!"
            })
        }

    }

    res.status(200).json({
        message: "user deleted successfully"
    })
}

exports.getAll = async (req, res) => {
    const users = await usersModel.find()
    res.json(users)
}

exports.getOne = async (req, res) => {
    const {id} = req.params
    let user = null
    if (isValidObjectId(id)) {
        // user = await usersModel.findOne({ _id : id }, -createdAt -updatedAt -_id)
        user = await usersModel
        .findOne({_id : id})
        .select("name username email age")
    }
    if (!user) {
        return res.status(404).json({
            message : "There's no user!!"
        }) 
    }
    res.json(user)
}