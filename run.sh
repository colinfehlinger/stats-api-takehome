#!/bin/bash
set -e

PORT="${PORT:-3000}"

docker build -t stats-api .
docker rm -f stats-api 2>/dev/null || true
docker run --rm --name stats-api -p "$PORT:$PORT" -e "PORT=$PORT" stats-api
