const Rental = require('../models/Rental');
const Machinery = require('../models/Machinery');
const User = require('../models/User');

// Create a rental
const createRental = async (req, res) => {
  try {
    const { machineryId, startTime, endTime } = req.body;
    const renterId = req.user.id;

    // Validate input
    if (!machineryId || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: 'Please provide machineryId, startTime, and endTime',
      });
    }

    // Check if machinery exists and is available
    const machinery = await Machinery.findByPk(machineryId, {
      include: [{ model: User, as: 'owner' }],
    });

    if (!machinery) {
      return res.status(404).json({
        success: false,
        message: 'Machinery not found',
      });
    }

    if (!machinery.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Machinery is not available for rent',
      });
    }

    // Prevent renting own machinery
    if (machinery.ownerId === renterId) {
      return res.status(400).json({
        success: false,
        message: 'Cannot rent your own machinery',
      });
    }

    // Parse dates
    const start = new Date(startTime);
    const end = new Date(endTime);

    // Validate dates
    if (start >= end) {
      return res.status(400).json({
        success: false,
        message: 'End time must be after start time',
      });
    }

    // Calculate total hours and cost
    const totalHours = (end - start) / (1000 * 60 * 60); // Convert milliseconds to hours
    const totalCost = totalHours * machinery.rentPerHour;

    // Create rental
    const newRental = await Rental.create({
      machineryId,
      renterId,
      startTime: start,
      endTime: end,
      totalHours: parseFloat(totalHours.toFixed(2)),
      totalCost: parseFloat(totalCost.toFixed(2)),
      status: 'Active',
    });

    // Update machinery availability
    await machinery.update({ isAvailable: false });

    // Fetch rental with associations
    const rental = await Rental.findByPk(newRental.id, {
      include: [
        { model: User, as: 'renter', attributes: ['id', 'name', 'email'] },
        {
          model: Machinery,
          include: [
            { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
          ],
        },
      ],
    });

    return res.status(201).json({
      success: true,
      message: 'Rental created successfully',
      rental,
    });
  } catch (error) {
    console.error('Create rental error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error creating rental',
      error: error.message,
    });
  }
};

// Complete a rental
const completeRental = async (req, res) => {
  try {
    const { id } = req.params;

    // Find rental
    const rental = await Rental.findByPk(id);

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found',
      });
    }

    if (rental.status === 'Completed') {
      return res.status(400).json({
        success: false,
        message: 'Rental is already completed',
      });
    }

    // Update rental status
    await rental.update({
      status: 'Completed',
    });

    // Make machinery available again
    await Machinery.update(
      { isAvailable: true },
      { where: { id: rental.machineryId } }
    );

    // Fetch rental with associations
    const updatedRental = await Rental.findByPk(id, {
      include: [
        { model: User, as: 'renter', attributes: ['id', 'name', 'email'] },
        {
          model: Machinery,
          include: [
            { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
          ],
        },
      ],
    });

    return res.status(200).json({
      success: true,
      message: 'Rental completed successfully',
      rental: updatedRental,
    });
  } catch (error) {
    console.error('Complete rental error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error completing rental',
      error: error.message,
    });
  }
};

// Get user's rentals
const getUserRentals = async (req, res) => {
  try {
    const userId = req.user.id;

    const rentals = await Rental.findAll({
      where: { renterId: userId },
      include: [
        { model: User, as: 'renter', attributes: ['id', 'name', 'email'] },
        {
          model: Machinery,
          include: [
            { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
          ],
        },
      ],
      order: [['id', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      message: 'User rentals fetched successfully',
      rentals,
    });
  } catch (error) {
    console.error('Get user rentals error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching user rentals',
      error: error.message,
    });
  }
};

module.exports = {
  createRental,
  completeRental,
  getUserRentals,
};
