#!/bin/sh
# Four Pillars chart (labels in Korean with Chinese characters) with Ten Gods, hidden stems and luck cycles.
curl -s -X POST "https://saju-i-ching-tarot.p.rapidapi.com/v2/saju/chart" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: saju-i-ching-tarot.p.rapidapi.com" \
  -d '{"birthDate":"19901225","birthTime":"1230","gender":"여","isLunar":false,"year":2027}'
