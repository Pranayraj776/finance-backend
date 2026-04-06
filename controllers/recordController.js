const Record = require('../models/recordModel');

// Create Record
exports.createRecord = async (req, res) => {
  try {
    const { amount, type, category, notes } = req.body;

    if (!amount || !type || !category) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    const record = await Record.create({
      amount,
      type,
      category,
      notes,
      createdBy: req.headers.userid // mock user
    });

    res.status(201).json({
      message: 'Record created',
      record
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error creating record',
      error: error.message
    });
  }
};


// Get all records (with filtering)
exports.getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    let filter = {};

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const records = await Record.find(filter).sort({ date: -1 });

    res.status(200).json({
      count: records.length,
      records
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error fetching records',
      error: error.message
    });
  }
};

exports.getSummary = async (req, res) => {
  try {
    const records = await Record.find();

    let totalIncome = 0;
    let totalExpense = 0;

    records.forEach(record => {
      if (record.type === 'income') totalIncome += record.amount;
      if (record.type === 'expense') totalExpense += record.amount;
    });

    const netBalance = totalIncome - totalExpense;

    res.status(200).json({
      totalIncome,
      totalExpense,
      netBalance
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error generating summary',
      error: error.message
    });
  }
};