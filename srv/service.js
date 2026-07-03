const cds = require('@sap/cds');
const { func } = require('@sap/cds/lib/ql/cds-ql');
const { SELECT } = cds.ql;


module.exports = cds.service.impl(async function () {
    const { Employees, LeaveRequests } = this.entities;
    this.before('UPDATE', Employees, validateEmployee);
    this.before('CREATE', Employees, validateEmployee);
    this.before('CREATE', LeaveRequests, validateLeaveRequest);
    this.on('approve', LeaveRequests, approveLeave);
});

        
function capitalize(text){
    if (!text) {return text;}
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();  
}

async function validateEmployee(req) {
    const data = req.data;

    const tx = cds.tx(req);

    if (data.salary <= 0) {
            req.reject(400, 'Salary must be greater than zero.');
        }

        const exististingEmployee = await tx.one(
            SELECT.one
            .from(Employees)
            
            .where({
                employeeNo: data.employeeNo
            })
        );  

        if (exististingEmployee) {
            req.reject(400, 'Employee with this EmployeeNo already exists.');
        }
        if (data.Email) {
            data.Email = data.Email.toLowerCase().trim();
        }

        data.FirstName = capitalize(data.FirstName);
        data.LastName = capitalize(data.LastName);
}

async function validateLeaveRequest(req) {
    const tx = cds.tx(req);

    const employee = await tx.run(
        SELECT.one
        .from(Employees)
        .where({
            ID: req.data.employee_ID
        })
    );

    if (!employee) {
        req.reject(400, 'Employee not found.');
    }

    const STATUS = {
        ACTIVE: 'Active',
        INACTIVE: 'Inactive',
        PENDING: 'Pending',
        APPROVED: 'Approved',
        REJECTED: 'Rejected'
    };
    
    if (employee.Status !== STATUS.ACTIVE) {
        req.reject(400, "Inactive employees cannot apply for leave.");
    }
}

async function approveLeave(req) {
    const tx = cds.tx(req);

    const leaveID = req.params[0].ID;

    await tx.run(
        UPDATE(LeaveRequests)
        .set({ status: 'Approved' })
        .where({ ID: leaveID })
    );

    return { message: 'Leave request approved successfully.' };
}

async function getEmployeeCount(req) {
    const tx = cds.tx(req);

    const empployees = await tx.run(
        SELECT.from(Employees)
    );

    return empployees.length;
}