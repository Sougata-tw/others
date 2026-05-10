def allDigits(n):
    l=[];
    while n > 0:
        r = n%10;
        l.append(r)

        n=int(n/10);
        print("n=",n)
    print("Digits of the given numbers are ");
    for i in range(0,len(l)):
        print(l[i])
    
    
num = int(input("Enter the number "));
allDigits(num)