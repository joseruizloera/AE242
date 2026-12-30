"""Assemble the AE 242 site without changing its public URLs. Requires Python 3.9+."""

import re
import shutil
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "_site"
BASE = "https://joseruizloera.github.io/AE242/"


def sources():
    """Keep chapter paths in Git and serve their original filenames on Pages."""
    files = {}
    shared = ROOT / "site"
    assets = [shared / name for name in (
        "index.html", "study.css", "panels.js", "ae242-preview.png",
        "sitemap.xml", "THIRD-PARTY-NOTICES.txt",
    )]
    assets.extend(shared.glob("google*.html"))
    for path in (ROOT / "chapters").glob("*/*"):
        if path.suffix in {".html", ".pdf"}:
            assets.append(path)
    for path in assets:
        if not path.is_file() or path.is_symlink() or not path.stat().st_size:
            raise ValueError(f"Missing or invalid site file: {path}")
        if path.name in files:
            raise ValueError(f"Duplicate URL for {path} and {files[path.name]}")
        files[path.name] = path
    return files


def validate(files):
    home = files["index.html"].read_text(encoding="utf-8")
    lessons = {name for name, path in files.items()
               if path.parent.parent == ROOT / "chapters" and name.endswith(".html")
               and not name.endswith("-simulation.html")}
    pdfs = {name for name in files if name.endswith(".pdf")}
    if not lessons or not pdfs:
        raise ValueError("Missing lessons or PDFs")
    public = {BASE} | {BASE + name for name in lessons | pdfs}
    sitemap = {node.text for node in ElementTree.parse(files["sitemap.xml"]).findall(".//{*}loc")}
    if public != sitemap:
        raise ValueError(f"Check sitemap entries: {public ^ sitemap}")
    links = {urlsplit(url).path for url in re.findall(r'<a href="([^"]+)"', home)}
    if missing := (lessons | pdfs) - links:
        raise ValueError(f"Missing from homepage: {missing}")
    for name in lessons | {"index.html"}:
        html = files[name].read_text(encoding="utf-8")
        for target in re.findall(r' (?:href|src|data-src)="([^"]+)"', html):
            url = urlsplit(target)
            if not url.scheme and not url.netloc and url.path not in ("", "./") and url.path not in files:
                raise ValueError(f"Broken link in {name}: {target}")
    print(f"Checked {len(lessons)} labs, {len(pdfs)} PDFs and {len(sitemap)} sitemap entries.")


def main():
    files = sources()
    validate(files)
    if OUT.is_symlink():
        raise ValueError("Use a regular directory for _site")
    OUT.mkdir(exist_ok=True)
    for dest in OUT.iterdir():
        if dest.is_symlink() or dest.name not in files or not dest.is_file():
            raise ValueError(f"Unexpected file in _site. Move it aside and rebuild: {dest}")
    for name, source in files.items():
        shutil.copyfile(source, OUT / name)
    print(f"Built {len(files)} files in {OUT}")


if __name__ == "__main__":
    main()
