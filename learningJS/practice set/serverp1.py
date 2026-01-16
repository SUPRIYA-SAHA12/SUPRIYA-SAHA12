import socket
import datetime
HOST='127.0.0.1'
PORT=12345
S=socket.socket()
S.bind((HOST,PORT))
S.listen()
print(f"server is listening:{HOST,PORT}.....")
while True:
     S,addrs=S.accept()
     print(f"connected by:{addrs}")
     now=datetime.datetime.now()
     str=now.strftime("%Y-%m-%d %H:%M:%S %A")
     S.sendall(str.encode())

     S.close()



