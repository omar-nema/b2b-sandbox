#!/usr/bin/env python3
"""HTTPS SPA dev server — for testing on real mobile devices."""
import http.server, ssl, os

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split('?')[0].split('#')[0]
        if path in ('/dig', '/shuffle') or (path != '/' and not os.path.exists(path.lstrip('/'))):
            self.path = '/index.html'
        super().do_GET()

if __name__ == '__main__':
    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    ctx.load_cert_chain('/tmp/cert.pem', '/tmp/key.pem')
    s = http.server.HTTPServer(('', 8443), SPAHandler)
    s.socket = ctx.wrap_socket(s.socket, server_side=True)
    print('HTTPS dev server on https://192.168.86.21:8443')
    s.serve_forever()
