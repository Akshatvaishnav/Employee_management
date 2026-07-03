namespace ems.db;

using {
    cuid,
    managed
} from '@sap/cds/common';


entity Departments : cuid, managed {

    DepartmentID   : String(10);

    DepartmentName : String(100);

    Location       : String(100);

    ManagerName    : String(100);

    Employees      : Association to many Employees
                         on Employees.Department = $self;
}

entity Employees : cuid, managed {

    EmployeeNo    : String(10);

    FirstName     : String(50);

    LastName      : String(50);

    Email         : String(100);

    Phone         : String(20);

    JoiningDate   : Date;

    Salary        : Decimal(15, 2);

    Status        : String(20) default 'Active';

    Department    : Association to Departments;

    LeaveRequests : Composition of many LeaveRequests
                        on LeaveRequests.Employee = $self;
}

entity LeaveRequests : cuid, managed {

    Employee : Association to Employees;

    FromDate : Date;

    ToDate   : Date;

    Reason   : String(500);

    Status   : String(20) default 'Pending';
}
