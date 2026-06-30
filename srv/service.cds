using { ems.db as db } from '../db/schema';

service EmployeeService {

    entity Departments 
        as projection on db.Departments;

    entity Employees 
        as projection on db.Employees;

    entity LeaveRequests
        as projection on db.LeaveRequests;
}