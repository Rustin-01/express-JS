const mongoose = require('mongoose')

const dbUrl = 'mongodb://localhost:27017/blog_project'
mongoose.connect(dbUrl)
.then(() =>console.log('server connected to DB successfully'))
.catch((err) =>console.log(err))