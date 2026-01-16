
import socket

def start_server():
    server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server_socket.bind(("localhost", 54321))  # Bind to localhost and port 12345
    server_socket.listen(5)  # Listen for up to 5 clients
    print("Server is listening on port 12345...")
    
    while True:
        client_socket, client_address = server_socket.accept()
        print(f"Connection established with {client_address}")
        data = client_socket.recv(1024).decode("utf-8")  # Receive data from client
        print(f"Received: {data}")
        client_socket.send(f"Echo: {data}".encode("utf-8"))  # Send data back to client
        client_socket.close()
        

if __name__ == "__main__":
    start_server()
