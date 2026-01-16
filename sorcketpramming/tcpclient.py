import socket

def start_client():
    client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    client_socket.connect(("localhost", 54321))  # Connect to server at localhost:12345
    
    message = "Hello, Server! i am riya"
    client_socket.send(message.encode("utf-8"))  # Send data to server
    response = client_socket.recv(1024).decode("utf-8")  # Receive data from server
    print(f"Server responded: {response}")
    client_socket.close()

if __name__ == "__main__":
    start_client()
