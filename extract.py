import json
with open('ML_PROJECT_FINAL (1).ipynb', 'r') as f:
    nb = json.load(f)
for c in nb['cells']:
    if 'id' in c:
        print(f"=== {c['id']} ===")
        print(''.join(c['source'])[:500])
        print('---')