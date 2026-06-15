import Submission from '../models/Submission.js';
import Task from '../models/Task.js';

// @desc    Submit a task report
// @route   POST /api/submissions
// @access  Private (Intern)
export const createSubmission = async (req, res) => {
  try {
    const { taskId, submissionText } = req.body;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.assignedTo.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized for this task' });
    }

    // Check if submission already exists
    const existingSubmission = await Submission.findOne({ taskId, userId: req.user._id });
    if (existingSubmission) {
      existingSubmission.submissionText = submissionText;
      existingSubmission.status = 'Pending Review';
      existingSubmission.submittedAt = Date.now();
      await existingSubmission.save();
      return res.json(existingSubmission);
    }

    const submission = await Submission.create({
      taskId,
      userId: req.user._id,
      submissionText,
    });

    // Update task status
    task.status = 'Completed';
    await task.save();

    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all submissions
// @route   GET /api/submissions
// @access  Private
export const getSubmissions = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'intern') {
      query.userId = req.user._id;
    }

    const submissions = await Submission.find(query)
      .populate('taskId', 'title dueDate')
      .populate('userId', 'name email')
      .sort({ submittedAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Review a submission (Approve/Reject + Feedback)
// @route   PUT /api/submissions/:id
// @access  Private/Admin
export const reviewSubmission = async (req, res) => {
  try {
    const { status, feedback } = req.body;
    const submission = await Submission.findById(req.params.id);

    if (submission) {
      submission.status = status || submission.status;
      submission.feedback = feedback || submission.feedback;

      const updatedSubmission = await submission.save();
      res.json(updatedSubmission);
    } else {
      res.status(404).json({ message: 'Submission not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete submission
// @route   DELETE /api/submissions/:id
// @access  Private/Admin
export const deleteSubmission = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);

    if (submission) {
      await Submission.deleteOne({ _id: submission._id });
      res.json({ message: 'Submission removed' });
    } else {
      res.status(404).json({ message: 'Submission not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get pending submissions count
// @route   GET /api/submissions/stats/pending
// @access  Private/Admin
export const getPendingSubmissionsCount = async (req, res) => {
  try {
    const count = await Submission.countDocuments({ status: 'Pending Review' });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
