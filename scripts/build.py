#!/usr/bin/env python3
"""ตรวจข้อมูลใน data/ แล้วสร้าง data/members.csv ใหม่จาก data/members.json

ใช้:  python3 scripts/build.py
ไม่ต้องติดตั้งอะไรเพิ่ม (ใช้แค่ Python standard library)
"""
import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
errors = []


def load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


house = load("house.json")
members = load("members.json")["members"]
unis = {u["id"]: u for u in load("universities.json")["universities"]}
tracks = {t["id"]: t for t in load("tracks.json")["tracks"]}
logo = load("logo.json")

# --- ตรวจความถูกต้อง ---
expected = house["house"]["member_count"]
if len(members) != expected:
    errors.append(f"members.json มี {len(members)} คน แต่ house.json บอกว่า {expected}")

ids = [m["id"] for m in members]
if len(set(ids)) != len(ids):
    errors.append("id สมาชิกซ้ำกัน")

for m in members:
    who = m["id"]
    if m["university"] not in unis:
        errors.append(f"{who}: ไม่รู้จักมหาลัย {m['university']}")
    elif who not in unis[m["university"]]["members"]:
        errors.append(f"{who}: ไม่อยู่ในรายชื่อของ {m['university']} ใน universities.json")
    if m["track"] not in tracks:
        errors.append(f"{who}: ไม่รู้จักสาขา {m['track']}")
    elif who not in tracks[m["track"]]["members"]:
        errors.append(f"{who}: ไม่อยู่ในรายชื่อสาขา {m['track']} ใน tracks.json")
    if m["code"] and not m["code"].startswith(tracks.get(m["track"], {}).get("code_prefix", "")):
        errors.append(f"{who}: รหัส {m['code']} ไม่ตรงกับสาขา {m['track']}")
    for key, path in m["assets"].items():
        if not (ROOT / path).exists():
            errors.append(f"{who}: ไม่พบไฟล์ {key} → {path}")

for el in logo["elements"]:
    if el["asset"].startswith("assets/") and not (ROOT / el["asset"]).exists():
        errors.append(f"logo: ไม่พบไฟล์ {el['asset']}")
if sorted(logo["logo_seat_order"]) != sorted(ids):
    errors.append("logo_seat_order ใน logo.json ไม่ตรงกับรายชื่อสมาชิก")

# --- สร้าง CSV ---
cols = ["logo_seat", "id", "code", "nickname_th", "nickname_en", "track", "track_th", "age", "age_display",
        "university", "university_th", "university_en", "faculty_th", "faculty_en", "element", "element_th",
        "element_reason", "expectation", "house_vibe", "beyond_ai", "likes", "dislikes", "brag",
        "message_to_house", "instagram", "caption_th", "caption_en", "head_sticker", "resumo_card", "notes"]
with open(DATA / "members.csv", "w", encoding="utf-8-sig", newline="") as f:
    w = csv.DictWriter(f, fieldnames=cols)
    w.writeheader()
    for m in members:
        u = unis.get(m["university"], {})
        w.writerow({
            **{k: m.get(k) for k in cols if k in m},
            **m["resumo"],
            "university_th": u.get("name_th"),
            "university_en": u.get("name_en"),
            "caption_th": m["video"]["caption_th"],
            "caption_en": m["video"]["caption_en"],
            "head_sticker": m["assets"]["head_sticker"],
            "resumo_card": m["assets"]["resumo_card"],
            "notes": " | ".join(m["notes"]),
        })

if errors:
    print("พบปัญหา:")
    for e in errors:
        print("  -", e)
    sys.exit(1)
print(f"OK — ข้อมูลครบ {len(members)} คน, สร้าง data/members.csv แล้ว")
