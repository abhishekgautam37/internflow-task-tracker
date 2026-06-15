import Attendance from '../models/Attendance.js';
import User from '../models/User.js';

// @desc    Mark attendance
// @route   POST /api/attendance
// @access  Private (Intern)
export const markAttendance = async (req, res) => {
  const { date, status, remarks } = req.body;
  const userId = req.user._id;

  try {
    // Check if attendance already exists for this date
    const exists = await Attendance.findOne({ userId, date });
    if (exists) {
      return res.status(400).json({ message: 'Attendance already marked for this date' });
    }

    const attendance = await Attendance.create({
      userId,
      date,
      status: status || 'Present',
      remarks,
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all attendance records (with filters)
// @route   GET /api/attendance
// @access  Private
export const getAttendance = async (req, res) => {
  try {
    let query = {};
    
    // If intern, only get their own records
    if (req.user.role === 'intern') {
      query.userId = req.user._id;
    } else if (req.query.userId) {
      query.userId = req.query.userId;
    }

    if (req.query.date) {
      query.date = req.query.date;
    }

    const records = await Attendance.find(query).populate('userId', 'name email').sort({ date: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update attendance record
// @route   PUT /api/attendance/:id
// @access  Private/Admin
export const updateAttendance = async (req, res) => {
  try {
    const record = await Attendance.findById(req.params.id);

    if (record) {
      record.status = req.body.status || record.status;
      record.remarks = req.body.remarks || record.remarks;

      const updatedRecord = await record.save();
      res.json(updatedRecord);
    } else {
      res.status(404).json({ message: 'Attendance record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete attendance record
// @route   DELETE /api/attendance/:id
// @access  Private/Admin
export const deleteAttendance = async (req, res) => {
  try {
    const record = await Attendance.findById(req.params.id);

    if (record) {
      await Attendance.deleteOne({ _id: record._id });
      res.json({ message: 'Attendance record removed' });
    } else {
      res.status(404).json({ message: 'Attendance record not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get today's attendance stat (Admin)
// @route   GET /api/attendance/stats/today
// @access  Private/Admin
export const getTodayAttendanceStats = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const records = await Attendance.find({ date: today });
    const presentCount = records.filter(r => r.status === 'Present').length;
    res.json({ presentCount, totalMarked: records.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
