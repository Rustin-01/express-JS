
const express = require('express')
const app = express()//server
require('./src/configs/db')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const usersRouter = require('./src/routers/users')
const booksRouter = require('./src/routers/books')
const coursesRouter = require('./src/routers/courses')

const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const multer = require('multer')
const morgan = require("morgan")
const helmet = require("helmet")
const cors = require("cors")
const { testMiddleware } = require('./src/middlewares/test')
const uploader = require("./src/middlewares/multer")

const { teachersModel, teacherModel } = require("./src/models/teacher")
const coursesModel = require("./src/models/course")
const commentsModel = require('./src/models/comments')
const sessionsModel = require('./src/models/session')

const path = require("path")
const viewsPath = require("./src/utils/viewsPath")
app.use(express.static(path.join(__dirname, "./src/public")));
// const camelcaseKeys = require("camelcase-keys")

const salt = bcrypt.genSaltSync(10)
console.log("Salt=>", salt);

const hashedPassword = bcrypt.hashSync('Rustin001', salt)
console.log("hashedPassword=>", hashedPassword);

const dbPassword = "$2b$10$A7Tm.B8EP4D7XgTtu.GQvOLvrLTHC2iq5cuV4yE3tJgGRolyBWy5q"
const isValidPassword = bcrypt.compareSync('Rustin001', dbPassword)
console.log("check password result=>", isValidPassword);


const secretKey = "iuyudylyo;p;hoitidgil"
const accessToken = jwt.sign({ id: 112, email: "Rus@gmail.com" }, secretKey, {
    // algorithm: "",
    expiresIn: "2s"
})
console.log(accessToken);

setTimeout(() => {
    try {
        const payloadData = jwt.verify(accessToken, secretKey)
        console.log('payloadData =>', payloadData);
    } catch (error) {
        console.log('Error =>', error.message);
    }
}, 2500)

// const payloadData = jwt.verify(
//     "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTEyLCJlbWFpbCI6IlJ1c0BnbWFpbC5jb20iLCJpYXQiOjE3NTk5NzQwOTksImV4cCI6MTc2MDgzODA5OX0.i602Sdm3tJHbAhtbkq44jjGXtvdIOQMHN18Unwz5X48",
//     secretKey
//     )
// console.log('payloadData =>', payloadData);

// const decodedData = jwt.decode('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTEyLCJlbWFpbCI6IlJ1c0BnbWFpbC5jb20iLCJpYXQiOjE3NTk5NzQwOTksImV4cCI6MTc2MDgzODA5OX0.i602Sdm3tJHbAhtbkq44jjGXtvdIOQMHN18Unwz5X48')
// console.log('decodedData =>', decodedData);



// app.use("/uploads", express.static(path.join(__dirname, "./src/uploads")));
app.post("/", uploader.array("profile", 3), async (req, res) => {

    // console.log(path.extname(req.file.originalname));
    res.json(req.files)


    // await sessionsModel.create({
    //     title: 'hook use',
    //     time: '11.19',
    //     course: '68ddd1d077c0820441e24519'
    // })

    // res.json({ mes: "session added successfully" })


    // await teachersModel.create({
    //     fullname: "Rihana",
    // })

    // const teacher = await teachersModel.findOne({
    //     _id: "68ddb0161a9f379228acbbe2",
    // })

    // await coursesModel.create({
    //     title: "React JS",
    //     teacher: teacher,
    // })

    // res.json({
    //     message: "New course added successfully:))"
    // })

    // await coursesModel.findOneAndUpdate(
    //     { _id: "68ddd1d077c0820441e24519" },
    //     {
    //         $set: { comments: [] }
    //     },
    //     res.json({ message: "comments added successfully" })
    // )

    // await commentsModel.create({
    //     body: "such a nice course!!",
    //     course: "68e245bb21f1c33110833028"
    // })
    // res.json({ message: "comments added successfully" })


    // res.sendFile(path.join(viewsPath, "index.html"))
})

