a= int(input("Enter first number "))
b= int(input("Enter second number "))
odd=0;
even=0;
for i in range(a,b+1):
    if i%2==0:
        print(i," is even")
        even+=i;
    else:
        print(i," is odd")
        odd+=i;

print("Addition of all even number from range ",a, " to ",b," is ",even);
print("Addition of all odd number from range ",a, " to ",b," is ",odd);