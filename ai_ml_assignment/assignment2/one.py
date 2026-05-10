def calculateTax(s,t):
    inr = (s*t)/100;
    print("Inr ",inr);
    return inr;

salary = int(input("Enter your salary : "));


if (salary < 30000):
    print("In 1");
    print("Tax for salary < 30000 is ",calculateTax(salary,5));
elif salary >= 30000 and salary <= 70000:
    print("In 2");
    print("Tax for 30000 > salary < 70000 is ",calculateTax(salary,15));
elif (salary > 70000):
    print("In 3");
    print("Tax for salary > 70000 is ",calculateTax(salary, 25));
else:
    print("Something went wrong ",(salary < 70000))