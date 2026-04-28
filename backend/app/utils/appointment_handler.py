import json, os

FILE = os.path.join(os.path.dirname(__file__), "../../data/appointments.json")

def load_appointments():
    with open(FILE, "r") as f:
        return json.load(f)

def save_appointments(data):
    with open(FILE, "w") as f:
        json.dump(data, f, indent=4)