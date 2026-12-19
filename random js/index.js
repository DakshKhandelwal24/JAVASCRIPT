// 
const employees = [
  { id: 1, name: "Rahul", department: "IT", salary: 50000 },
  { id: 2, name: "Amit", department: "HR", salary: 35000 },
  { id: 3, name: "Priya", department: "IT", salary: 75000 },
  { id: 4, name: "Neha", department: "HR", salary: 45000 },
  { id: 5, name: "Raj", department: "Sales", salary: 60000 },
  { id: 6, name: "Simran", department: "IT", salary: 90000 },
  { id: 7, name: "Karan", department: "Sales", salary: 40000 }
];

const departments = [];

for (let i = 0; i < employees.length; i++) {
  const name = employees[i].department;
  if (departments.includes(name)) continue;
  departments.push(name);

  let total = 0, count = 0, highest = employees[i];
  for (let j = 0; j < employees.length; j++) {
    const employee = employees[j];
    if (employee.department === name) {
      total += employee.salary;
      count++;
      if (employee.salary > highest.salary) highest = employee;
    }
  }

  console.log(name);
  console.log("  Total salary: " + total);
  console.log("  Average salary: " + Math.round(total / count * 100) / 100);
  console.log("  Highest paid: " + highest.name);
  console.log("");
}