words = ["apple","banana","kiwi","cherry","mango"]
dist={}
for i in words:
    dist[f'{i}']=len(i)
print(dist)