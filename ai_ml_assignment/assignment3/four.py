mylist=[1,2,3,4,5,6,7,8,9,10]
even=[]
odd=[]
for i in mylist:
    if i % 2 == 0:
        even.append(i)
    else:
        odd.append(i)

oddTuple = tuple(odd)
evenTuple = tuple(even)

print(f"Odd tuple {oddTuple} even tuple {evenTuple}");

