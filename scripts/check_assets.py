#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
check_assets.py -- fail if any page references a local file that is not shipped.

The dashboards are static HTML + a handful of plain JS data files. There is no
bundler, so a broken relative path only shows up as a blank chart at view time.
This script closes that gap: it walks every local reference in the two pages and
in the data files, then asserts the target exists on disk.

Checks:
  1. src= / href= in HTML (skips http(s), data:, #anchors, javascript:)
  2. url(...) in inline CSS
  3. string literals ending in an asset extension inside data/*.js

Usage:  python scripts/check_assets.py [repo_root]
Exit:   0 = all references resolve, 1 = at least one missing
"""

import os
import re
import sys

PAGE_GLOB = (".html",)
SKIP_PREFIX = ("http://", "https://", "data:", "#", "javascript:", "mailto:", "//")
# A real local reference is a plain path. Anything built by string concatenation
# at runtime (' + safeUrl(x) + ') is not a static reference and is skipped.
RE_PLAIN_PATH = re.compile(r"^[A-Za-z0-9_][A-Za-z0-9_./-]*$")

RE_SRC = re.compile(r'(?:src|href)\s*=\s*"([^"]+)"')
RE_CSS_URL = re.compile(r"url\(\s*['\"]?([^'\")]+)['\"]?\s*\)")
RE_JS_LITERAL = re.compile(r"['\"]([^'\"\s]+\.(?:png|jpe?g|svg|webp|gif))['\"]")


def iter_files(root, exts):
    for base, dirs, files in os.walk(root):
        dirs[:] = [d for d in dirs if d not in (".git", "__pycache__", "node_modules")]
        for name in files:
            if name.lower().endswith(exts):
                yield os.path.join(base, name)


def strip_query(ref):
    return ref.split("?")[0].split("#")[0]


def collect(page_path):
    text = open(page_path, encoding="utf-8", errors="replace").read()
    refs = []
    refs += RE_SRC.findall(text)
    refs += RE_CSS_URL.findall(text)
    refs += RE_JS_LITERAL.findall(text)
    return refs


def main():
    root = sys.argv[1] if len(sys.argv) > 1 else os.getcwd()
    missing, checked = [], 0

    for page in iter_files(root, PAGE_GLOB):
        for ref in collect(page):
            ref = strip_query(ref.strip())
            if not ref or ref.startswith(SKIP_PREFIX) or not RE_PLAIN_PATH.match(ref):
                continue
            target = os.path.normpath(os.path.join(os.path.dirname(page), ref))
            checked += 1
            if not os.path.exists(target):
                missing.append((os.path.relpath(page, root), ref))

    for data_file in iter_files(root, (".js",)):
        if os.path.basename(data_file) in ("echarts.min.js",):
            continue
        text = open(data_file, encoding="utf-8", errors="replace").read()
        for ref in RE_JS_LITERAL.findall(text):
            if ref.startswith(SKIP_PREFIX) or not RE_PLAIN_PATH.match(ref):
                continue
            target = os.path.normpath(os.path.join(root, ref))
            checked += 1
            if not os.path.exists(target):
                missing.append((os.path.relpath(data_file, root), ref))

    print("checked {0} local references".format(checked))
    if missing:
        print("MISSING {0}:".format(len(missing)))
        for page, ref in missing:
            print("  {0} -> {1}".format(page, ref))
        return 1
    print("OK: every local reference resolves")
    return 0


if __name__ == "__main__":
    sys.exit(main())
