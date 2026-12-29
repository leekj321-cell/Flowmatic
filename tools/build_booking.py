"""Keep the booking UI in a single response on high-latency connections."""
import base64
import hashlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent / "booking"


def build():
    html = (HERE / "booking_template.html").read_text(encoding="utf-8")
    for token, filename, tag in [("CSS", "style.css", "style"), ("JS", "app.js", "script")]:
        data = (ROOT / filename).read_text(encoding="utf-8")
        if "</" + tag in data.lower():
            raise ValueError("Invalid inline asset " + filename)
        digest = base64.b64encode(hashlib.sha256(data.encode("utf-8")).digest()).decode("ascii")
        html = html.replace("@@" + token + "_DIGEST@@", "sha256-" + digest)
        html = html.replace("@@" + token + "@@", data)
    if "@@" in html:
        raise ValueError("Unfilled booking template")
    (ROOT / "index.html").write_bytes(html.encode("utf-8"))


if __name__ == "__main__":
    build()
