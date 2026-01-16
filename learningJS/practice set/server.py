import socket
import datetime

s=socket.socket()
s.bind(('localhost',8080))
s.listen(4)
print("server is listening......")


while True:
    try:
        c,addr=s.accept()
        print(f"received address:{addr}")
        
        Date=datetime.datetime.now().strftime("%A")
    except:
        break
    c.sendall(Date.encode())
c.close()




        