const Employee = require('../models/employee.js');
const employeeCtrl = {};

employeeCtrl.getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json('Error show employees');
    }
}

employeeCtrl.getEmployee = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        res.status(200).json(employee);

    } catch (error) {
        res.status(500).json('Error show employee');

    }
}

employeeCtrl.createEmployees = async (req, res) => {
    try {

        const employee = new Employee(req.body);
        await employee.save()
        res.status(200).json({ status: 'Employee Saved' });
    } catch (error) {
        res.status(500).json('Error create employee');

    }

}
employeeCtrl.editEmployee = async (req, res) => {
    try {
        const { id } = req.params
        const employee = {
            name: req.body.name,
            position: req.body.position,
            office: req.body.office,
            salary: req.body.salary,
        }

        await Employee.findByIdAndUpdate(id, { $set: employee }, { new: true });

        res.status(200).json({ status: 'Employee update' });
    } catch (error) {
        res.status(500).json('Error edit employee');

    }
}
employeeCtrl.deleteEmployee = async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);

        res.status(200).json({ status: 'Employee deleted' });
    } catch (error) {
        res.status(500).json('Error delete employee');

    }
}

module.exports = employeeCtrl;


