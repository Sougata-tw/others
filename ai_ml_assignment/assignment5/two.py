with open("log.txt","a") as f:
    for i in range(5):
        f.write("Program runs successfully!\n")

line=True
with open("log.txt","r") as f:
    while line:
        line = f.readline()
        print(line)
