list1 =[1,2,3,4,5] 
list2 =[5,6,7,8]
set1=set(list1)
set2=set(list2)
if len(set1.intersection(set2)) == 0:
    print("No common element")
else:
    print("Has common element",set1.intersection(set2))