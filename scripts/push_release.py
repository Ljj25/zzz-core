#!/usr/bin/env python3
"""
一键热更发布脚本：自动重新计算 SHA-256 更新 version.json + 自动识别本机系统代理并推送至 GitHub（Cloudflare Pages 约15秒自动上线）。
用法：python scripts/push_release.py "本次更新说明"
"""
import os, subprocess, sys, urllib.request

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GIT_EXE = r'E:\Git\cmd\git.EXE'
PY_EXE = sys.executable

def main():
    msg = sys.argv[1] if len(sys.argv) > 1 else 'chore: update hot-update release'
    subprocess.run([PY_EXE, os.path.join(REPO_ROOT, 'scripts', 'build_release.py')], check=True)
    subprocess.run([GIT_EXE, 'add', '.'], cwd=REPO_ROOT, check=True)
    c = subprocess.run([GIT_EXE, 'commit', '-m', msg], cwd=REPO_ROOT, capture_output=True, text=True, encoding='utf-8', errors='replace')
    print(c.stdout.strip() or c.stderr.strip())

    proxies = urllib.request.getproxies()
    proxy_url = proxies.get('https') or proxies.get('http') or ''
    env = os.environ.copy()
    env['GIT_TERMINAL_PROMPT'] = '0'
    env['GIT_CONFIG_GLOBAL'] = 'NUL'
    if proxy_url:
        env['HTTP_PROXY'] = proxy_url
        env['HTTPS_PROXY'] = proxy_url

    cmd = [GIT_EXE, '-c', 'credential.helper=!E:/Github/gh.EXE auth git-credential', '-c', 'http.postBuffer=524288000']
    if proxy_url:
        cmd += ['-c', f'http.proxy={proxy_url}', '-c', f'https.proxy={proxy_url}']
    cmd += ['push', 'origin', 'main']
    p = subprocess.run(cmd, cwd=REPO_ROOT, env=env, capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=30)
    print('PUSH rc=', p.returncode, p.stdout.strip(), p.stderr.strip())
    if p.returncode != 0:
        raise SystemExit(p.returncode)

if __name__ == '__main__':
    main()
