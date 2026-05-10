num1=int(input("Enter number 1 "))
num2=int(input("Enter number 2 "))

print("Before swap num1 = ",num1," num2 = ",num2);
temp=num1;
num1=num2;
num2=temp;
print("After swap with third variable, num1 = ",num1," num2 = ",num2);

num1= num1+num2;
num2 = num1-num2;
num1=num1-num2;
print("Swaping without using third variable : num1 = ",num1," num2 = ",num2);



