"""Lance la PWA sur l'interface locale de cet ordinateur."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

root = Path(__file__).resolve().parent
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
with ThreadingHTTPServer(("127.0.0.1", 8765), handler) as server:
    print("Shakespeare : http://localhost:8765/index.html — Ctrl+C pour fermer.")
    webbrowser.open("http://localhost:8765/index.html")
    server.serve_forever()

