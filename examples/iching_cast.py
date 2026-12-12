"""Cast an I Ching hexagram and print the text the changing-line rule points to.

RAPIDAPI_KEY=... python iching_cast.py
"""
import os
import requests

HOST = "saju-i-ching-tarot.p.rapidapi.com"
headers = {"X-RapidAPI-Key": os.environ["RAPIDAPI_KEY"], "X-RapidAPI-Host": HOST}

r = requests.post(f"https://{HOST}/v2/iching/divination", json={"lang": "en"}, headers=headers, timeout=30)
r.raise_for_status()
data = r.json()
print(data["primary"]["fullName"])
print(data["rule"]["description"])
