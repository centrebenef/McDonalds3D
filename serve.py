from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path=self.translate_path(self.path.split('?')[0])
        if not Path(path).exists() and '.' not in self.path.split('?')[0].split('/')[-1]:
            self.path='/index.html'
        return super().do_GET()
if __name__=='__main__':
    os.chdir(Path(__file__).parent/'public')
    print('McDonald’s demo: http://localhost:8765',flush=True)
    ThreadingHTTPServer(('0.0.0.0',8765),Handler).serve_forever()

