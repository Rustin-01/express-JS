const express = require ('express')
const usersController = require('../controllers/users')

const usersRouter = express.Router()

usersRouter
.route("/")
.get(usersController.getAll)
.post(usersController.register)

usersRouter
.route("/")
.delete(usersController.delete)
.get(usersController.getOne)


module.exports = usersRouter
