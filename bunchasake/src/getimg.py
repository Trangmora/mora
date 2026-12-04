#!/usr/bin/env python3
# Tải ảnh Unsplash cho một bài blog: python3 src/getimg.py <key> <unsplash_photo_id>
# Lưu site/img/blog/<key>.jpg (1600x900) và <key>-s.jpg (480x300), ghi công vào content/blog-images.json,
# và gọi download_location theo quy định của Unsplash.
import json, sys, urllib.request, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
key, pid = sys.argv[1], sys.argv[2]
IMG = os.path.join(ROOT, 'site/img/blog/')
def get(u, raw=False):
    r = urllib.request.urlopen(urllib.request.Request(u, headers={'Accept-Version': 'v1'}), timeout=60).read()
    return r if raw else json.loads(r)
p = get(f'https://api.unsplash.com/photos/{pid}')
get(p['links']['download_location'])
base = p['urls']['raw']; sep = '&' if '?' in base else '?'
open(IMG + key + '.jpg', 'wb').write(get(base + sep + 'w=1600&h=900&fit=crop&crop=entropy&q=80&fm=jpg', True))
open(IMG + key + '-s.jpg', 'wb').write(get(base + sep + 'w=480&h=300&fit=crop&crop=entropy&q=75&fm=jpg', True))
e = {"user": p['user']['name'], "link": p['user']['links']['html'], "photo": p['links']['html'] + "?utm_source=bunchasake&utm_medium=referral", "id": pid, "alt": (p.get('alt_description') or '').capitalize()}
f = os.path.join(ROOT, 'content/blog-images.json'); d = json.load(open(f)); d[key] = e
json.dump(d, open(f, 'w'), ensure_ascii=False, indent=1)
print(key, e['user'], os.path.getsize(IMG + key + '.jpg'), os.path.getsize(IMG + key + '-s.jpg'))
