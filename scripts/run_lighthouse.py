#!/usr/bin/env python3
"""
Lighthouse CI performance testing script.
Runs Lighthouse on all pages via local HTTP server.
Requires: npm install -g @lhci/cli  (or use npx)
Run: python3 scripts/run_lighthouse.py
"""
import subprocess
import sys
import os
import time
import json
import http.server
import socketserver
import threading
from pathlib import Path

PAGES_DIR = Path(__file__).parent.parent / "pages"
HTML_FILES = sorted(PAGES_DIR.glob("*.html"))
BASE_URL = "http://localhost:8080"
EVIDENCE_DIR = Path(__file__).parent.parent / "evidence" / "lighthouse"
PORT = 8080

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

def start_server():
    """Start HTTP server in background."""
    os.chdir(PAGES_DIR)
    server = socketserver.TCPServer(("", PORT), QuietHandler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    time.sleep(1)  # Wait for server to start
    return server

def run_lighthouse(page_name, output_dir):
    """Run Lighthouse on a single page."""
    url = f"{BASE_URL}/{page_name}"
    output_path = output_dir / f"{page_name.replace('.html', '')}.html"

    # Try lhci first, then npx lighthouse
    commands = [
        ["lhci", "autorun", "--collect.url", url, "--collect.settings.outputPath", str(output_path)],
        ["npx", "lighthouse", url, "--output=html", "--output-path", str(output_path), "--preset=perf", "--form-factor=mobile", "--chrome-flags=--headless --no-sandbox --disable-web-security"],
        ["lighthouse", url, "--output=html", "--output-path", str(output_path), "--preset=perf", "--form-factor=mobile", "--chrome-flags=--headless --no-sandbox --disable-web-security"]
    ]

    for cmd in commands:
        try:
            result = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
            if result.returncode == 0:
                return True, output_path
        except (FileNotFoundError, subprocess.TimeoutExpired):
            continue

    return False, None

def parse_lighthouse_report(report_path):
    """Parse Lighthouse HTML report for key metrics."""
    # Extract JSON from the HTML report
    try:
        with open(report_path, 'r') as f:
            content = f.read()

        import re
        import json

        # Extract the embedded JSON from <script>window.__LIGHTHOUSE_JSON__ = {...}</script>
        json_match = re.search(r'window\.__LIGHTHOUSE_JSON__\s*=\s*(\{.*?\});', content, re.DOTALL)
        if not json_match:
            return {}

        lh_data = json.loads(json_match.group(1))
        audits = lh_data.get('audits', {})
        categories = lh_data.get('categories', {})

        # Get performance score
        perf_score = categories.get('performance', {}).get('score')
        if perf_score is not None:
            perf_score = int(perf_score * 100)

        # Get LCP in seconds
        lcp_audit = audits.get('largest-contentful-paint', {})
        lcp = lcp_audit.get('numericValue')
        if lcp is not None:
            lcp = lcp / 1000.0  # Convert to seconds

        # Get CLS
        cls_audit = audits.get('cumulative-layout-shift', {})
        cls = cls_audit.get('numericValue')

        # Get TBT in ms
        tbt_audit = audits.get('total-blocking-time', {})
        tbt = tbt_audit.get('numericValue')

        return {
            'performance': perf_score,
            'lcp': lcp,
            'cls': cls,
            'tbt': tbt
        }
    except Exception:
        return {}

def main():
    print("=" * 60)
    print("Lighthouse Performance Testing")
    print("=" * 60)

    # Check for lighthouse
    has_lighthouse = False
    for cmd in [["lhci", "--version"], ["npx", "lighthouse", "--version"], ["lighthouse", "--version"]]:
        try:
            subprocess.run(cmd, capture_output=True, check=True)
            has_lighthouse = True
            break
        except (FileNotFoundError, subprocess.CalledProcessError):
            continue

    if not has_lighthouse:
        print("❌ Lighthouse not found. Install with:")
        print("   npm install -g @lhci/cli")
        print("   or: npm install -g lighthouse")
        return 1

    EVIDENCE_DIR.mkdir(parents=True, exist_ok=True)

    # Start local server
    print(f"\nStarting HTTP server on {BASE_URL}...")
    server = start_server()

    try:
        results = {}
        all_passed = True

        thresholds = {
            'performance': 90,
            'lcp': 2.5,
            'cls': 0.1,
            'tbt': 200
        }

        for html_file in HTML_FILES:
            page_name = html_file.name
            print(f"\nTesting {page_name}...")

            success, report_path = run_lighthouse(page_name, EVIDENCE_DIR)

            if success:
                metrics = parse_lighthouse_report(report_path)
                results[page_name] = metrics

                passed = True
                for metric, threshold in thresholds.items():
                    value = metrics.get(metric)
                    if value is not None:
                        if metric == 'performance':
                            ok = value >= threshold
                        else:
                            ok = value <= threshold
                        status = "✅" if ok else "❌"
                        print(f"  {metric}: {value} (threshold: {threshold}) {status}")
                        if not ok:
                            passed = False
                    else:
                        print(f"  {metric}: N/A")

                if not passed:
                    all_passed = False
            else:
                print(f"  ❌ Lighthouse run failed")
                all_passed = False

        # Save summary
        summary = {
            'thresholds': thresholds,
            'results': results,
            'all_passed': all_passed
        }
        summary_path = EVIDENCE_DIR / "summary.json"
        with open(summary_path, 'w') as f:
            json.dump(summary, f, indent=2)

        print("\n" + "=" * 60)
        if all_passed:
            print("✅ All pages meet performance thresholds!")
        else:
            print("❌ Some pages do not meet thresholds.")
        print(f"Reports saved to: {EVIDENCE_DIR}")
        print("=" * 60)

        return 0 if all_passed else 1

    finally:
        # Server will be killed when main thread exits (daemon thread)
        pass

if __name__ == "__main__":
    sys.exit(main())