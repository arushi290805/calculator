def calculate(num1, num2, operator):
    if operator=='+':
        return num1+num2
    elif operator=='-':
        return num1-num2
    elif operator=='*':
        return num1*num2
    elif operator=='/':
        if num2==0:
            raise ValueError("Error: Division by zero")
        return num1/num2
    else:
        raise ValueError("Invalid operator")