import Task from '../models/Task.js';

const sendResponse = (res, status, success, message, data = null) => {
  res.status(status).json({
    success,
    message,
    data
  });
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId }).sort({ createdAt: -1 });
    sendResponse(res, 200, true, 'Tasks fetched successfully', tasks);
  } catch (error) {
    console.error('Error in getTasks:', error);
    sendResponse(res, 500, false, error.message);
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const task = await Task.create({ title, description, userId: req.userId });
    
    sendResponse(res, 201, true, 'Task created successfully', task);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

export const updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!task) {
      return sendResponse(res, 404, false, 'Task not found');
    }
    sendResponse(res, 200, true, 'Task updated successfully', task);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!task) {
      return sendResponse(res, 404, false, 'Task not found');
    }

    sendResponse(res, 200, true, 'Task deleted successfully');
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};
