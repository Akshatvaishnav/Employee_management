sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/training/employee/employeeui/test/integration/pages/EmployeesList",
	"com/training/employee/employeeui/test/integration/pages/EmployeesObjectPage"
], function (JourneyRunner, EmployeesList, EmployeesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/training/employee/employeeui') + '/test/flp.html#app-preview',
        pages: {
			onTheEmployeesList: EmployeesList,
			onTheEmployeesObjectPage: EmployeesObjectPage
        },
        async: true
    });

    return runner;
});

