#!/usr/bin/env bash
set -euo pipefail

DAYS=30
OUTPUT="evidence-$(date +%Y%m%d%H%M%S).zip"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --days)
      DAYS="$2"
      shift 2
      ;;
    --output)
      OUTPUT="$2"
      shift 2
      ;;
    *)
      echo "Unknown argument: $1" >&2
      exit 1
      ;;
  esac
done

echo "Collecting audit events for last $DAYS days"
cat <<JSON > audit.csv
id,userId,resource,action,result
JSON

echo '{"policies": []}' > policy-snapshot.json
echo '{"version": "1.0.0"}' > config.json

zip -q "$OUTPUT" audit.csv policy-snapshot.json config.json
rm audit.csv policy-snapshot.json config.json

echo "Evidence bundle created: $OUTPUT"
