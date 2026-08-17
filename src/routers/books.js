const express = require('express')
const booksController = require('../controllers/books')
const isAdminmiddleware = require('../middlewares/isAdmin')

const booksRouter = express.Router()


// booksRouter.use(isAdminmiddleware) //in case of more routers
booksRouter.route("/").get(isAdminmiddleware , booksController.getAll)
booksRouter.route("/:id").get(isAdminmiddleware , booksController.getBook)

module.exports = booksRouter
