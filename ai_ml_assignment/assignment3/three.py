l1=[]
l2=[]
print("First list ");
for i in range(0,3):
    n=int(input("Enter number "))
    l1.append(n)

print("Second list ");
for j in range(0,3):
    n=int(input("Enter number "))
    l2.append(n)

print(f"l1 = {l1} l2 = {l2}");

merge=[*l1,*l2]
print(sorted(merge))