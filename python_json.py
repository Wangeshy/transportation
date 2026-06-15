import json
import random

ROWS, COLS = 20, 20

map_grid = [
    [random.choice([0, 0, 0, 1, 2]) for _ in range(COLS)]
    for _ in range(ROWS)
]

with open("map.json", "w") as f:
    json.dump(map_grid, f)