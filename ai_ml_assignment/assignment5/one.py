with open('name.txt','w') as f:
    for i in range(5):
        name=str(input(f"Enter {i+1}'s name: "))
        f.write(f'{name}\n')

with open('name.txt','r') as f:
    name=f.read()
    print(name)