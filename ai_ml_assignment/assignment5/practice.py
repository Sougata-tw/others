f = open("practice.txt","r")
count=0
while True:
    count+=1
    content = str(f.readline());
    if content.count("Python"):
        print(f"Python present in line no. {count}")
        break
    elif content == None:
        break

f.close()
