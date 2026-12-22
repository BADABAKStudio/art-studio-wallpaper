import os, json, urllib.request, ssl, traceback
tok = open(r"C:\Users\Рабочий\Documents\Яндекс диск\Yandex.Disk\Андрей\Сайт\API\API GitHub.txt", encoding="utf-8").read().strip()
path = r"C:\Users\Рабочий\Art-Studio-Wallpaper-gh\release\Art-Studio-Wallpaper-v1.0.1.zip"
out = r"C:\Users\Рабочий\Art-Studio-Wallpaper-gh\_upload_result.txt"
size = os.path.getsize(path)
open(out, "w").write(f"START {size}\n")
url = "https://uploads.github.com/repos/BADABAKStudio/art-studio-wallpaper/releases/492122257/assets?name=Art-Studio-Wallpaper-v1.0.1.zip"
ctx = ssl.create_default_context()
req = urllib.request.Request(url, data=open(path, "rb"), method="POST")
req.add_header("Authorization", "Bearer " + tok)
req.add_header("Content-Type", "application/zip")
req.add_header("Content-Length", str(size))
req.add_header("User-Agent", "Yuna-Bot")
try:
    with urllib.request.urlopen(req, context=ctx, timeout=3000) as r:
        data = json.loads(r.read().decode())
        open(out, "a").write(f"OK {data.get('name')} {data.get('size')} {data.get('state')}\n")
except Exception as e:
    open(out, "a").write(f"FAIL {type(e).__name__} {e}\n")
    traceback.print_exc(file=open(out, "a"))
