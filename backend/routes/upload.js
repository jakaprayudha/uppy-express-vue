const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

const router = express.Router()

// pastikan folder uploads ada
const uploadDir = path.join(__dirname, '../uploads')
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir)
}

// multer config (TANPA LIMIT SIZE)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname
    cb(null, uniqueName)
  }
})

const upload = multer({ storage })

/**
 * POST upload file
 */
router.post('/upload', upload.array('file', 5), (req, res) => {
  const files = req.files.map(file => ({
    name: file.originalname,
    filename: file.filename,
    size: file.size,
    type: file.mimetype,
    url: `http://localhost:8000/uploads/${file.filename}`
  }))

  res.json({
    status: 'success',
    files
  })
})

/**
 * GET list uploaded files
 */
/**
 * GET list uploaded files (API)
 */
router.get('/api/uploads', (req, res) => {
  const files = fs.readdirSync(uploadDir).map(filename => {
    const filePath = path.join(uploadDir, filename)
    const stat = fs.statSync(filePath)

    return {
      filename,
      size: stat.size,
      url: `http://localhost:8000/uploads/${filename}`
    }
  })

  res.json(files)
})

module.exports = router