import json, os

FILE = os.path.join(os.path.dirname(__file__), "../../data/schedules.json")

def load_schedules():
    with open(FILE, "r") as f:
        return json.load(f)

def save_schedules(data):
    with open(FILE, "w") as f:
        json.dump(data, f, indent=4)