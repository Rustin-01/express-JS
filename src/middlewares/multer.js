
const multer = require("multer")
const path = require("path")

const uploadPath = path.join(__dirname, "..", "uploads");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadPath)
    },

    filename: function (req, file, cb) {
        const filename = Date.now() + Math.random()
        const ext = path.extname(file.originalname)

        const validFormats = [".jpg", ".jpeg", ".png"]

        if (validFormats.includes(ext)) {
            // cb(null, filename + ext)
            cb(null, `${filename}${ext}`)
        } else {
            cb(new Error("Only .jpg | .jpeg | .png are valid files"))
        }
    }
})

const maxSize = 3 * 1000 * 1000 //3 megabyte

const uploader = multer({
    storage,
    limits: {
        fileSize: maxSize
    }
})
module.exports = uploader
