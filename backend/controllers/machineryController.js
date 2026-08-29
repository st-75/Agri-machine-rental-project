const Machinery = require('../models/Machinery');
const Category = require('../models/Category');
const User = require('../models/User');

// Add new machinery
const addMachinery = async (req, res) => {
  try {
    const { name, description, categoryId, rentPerHour } = req.body;
    const userId = req.user.id;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    // Validate input
    if (!name || !categoryId || !rentPerHour) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (name, categoryId, rentPerHour)',
      });
    }

    // Check if category exists
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category ID',
      });
    }

    // Create machinery
    const newMachinery = await Machinery.create({
      name,
      description,
      categoryId,
      ownerId: userId,
      rentPerHour,
      imagePath,
      isAvailable: true,
    });

    // Fetch with associations
    const machinery = await Machinery.findByPk(newMachinery.id, {
      include: [
        { model: Category },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
      ],
    });

    return res.status(201).json({
      success: true,
      message: 'Machinery added successfully',
      machinery,
    });
  } catch (error) {
    console.error('Add machinery error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error adding machinery',
      error: error.message,
    });
  }
};

// Get all available machinery
const getAllMachinery = async (req, res) => {
  try {
    const { categoryId } = req.query;

    let where = { isAvailable: true };
    if (categoryId) {
      where.categoryId = categoryId;
    }

    const machinery = await Machinery.findAll({
      where,
      include: [
        { model: Category },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
      ],
      order: [['id', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      message: 'Machinery list fetched successfully',
      count: machinery.length,
      machinery,
    });
  } catch (error) {
    console.error('Get machinery error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching machinery',
      error: error.message,
    });
  }
};

// Get machinery by category
const getMachineryByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const machinery = await Machinery.findAll({
      where: { categoryId, isAvailable: true },
      include: [
        { model: Category },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
      ],
    });

    return res.status(200).json({
      success: true,
      message: 'Machinery by category fetched successfully',
      count: machinery.length,
      machinery,
    });
  } catch (error) {
    console.error('Get machinery by category error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching machinery by category',
      error: error.message,
    });
  }
};

// Get total available machinery count
const getMachineryCount = async (req, res) => {
  try {
    const count = await Machinery.count({ where: { isAvailable: true } });

    return res.status(200).json({
      success: true,
      message: 'Available machinery count fetched',
      totalAvailable: count,
    });
  } catch (error) {
    console.error('Get machinery count error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching machinery count',
      error: error.message,
    });
  }
};

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();

    return res.status(200).json({
      success: true,
      message: 'Categories fetched successfully',
      categories,
    });
  } catch (error) {
    console.error('Get categories error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message,
    });
  }
};

// Get user's own machineries
const getUserMachineries = async (req, res) => {
  try {
    const userId = req.user.id;

    const machineries = await Machinery.findAll({
      where: { ownerId: userId },
      include: [
        { model: Category },
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
      ],
      order: [['id', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      message: 'User machineries fetched successfully',
      count: machineries.length,
      machineries,
    });
  } catch (error) {
    console.error('Get user machineries error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching user machineries',
      error: error.message,
    });
  }
};

// Delete machinery (only owner can delete)
const deleteMachinery = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const Rental = require('../models/Rental');

    // Find machinery
    const machinery = await Machinery.findByPk(id);

    if (!machinery) {
      return res.status(404).json({
        success: false,
        message: 'Machinery not found',
      });
    }

    // Check if user is the owner
    if (machinery.ownerId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this machinery',
      });
    }

    // Check if there are active rentals
    const activeRentals = await Rental.count({
      where: { machineryId: id, status: 'Active' },
    });

    if (activeRentals > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete machinery with active rentals. Complete all rentals first.',
      });
    }

    // Delete all associated rentals (completed ones)
    await Rental.destroy({
      where: { machineryId: id },
    });

    // Delete machinery
    await machinery.destroy();

    return res.status(200).json({
      success: true,
      message: 'Machinery deleted successfully',
    });
  } catch (error) {
    console.error('Delete machinery error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error deleting machinery',
      error: error.message,
    });
  }
};

module.exports = {
  addMachinery,
  getAllMachinery,
  getMachineryByCategory,
  getMachineryCount,
  getAllCategories,
  getUserMachineries,
  deleteMachinery,
};
