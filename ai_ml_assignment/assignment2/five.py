def sumOfNumber(n):
    sum=0;
    while n > 0 :
        sum+=n%10;
        n=int(n/10)
    return sum;
num=int(input("Enter a number "));
print(f"Sum of {num} is {sumOfNumber(num)}");


