"""Reassemble versioned video assets before a GitHub Pages build."""
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'video-assets'
OUTPUT = ROOT / 'static' / 'videos'
OUTPUT.mkdir(parents=True, exist_ok=True)
for item in json.loads((ASSETS / 'manifest.json').read_text()):
    name = item['file']
    if Path(name).name != name:
        raise ValueError('Video filename must not contain directories')
    target = OUTPUT / name
    temporary = target.with_suffix('.assembling')
    digest = hashlib.sha256()
    size = 0
    with temporary.open('wb') as output:
        for part in item['parts']:
            if Path(part).name != part:
                raise ValueError('Part filename must not contain directories')
            with (ASSETS / part).open('rb') as source:
                while True:
                    block = source.read(1024 * 1024)
                    if not block:
                        break
                    output.write(block)
                    digest.update(block)
                    size += len(block)
    if size != item['bytes'] or digest.hexdigest() != item['sha256']:
        temporary.unlink(missing_ok=True)
        raise ValueError('Video integrity check failed: ' + name)
    temporary.replace(target)
    print('Verified and assembled ' + name)
