#!/usr/bin/env python3
"""Lokaler Vorschau-Server für die statische Website.

Aufruf:  python3 dev-server.py [port]
Standard-Port: 8000  ->  http://localhost:8000
"""
import http.server, socketserver, sys, os

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      '.woff2': 'font/woff2'}
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"▶ Vorschau läuft auf http://localhost:{PORT}")
    print("  Strg+C zum Beenden.")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer gestoppt.")
