#!/usr/bin/env python3
"""
W3C Nu HTML Checker validation script.
Validates all HTML pages locally using the W3C Validator API or local html5validator.
Run: python3 scripts/validate_html.py
"""
import subprocess
import sys
import os
from pathlib import Path

PAGES_DIR = Path(__file__).parent.parent / "pages"
HTML_FILES = sorted(PAGES_DIR.glob("*.html"))

def validate_with_vnu():
    """Validate using vnu.jar (W3C Nu HTML Checker) if available."""
    vnu_paths = [
        Path.home() / "vnu.jar",
        Path("/usr/local/bin/vnu.jar"),
        Path("/opt/vnu.jar"),
    ]
    vnu_jar = None
    for p in vnu_paths:
        if p.exists():
            vnu_jar = p
            break

    if not vnu_jar:
        print("vnu.jar not found. Install from: https://github.com/validator/validator/releases")
        print("Or use: npm install -g html-validate")
        return False

    print(f"Using vnu.jar: {vnu_jar}")
    all_passed = True

    for html_file in HTML_FILES:
        print(f"\nValidating {html_file.name}...")
        result = subprocess.run(
            ["java", "-jar", str(vnu_jar), "--exit-zero-always", "false", str(html_file)],
            capture_output=True,
            text=True
        )
        if result.returncode != 0:
            print(f"  ❌ FAILED: {html_file.name}")
            print(result.stdout)
            print(result.stderr)
            all_passed = False
        else:
            print(f"  ✅ PASSED: {html_file.name}")

    return all_passed

def validate_with_html5validator():
    """Validate using html5validator package (pip install html5validator)."""
    try:
        import html5validator
    except ImportError:
        print("html5validator not installed. Run: pip install html5validator")
        return False

    print("Using html5validator...")
    all_passed = True

    for html_file in HTML_FILES:
        print(f"\nValidating {html_file.name}...")
        try:
            html5validator.validate(files=[str(html_file)])
            print(f"  ✅ PASSED: {html_file.name}")
        except SystemExit as e:
            if e.code != 0:
                print(f"  ❌ FAILED: {html_file.name}")
                all_passed = False
        except Exception as e:
            print(f"  ❌ ERROR: {html_file.name} - {e}")
            all_passed = False

    return all_passed

def main():
    print("=" * 60)
    print("W3C HTML Validation")
    print("=" * 60)
    print(f"Validating {len(HTML_FILES)} HTML files in {PAGES_DIR}")

    # Try vnu.jar first, then html5validator
    if validate_with_vnu():
        print("\n✅ All HTML files passed W3C Nu HTML Checker validation!")
        return 0
    elif validate_with_html5validator():
        print("\n✅ All HTML files passed html5validator validation!")
        return 0
    else:
        print("\n❌ Validation failed or no validator available.")
        print("\nTo install a validator:")
        print("  1. vnu.jar: Download from https://github.com/validator/validator/releases")
        print("     Place at ~/vnu.jar or /usr/local/bin/vnu.jar")
        print("  2. html5validator: pip install html5validator")
        print("  3. Online: https://validator.w3.org/nu/")
        return 1

if __name__ == "__main__":
    sys.exit(main())