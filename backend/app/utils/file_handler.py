# File handling utilities
import json
import os

# Get the absolute path to doctors.json relative to this file
FILE = os.path.join(os.path.dirname(__file__), "../../data/doctors.json")

def load_data():
    with open(FILE, "r") as f:
        return json.load(f)

def save_data(data):
    with open(FILE, "w") as f:
        json.dump(data, f, indent=4)