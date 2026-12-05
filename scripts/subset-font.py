"""빌드된 페이지(dist/)에 실제로 쓰인 글자만 담은 Pretendard 가변 폰트 한 장을 만든다.

pretendard 패키지의 '동적 서브셋'은 @font-face 92개로 나뉘어 있어 첫 페이지에서만 17개 파일이
따로 도착하고, 도착할 때마다 페이지 전체를 다시 배치한다. 한 파일로 합치면 요청 1번, 재배치 1번.

실행: npm run font  (빌드 → 이 스크립트 → 다시 빌드)
필요: pip install fonttools brotli
"""
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2'
OUT = ROOT / 'public/fonts/pretendard-subset.woff2'
CHARS = ROOT / 'scripts/font-chars.txt'

used = {chr(c) for c in range(0x20, 0x7F)}  # 영문·숫자·기호는 늘 포함
for f in (ROOT / 'dist').rglob('*'):
    if f.suffix in ('.html', '.js'):
        used.update(ch for ch in f.read_text(encoding='utf-8') if ord(ch) > 0x7E)
used -= {'﻿'}

chars = ''.join(sorted(used))
CHARS.write_text(chars, encoding='utf-8')

opts = subset.Options()
opts.flavor = 'woff2'
opts.layout_features = ['*']
opts.name_IDs = ['*']
opts.notdef_outline = True
font = subset.load_font(str(SRC), opts)
sub = subset.Subsetter(opts)
sub.populate(unicodes=[ord(c) for c in chars])
sub.subset(font)
OUT.parent.mkdir(parents=True, exist_ok=True)
subset.save_font(font, str(OUT), opts)
print(f'{len(chars)} chars -> {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)')
