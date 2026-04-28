import json, os

FILE = os.path.join(os.path.dirname(__file__), "../../data/users.json")

def load_users():
    with open(FILE, "r") as f:
        return json.load(f)

def save_users(data):
    with open(FILE, "w") as f:
        json.dump(data, f, indent=4)