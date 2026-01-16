import socket

# Create a socket object
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

# Define the port on which the server will listen
port = 8080

# Bind to the port
s.bind(("0.0.0.0", port))  # "0.0.0.0" allows connections from any IP
s.listen(1)  # Listen for incoming connections

print("Server started, waiting for client request...")

# Accept connection from client
c, addr = s.accept()
print(f"Connected to client: {addr}")

# Function to perform calculations
def calculate(op, x, y):
    if op == '+':
        return x + y
    elif op == '-':
        return x - y
    elif op == '*':
        return x * y
    elif op == '/':
        return x / y 
    else:
        return "Invalid operator"


while True:
    
    data = c.recv(1024).decode()

    if not data:
        break  

    # try:
        
        op, x, y = data.split()
        x = int(x)
        y = int(y)

        result = calculate(op, x, y)

    # except Exception as e:
    #     result = f"Error: {str(e)}"

    
    c.send(str(result).encode())


c.close()
s.close()
