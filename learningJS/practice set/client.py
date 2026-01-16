import socket
import threading
c=socket.socket()
c.connect(('127.0.0.1',8080))
# message=input("enter message:")

respose=c.recv(1024).decode()
print(f"current date & time:{respose}")
c.close()