l1=[1,2,3,4,5,6,5,4,3,2,1]
s1=set(l1[0:int(len(l1)/2)])
s2=set(l1[int(len(l1)/2):])
print(f"s1 = {s1} s2 {s2}")
print(f"Common elements {s1.intersection(s2)}");