dist={
    "Amit":98
}



while True:
    print(" A - Add a student,\n B - Update marks\n C - Search for a student\n D - Display all the student and their marks \n E - Exit \n Enter A, B, C, D, E for the above operations\n");
    opr = str(input("Enter what you want "))
    if opr == 'A':
        name=str(input("Enter student name "))
        marks=str(input("Enter student marks "))
        dist[f'{name}']=marks
        print(dist)
        continue
    elif opr == 'B':
        name=str(input("Enter student marks that you want to update "))
        if dist.get(f'{name}') == None:
            print("Student not exist")
            continue
        marks=int(input("Enter his marks "))
        dist[f'{name}']=marks
        continue
    elif opr == 'C':
        name=str(input("Enter name whome you want to search "))
        if dist.get(f'{name}') == None:
            print("Student not exist")
        else:
            print(f"Marks of {name} is {dist[f'{name}']}")
        continue
    elif opr == 'D':
        print(dist)
        continue
    elif opr == 'E':
        break

