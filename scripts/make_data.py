"""Build the synthetic MRI datasets used by the bootcamp lessons.

Run from the project root:  python scripts/make_data.py
Outputs: data/mri_exams.csv, data/mri_qa.csv, data/mri_job_postings.csv
The data is synthetic. It mimics a hospital MRI department so the lessons
can use realistic columns without any patient information.
"""

import csv
import os
import random
from datetime import date, timedelta

random.seed(7)

OUT = os.path.join(os.path.dirname(__file__), "..", "data")
os.makedirs(OUT, exist_ok=True)

DEPARTMENTS = ["Main Campus", "North Clinic", "Childrens", "Cancer Center"]
REGIONS = ["Brain", "Spine", "Knee", "Shoulder", "Abdomen", "Pelvis", "Breast", "Cardiac"]
CONTRAST_TYPES = {True: "with contrast", False: "without contrast"}
SCANNERS = ["MR-01", "MR-02", "MR-03", "MR-04", "MR-05", "MR-06"]
TECH_LEVEL = ["Tech I", "Tech II", "Tech III", "Lead"]
STATUS = ["Completed"] * 88 + ["Cancelled"] * 7 + ["No-show"] * 5


def messy(value, chance=0.02):
    """Add small real-world mess: casing and empty cells."""
    if random.random() < chance:
        return ""
    if random.random() < chance:
        return str(value).lower()
    return value


def make_exams(rows=520):
    start = date(2025, 1, 1)
    out = []
    for i in range(1, rows + 1):
        region = random.choice(REGIONS)
        contrast = random.random() < 0.28
        sequences = random.randint(4, 7) if region in ("Knee", "Shoulder") else random.randint(6, 16)
        minutes = round(sequences * random.uniform(3.2, 6.8) + random.uniform(4, 12), 1)
        if contrast:
            minutes += random.uniform(8, 18)
        department = messy(random.choice(DEPARTMENTS))
        day = start + timedelta(days=random.randint(0, 690))
        score = "" if random.random() < 0.08 else random.randint(1, 5)
        out.append({
            "exam_id": f"E{i:05d}",
            "exam_date": messy(day.isoformat(), 0.01),
            "department": department,
            "scanner_id": random.choice(SCANNERS),
            "body_region": region,
            "exam_type": f"MRI {region} {CONTRAST_TYPES[contrast]}",
            "patient_age": random.randint(1, 92),
            "patient_sex": random.choice(["F", "M", "Other"]),
            "sequence_count": sequences,
            "scan_minutes": minutes,
            "contrast_used": str(contrast),
            "tech_level": random.choice(TECH_LEVEL),
            "status": random.choice(STATUS),
            "patient_score": score,
        })
    with open(os.path.join(OUT, "mri_exams.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(out[0].keys()))
        w.writeheader()
        w.writerows(out)
    return len(out)


def make_qa():
    out = []
    for scanner in SCANNERS:
        drift = random.uniform(-0.6, 0.2)
        for month in range(1, 25):
            year = 2025 + (month - 1) // 12
            m = (month - 1) % 12 + 1
            snr = round(random.gauss(118, 12) + drift * month, 1)
            out.append({
                "scanner_id": scanner,
                "qa_month": f"{year}-{m:02d}",
                "snr": snr,
                "uniformity_pct": round(random.gauss(93.5, 2.1), 1),
                "ghosting_pct": round(abs(random.gauss(1.8, 0.9)), 2),
                "downtime_hours": round(abs(random.gauss(2.4, 2.6)), 1),
                "tickets_opened": random.randint(0, 5),
            })
    # a few impossible values, for the cleaning lessons
    out[3]["uniformity_pct"] = 0
    out[17]["snr"] = -1
    with open(os.path.join(OUT, "mri_qa.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(out[0].keys()))
        w.writeheader()
        w.writerows(out)
    return len(out)


SKILLS = [
    "MRI Safety", "Siemens", "GE", "Philips", "PACS", "Epic", "IV Contrast",
    "Anesthesia Support", "Cardiac MRI", "Breast MRI", "MR Spectroscopy",
    "Quality Assurance", "ACR Accreditation", "3T", "1.5T", "Patient Care",
    "Scheduling", "Cerner", "Image Post Processing", "Pediatric MRI",
]
TITLES = ["MRI Technologist", "MRI Tech", "Senior MRI Technologist",
          "MRI Technologist - Evenings", "Lead MRI Technologist",
          "MRI Technologist PRN"]
STATES = ["TX", "CA", "FL", "NY", "OH", "IL", "GA", "AZ", "WA", "NC", "MI", "PA"]


def make_jobs(rows=420):
    out = []
    start = date(2025, 1, 1)
    for i in range(1, rows + 1):
        skills = random.sample(SKILLS, random.randint(3, 7))
        if random.random() < 0.06:
            skills.append("Python")
        salary = round(random.choice([0, 0, 0, 1]) * 0)
        salary = "" if random.random() < 0.3 else random.randint(58, 145) * 1000
        day = start + timedelta(days=random.randint(0, 670))
        out.append({
            "job_id": f"J{i:05d}",
            "job_title": random.choice(TITLES),
            "job_location": f"{random.choice(['Houston', 'Dallas', 'Austin', 'Phoenix', 'Tampa', 'Chicago', 'Boston', 'Raleigh'])}, {random.choice(STATES)}",
            "job_state": random.choice(STATES),
            "salary_year_avg": salary,
            "job_posted_date": day.isoformat(),
            "job_skills": "|".join(skills),
            "schedule_type": random.choice(["Full-time", "Full-time", "Part-time", "PRN"]),
            "work_from_home": "True" if random.random() < 0.04 else "False",
        })
    with open(os.path.join(OUT, "mri_job_postings.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(out[0].keys()))
        w.writeheader()
        w.writerows(out)
    return len(out)


if __name__ == "__main__":
    print("mri_exams.csv rows:", make_exams())
    print("mri_qa.csv rows:", make_qa())
    print("mri_job_postings.csv rows:", make_jobs())
