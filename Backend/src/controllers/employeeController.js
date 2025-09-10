const { prisma } = require('../config/database');
const { AppError } = require('../middleware/errorHandler');
const logger = require('../config/logger');

// Get all employees
const getAllEmployees = async (req, res, next) => {
  try {
    const employees = await prisma.employee.findMany({
      include: {
        department: true,
        position: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.status(200).json({
      status: 'success',
      results: employees.length,
      data: employees
    });
  } catch (error) {
    logger.error('Error fetching employees:', error);
    next(error);
  }
};

// Get employee by ID
const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const employee = await prisma.employee.findUnique({
      where: { id },
      include: {
        department: true,
        position: true,
        leaves: true,
        attendances: {
          take: 10,
          orderBy: {
            date: 'desc'
          }
        }
      }
    });

    if (!employee) {
      return next(new AppError('Employee not found', 404));
    }

    res.status(200).json({
      status: 'success',
      data: employee
    });
  } catch (error) {
    logger.error('Error fetching employee:', error);
    next(error);
  }
};

// Create new employee
const createEmployee = async (req, res, next) => {
  try {
    const {
      employeeId,
      firstName,
      lastName,
      email,
      phone,
      address,
      dateOfBirth,
      salary,
      departmentId,
      positionId
    } = req.body;

    // Check if employee with email already exists
    const existingEmployee = await prisma.employee.findUnique({
      where: { email }
    });

    if (existingEmployee) {
      return next(new AppError('Employee with this email already exists', 400));
    }

    // Check if employee ID already exists
    const existingEmployeeId = await prisma.employee.findUnique({
      where: { employeeId }
    });

    if (existingEmployeeId) {
      return next(new AppError('Employee with this ID already exists', 400));
    }

    // Verify department exists
    const department = await prisma.department.findUnique({
      where: { id: departmentId }
    });

    if (!department) {
      return next(new AppError('Department not found', 404));
    }

    // Verify position exists
    const position = await prisma.position.findUnique({
      where: { id: positionId }
    });

    if (!position) {
      return next(new AppError('Position not found', 404));
    }

    const employee = await prisma.employee.create({
      data: {
        employeeId,
        firstName,
        lastName,
        email,
        phone,
        address,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        salary,
        departmentId,
        positionId
      },
      include: {
        department: true,
        position: true
      }
    });

    logger.info(`New employee created: ${employee.id}`);

    res.status(201).json({
      status: 'success',
      data: employee
    });
  } catch (error) {
    logger.error('Error creating employee:', error);
    next(error);
  }
};

// Update employee
const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if employee exists
    const existingEmployee = await prisma.employee.findUnique({
      where: { id }
    });

    if (!existingEmployee) {
      return next(new AppError('Employee not found', 404));
    }

    // If email is being updated, check for duplicates
    if (updateData.email && updateData.email !== existingEmployee.email) {
      const emailExists = await prisma.employee.findUnique({
        where: { email: updateData.email }
      });

      if (emailExists) {
        return next(new AppError('Employee with this email already exists', 400));
      }
    }

    // If department is being updated, verify it exists
    if (updateData.departmentId) {
      const department = await prisma.department.findUnique({
        where: { id: updateData.departmentId }
      });

      if (!department) {
        return next(new AppError('Department not found', 404));
      }
    }

    // If position is being updated, verify it exists
    if (updateData.positionId) {
      const position = await prisma.position.findUnique({
        where: { id: updateData.positionId }
      });

      if (!position) {
        return next(new AppError('Position not found', 404));
      }
    }

    // Convert dateOfBirth to Date object if provided
    if (updateData.dateOfBirth) {
      updateData.dateOfBirth = new Date(updateData.dateOfBirth);
    }

    const employee = await prisma.employee.update({
      where: { id },
      data: updateData,
      include: {
        department: true,
        position: true
      }
    });

    logger.info(`Employee updated: ${employee.id}`);

    res.status(200).json({
      status: 'success',
      data: employee
    });
  } catch (error) {
    logger.error('Error updating employee:', error);
    next(error);
  }
};

// Delete employee
const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if employee exists
    const existingEmployee = await prisma.employee.findUnique({
      where: { id }
    });

    if (!existingEmployee) {
      return next(new AppError('Employee not found', 404));
    }

    await prisma.employee.delete({
      where: { id }
    });

    logger.info(`Employee deleted: ${id}`);

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    logger.error('Error deleting employee:', error);
    next(error);
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
