import os, re

def find_array_duplicates():
    for root, dirs, files in os.walk("src"):
        for file in files:
            if file.endswith((".tsx", ".ts")):
                path = os.path.join(root, file)
                with open(path, "r", encoding="utf-8", errors="ignore") as f:
                    content = f.read()
                
                # Check for const/let/var IDENTIFIER = [ ... ]
                matches = re.finditer(r"(?:const|let|var)\s+([A-Za-z0-9_]+)\s*(?::\s*[^=]+)?\s*=\s*\[", content)
                for m in matches:
                    var_name = m.group(1)
                    start_idx = m.end() - 1
                    depth = 0
                    end_idx = -1
                    for idx in range(start_idx, len(content)):
                        if content[idx] == "[":
                            depth += 1
                        elif content[idx] == "]":
                            depth -= 1
                            if depth == 0:
                                end_idx = idx
                                break
                    if end_idx != -1:
                        array_body = content[start_idx:end_idx+1]
                        for field in ["id", "key", "code", "value", "name"]:
                            vals = re.findall(rf"(?:[\'\"]?{field}[\'\"]?)\s*:\s*[\"\'\`](\S+?)[\"\'\`]", array_body)
                            seen = set()
                            dups = set()
                            for v in vals:
                                if v in seen:
                                    dups.add(v)
                                seen.add(v)
                            if dups:
                                print(f"DUPLICATE {field} in {var_name} ({path}): {dups}")

find_array_duplicates()
