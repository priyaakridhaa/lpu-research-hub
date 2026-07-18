import os
import re

dir_path = r"C:\Users\User\.gemini\antigravity\scratch\lpu-research-hub\frontend\src\app"

patterns = [
    # Pattern 1: className="... hoverEffect={false} glow={true}>  (missing quote, and props inside string)
    (r'className="([^"]*?)\s+hoverEffect=\{false\}\s+glow=\{true\}>', 
     r'className="\1" hoverEffect={false} glow={true}>'),
     
    # Pattern 2: className="... hoverEffect={false}>  (missing quote, and prop inside string)
    (r'className="([^"]*?)\s+hoverEffect=\{false\}>', 
     r'className="\1" hoverEffect={false}>'),
     
    # Pattern 3: className="... hoverEffect={false}"  (prop inside string, closed quote)
    (r'className="([^"]*?)\s+hoverEffect=\{false\}([^"]*?)"', 
     r'className="\1\2" hoverEffect={false}'),
]

def fix_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    new_content = content
    for pattern, replacement in patterns:
        new_content = re.sub(pattern, replacement, new_content)

    if new_content != content:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Fixed syntax in: {os.path.basename(file_path)}")

# Walk through TSX pages
for root, _, files in os.walk(dir_path):
    for file in files:
        if file.endswith(".tsx"):
            fix_file(os.path.join(root, file))
