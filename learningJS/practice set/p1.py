import socket 
S=socket.socket()
HOST='127.0.0.1'
PORT=12345
S.connect((HOST,PORT))  #for connection

data=S.recv(1024)
print("server response:",data.decode())

S.close()


