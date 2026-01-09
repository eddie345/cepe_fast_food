# Converting CWA to GPA or vice versa
print("selct your option 1: (CWA to GPA) or 2:  (GPA to CWA)" )
option = int(input("Enter your option:"))


if option == 1:
    cwa = float(input('Enter your CWA:'))
    gpa = (cwa * 4) / 100
    print(f'Your GPA is {gpa}')


elif option == 2:
    gpa = float(input ("Enter your GPA: "))
    cwa = (gpa * 100) / 4 
    print(f'your CWA is {cwa}')
else:
    print(f"Invalid option , select 1 or 2")


