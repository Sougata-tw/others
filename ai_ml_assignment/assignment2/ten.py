num=55;
attempt=0
while True:
    n=int(input("Enter the number : "))
    attempt+=1;
    if(n > num):
        print("Too high")
    elif(n<num):
        print("Too low");
    elif(n == num):
        print("Correct");
        break;
print("Total attempt ",attempt)