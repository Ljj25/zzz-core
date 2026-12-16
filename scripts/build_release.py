#!/usr/bin/env python3
"""
一键更新 version.json（自动计算最新 dist/app.v*.js 的 SHA-256、统计开场白与世界书数量）。
用法：python scripts/build_release.py [--app-version 1.4.0] [--changelog "日志1" "日志2"]
"""
import argparse, datetime, glob, hashlib, json, os, re

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def sha256_file(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(65536), b''):
            h.update(chunk)
    return h.hexdigest()

def semver_key(v):
    return tuple(int(x) for x in re.findall(r'\d+', v)[:3])

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--app-version', default=None)
    ap.add_argument('--changelog', nargs='*', default=None)
    args = ap.parse_args()

    # Find latest dist/app.v*.js
    app_files = glob.glob(os.path.join(REPO_ROOT, 'dist', 'app.v*.js'))
    if not app_files:
        raise SystemExit('未在 dist/ 下找到 app.v*.js')
    if args.app_version:
        app_path = os.path.join(REPO_ROOT, 'dist', f'app.v{args.app_version}.js')
        app_ver = args.app_version
    else:
        pairs = []
        for p in app_files:
            m = re.search(r'app\.v([0-9]+\.[0-9]+\.[0-9]+)\.js$', os.path.basename(p))
            if m:
                pairs.append((semver_key(m.group(1)), m.group(1), p))
        pairs.sort()
        _, app_ver, app_path = pairs[-1]

    app_rel = 'dist/' + os.path.basename(app_path)
    app_sha = sha256_file(app_path)

    g_path = os.path.join(REPO_ROOT, 'data', 'greetings.json')
    g_data = json.load(open(g_path, 'r', encoding='utf-8')) if os.path.exists(g_path) else {'version': app_ver, 'items': []}

    w_path = os.path.join(REPO_ROOT, 'data', 'worldbook.json')
    w_data = json.load(open(w_path, 'r', encoding='utf-8')) if os.path.exists(w_path) else {'version': app_ver, 'entries': []}

    v_path = os.path.join(REPO_ROOT, 'version.json')
    old_v = json.load(open(v_path, 'r', encoding='utf-8')) if os.path.exists(v_path) else {}

    changelog = args.changelog if args.changelog else old_v.get('changelog') or [
        'v1.4.0 云端全量热更系统上线（GitHub 公开透明托管 × Cloudflare Pages 加速）',
        '云端新增 6 篇档位②高张力 1v1 单人开场白（席德 / 琉音 / 伊芙琳 / 格莉丝 / 薇薇安 / 德蕾琪娜）',
        '支持 SHA-256 完整性校验、本地全量离线兜底、世界书安全增量同步与一键回退内置版'
    ]

    manifest = {
        'schema': 1,
        'appVersion': app_ver,
        'appUrl': app_rel,
        'appSha256': app_sha,
        'appSize': os.path.getsize(app_path),
        'greetingsVersion': str(g_data.get('version', app_ver)),
        'greetingsUrl': 'data/greetings.json',
        'greetingsCount': len(g_data.get('items', [])),
        'worldbookVersion': str(w_data.get('version', app_ver)),
        'worldbookUrl': 'data/worldbook.json',
        'worldbookCount': len(w_data.get('entries', [])),
        'updatedAt': datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        'changelog': changelog,
    }
    with open(v_path, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    print(f'version.json updated -> app=v{app_ver} sha256={app_sha[:16]}... greetings={manifest["greetingsCount"]} wb={manifest["worldbookCount"]}')

if __name__ == '__main__':
    main()
