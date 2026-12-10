#!/usr/bin/env python3
"""
W3C CSS Validator script.
Validates all CSS files using the W3C CSS Validation Service API.
Run: python3 scripts/validate_css.py
"""
import subprocess
import sys
import os
from pathlib import Path
import urllib.request
import urllib.parse
import json

CSS_DIR = Path(__file__).parent.parent / "css"
CSS_FILES = sorted(CSS_DIR.glob("*.css"))

W3C_CSS_API = "https://jigsaw.w3.org/css-validator/validator"

def validate_css_file(css_file):
    """Validate a single CSS file via W3C API."""
    with open(css_file, 'r') as f:
        css_content = f.read()

    params = {
        'text': css_content,
        'output': 'json',
        'profile': 'css3',
        'medium': 'all',
        'warning': '1',
        'lang': 'en'
    }

    url = f"{W3C_CSS_API}?{urllib.parse.urlencode(params)}"

    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Prague-Outdoors-Validator/1.0'})
        with urllib.request.urlopen(req, timeout=30) as response:
            result = json.loads(response.read().decode('utf-8'))

        errors = result.get('cssvalidation', {}).get('errors', [])
        warnings = result.get('cssvalidation', {}).get('warnings', [])

        return {
            'file': css_file.name,
            'valid': len(errors) == 0,
            'errors': errors,
            'warnings': warnings,
            'error_count': len(errors),
            'warning_count': len(warnings)
        }
    except Exception as e:
        return {
            'file': css_file.name,
            'valid': False,
            'error': str(e),
            'errors': [],
            'warnings': [],
            'error_count': 0,
            'warning_count': 0
        }

def main():
    print("=" * 60)
    print("W3C CSS Validation")
    print("=" * 60)
    print(f"Validating {len(CSS_FILES)} CSS files in {CSS_DIR}")
    print()

    all_passed = True
    results = []

    for css_file in CSS_FILES:
        print(f"Validating {css_file.name}...")
        result = validate_css_file(css_file)
        results.append(result)

        if result.get('error'):
            print(f"  ❌ NETWORK ERROR: {result['error']}")
            all_passed = False
        elif result['valid']:
            print(f"  ✅ PASSED ({result['warning_count']} warnings)")
        else:
            print(f"  ❌ FAILED: {result['error_count']} errors, {result['warning_count']} warnings")
            for err in result['errors']:
                print(f"    Line {err.get('line', '?')}: {err.get('message', 'Unknown error')}")
            all_passed = False

    print()
    print("=" * 60)
    if all_passed:
        print("✅ All CSS files passed W3C CSS Validator!")
    else:
        print("❌ Some CSS files have validation errors.")
    print("=" * 60)

    # Save detailed report
    report_path = Path(__file__).parent.parent / "evidence" / "css-validation-report.json"
    report_path.parent.mkdir(exist_ok=True)
    with open(report_path, 'w') as f:
        json.dump(results, f, indent=2)
    print(f"\nDetailed report saved to: {report_path}")

    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())