// app.get("/about", (req, res) => {
//     res.sendFile(path.join(viewsPath, "about.html"))
// })

// app.get("/contact", (req, res) => {
//     res.sendFile(path.join(viewsPath, "contact.html"))
// })



// const camelcaseKeys = (...args) =>
//     import("camelcase-keys").then(({ default: camelcase }) => camelcase(args))

// const camelcase = async (req, res, next) => {

//     req.body = await camelcaseKeys(req.body, { deep: true })
//     req.params = await camelcaseKeys(req.params)
//     req.query = await camelcaseKeys(req.query)

//     console.log("Body =>", req.body);
//     console.log("Params =>", req.params);
//     console.log("Query =>", req.query);

//     next()
// }


// const omitEmpty = require('omit-empty')
// console.log(
//     omitEmpty({
//         firstname: "",
//         lastname: "",
//         username: "amin_saeedi",
//         score: 0,
//         email: "ce010101@getMaxListeners.com",
//         site: "sabzlearn"
//     }, {
//         omitZero : true
//     })
// );


// const removeEmptyFields = (options) => {
//     return function (req, res, next) {
//         req.body = omitEmpty(req.body, options)

//         console.log("Body =>", req.body);

//         return next()
//     }
// }



// const courses = [
//     {
//         id: 1,
//         title: 'JS',
//         price: 0
//     },
//     {
//         id: 2,
//         title: 'react',
//         price: 4500000
//     },
//     {
//         id: 3,
//         title: 'nodejs',
//         price: 5000000
//     },
//     {
//         id: 4,
//         title: 'mongodb',
//         price: 0
//     },
// ]

// app.get("/courses/:id", (req, res) => {

//     const course = courses.find((course) => course.id == Number(req.params.id))
//     if (!course) {
//         res.send("Course not found :((")
//     }

//     res.send(course)
// })

// app.post("/courses", (req, res) => {
//     console.log(req.body);
//     res.statusCode = 202,
//         res.send('new course created successfully')
// })

// app.delete("/courses/:id", (req, res) => {
//     res.status(200).send('new course removed successfully')
// })

// app.put("/courses/:id", (req, res) => {
//     res.status(401).send('new course updated successfully')
// })

// app.get('/api/users/:userID/articles/:articleID', (req, res) => {
//     console.log(`UserID: ${req.params.userID}`);
//     console.log(`ArticleID: ${req.params.articleID}`);

//     res.json({
//         message: 'main users articles sent to client :))'
//     })
// })

// app.get('/test/:id', (req, res) => {
//     const { id } = (req.params)
//     console.log(id);

//     res.send(isValidObjectId(id))
// })

// app.get(/^\/test\/js+ts$/, (req, res) => {
//     res.json({
//         message: 'RegEx api Response :))'
//     })
// })

// app.get(/^\/virgool\/@[a-zA-Z]{3-25}$/, (req, res) => {
//     res.json({
//         message: 'virgool user Account :))'
//     })
// })

// app.get("/virgool/:publish",testMiddleware,(req, res) => {
//         res.json({
//             message: 'virgool publish Account :))'
//         })
//     })






app.use('/api/users', usersRouter)
app.use('/api/books', booksRouter)
app.use('/api/courses', coursesRouter)
// app.use(testMiddleware)
// app.use(morgan('dev'))
// app.use(camelcase)
// app.use(removeEmptyFields({ omitZero: true }))
app.use(helmet())
app.use(cors())


// app.use((req, res, next) => {
//     return res.status(404).sendFile(path.join(viewsPath, "404.html"))

//     // return res.status(404).json({
//     //     error: {
//     //         type: "not found",
//     //         message: "404 test msg"
//     //     }
//     // })
// })

app.use((err, req, res, next) => {
    return res.json({
        statusCode: err.status || 500,
        msg: err.message || "server error !!!"
    })
})

app.listen(3000, () => {
    console.log('Server running on port 3000');
})