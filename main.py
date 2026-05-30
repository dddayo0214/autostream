import subprocess
import time
import psutil

GAME_NAME = "TETR.IO.exe"

def is_game_running():
    for proc in psutil.process_iter(['name']):
        if proc.info['name'] == GAME_NAME:
            return True
    return False

if __name__ == "__main__":
    already_started = False
    while True:
        if is_game_running() and not already_started:
            print("game started, calling Node.js to stream...")
            subprocess.Popen(["node", "streamlabs-obs-socket-client-master\examples\start_stream.js"])
            already_started = True
        elif not is_game_running() and already_started:
            print("game over, calling Node.js to end stream...")
            subprocess.Popen(["node", "streamlabs-obs-socket-client-master\examples\end_stream.js"])
            already_started = False
        time.sleep(2)
