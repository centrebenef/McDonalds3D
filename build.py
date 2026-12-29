import subprocess, sys, pathlib, json
root = pathlib.Path(__file__).resolve().parent
views = json.loads((root / "views.json").read_text(encoding="utf-8-sig"))
subprocess.run([sys.executable, "-m", "ziglang", "c++", "-std=c++17", "-O2", "product.cpp", "-o", "renderer.exe"], cwd=root, check=True)
args = [str(views[k][v]) for k in ("hero", "card", "side") for v in ("yaw", "pitch")]
subprocess.run([str(root / "renderer.exe"), *args], cwd=root, check=True)
print("Scenes rendered in public/assets")
