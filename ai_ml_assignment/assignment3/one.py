stri = str(input("Enter a string : "))
print(stri)
i=0;
j=len(stri)-1;
print(f'i= {i} j= {j}')

while i <= j:
    if repr(stri[i])!=repr(stri[j]):
        print("In if ",stri[i])
        break;
    i+=1;
    j-=1;

if i== int(len(stri)/2) or i == int(len(stri)/2+1):
    print(f'Given string {stri} is pallindrom');
else:
    print(f'Given string {stri} is not palindrom');