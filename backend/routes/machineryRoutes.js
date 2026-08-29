const express = require('express');
const multer = require('multer');
const path = require('path');
const authMiddleware = require('../middleware/authMiddleware');
const {
  addMachinery,
  getAllMachinery,
  getMachineryByCategory,
  getMachineryCount,
  getAllCategories,
  getUserMachineries,
  deleteMachinery,
} = require('../controllers/machineryController');

const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    // Only allow image files
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// POST /api/machinery - Add new machinery (protected)
router.post('/', authMiddleware, upload.single('image'), addMachinery);

// DELETE /api/machinery/:id - Delete machinery (protected, owner only)
router.delete('/:id', authMiddleware, deleteMachinery);

// GET /api/machinery/my-machineries - Get user's own machineries (protected)
router.get('/my-machineries', authMiddleware, getUserMachineries);

// GET /api/machinery/count - Get total available machinery count
router.get('/count', getMachineryCount);

// GET /api/machinery/category/:categoryId - Get machinery by category
router.get('/category/:categoryId', getMachineryByCategory);

// GET /api/machinery/categories - Get all categories
router.get('/categories', getAllCategories);

// GET /api/machinery - Get all available machinery (must be last)
router.get('/', getAllMachinery);

module.exports = router;
