import math
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

MAT_DENSITY = {"sand": 1450.0, "stone": 1550.0}
MIX_NORMS = {
    "concrete": {
        "M150": [280, 0.50, 0.85, 185],
        "M200": [330, 0.47, 0.86, 185],
        "M250": [375, 0.45, 0.87, 190],
        "M300": [420, 0.43, 0.88, 195],
        "M350": [465, 0.41, 0.88, 200],
    },
    "mortar": {
        "M50": [230, 0.95, 0.0, 210],
        "M75": [285, 0.92, 0.0, 215],
        "M100": [340, 0.89, 0.0, 220],
    },
}

def adjust_cement_norm(base_cement, cement_grade, slump_cm, sand_type):
    factor = 1.0
    if cement_grade == "PCB40":
        factor *= 0.92
    if slump_cm >= 14:
        factor *= 1.08
    elif slump_cm >= 10:
        factor *= 1.04
    elif slump_cm <= 4:
        factor *= 0.97

    if sand_type == "cát mịn":
        factor *= 1.05
    elif sand_type == "cát vàng":
        factor *= 0.98
    return base_cement * factor

def calc_concrete_volume(shape, dims):
    if shape == "box":
        l, b, h = dims["L"], dims["B"], dims["H"]
        return l * b * h, l * b
    if shape == "cylinder":
        d, h = dims["D"], dims["H"]
        area = math.pi * ((d / 2.0) ** 2)
        return area * h, area
    if shape == "frustum":
        l1, b1, l2, b2, h = dims["L1"], dims["B1"], dims["L2"], dims["B2"], dims["H"]
        s1, s2 = l1 * b1, l2 * b2
        vol = (h / 3.0) * (s1 + s2 + math.sqrt(max(s1 * s2, 0.0)))
        return vol, s1
    if shape == "trapezoid":
        b1, b2, h, l = dims["B1"], dims["B2"], dims["H"], dims["L"]
        area = ((b1 + b2) / 2.0) * h
        return area * l, area
    if shape == "prism":
        b, h, l = dims["B"], dims["H"], dims["L"]
        area = 0.5 * b * h
        return area * l, area
    raise ValueError("Dạng hình học không hợp lệ.")

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/calculate", methods=["POST"])
def calculate():
    payload = request.get_json(force=True) or {}
    work_type = payload.get("work_type", "concrete")
    n = max(float(payload.get("n", 1)), 0.0)
    k = max(float(payload.get("k", 3.0)), 0.0)
    loss_mult = 1.0 + (k / 100.0)

    cement_grade = payload.get("cement_grade", "PCB30")
    sand_type = payload.get("sand_type", "cát vừa")
    slump = float(payload.get("slump", 6))

    base_vol = 0.0
    base_area = 0.0
    bricks_count = 0

    if work_type == "concrete":
        shape = payload.get("shape", "box")
        dims = payload.get("dims", {})
        v1, s1 = calc_concrete_volume(shape, dims)
        base_area = s1 * n
        base_vol = v1 * n
        grade = payload.get("grade", "M200")
        norm = list(MIX_NORMS["concrete"].get(grade, MIX_NORMS["concrete"]["M200"]))
        norm[0] = adjust_cement_norm(norm[0], cement_grade, slump, sand_type)
    elif work_type == "masonry":
        shape = payload.get("shape", "rect_wall")
        dims = payload.get("dims", {})
        if shape == "gable_wall":
            total_area = 0.5 * dims.get("L", 0) * dims.get("H", 0)
            s_minus = 0.0
        else:
            total_area = dims.get("L", 0) * dims.get("H", 0)
            s_minus = dims.get("S_minus", 0)
        s_real = max(total_area - s_minus, 0.0)
        base_area = s_real * n

        thickness = int(payload.get("thickness", 110))
        brick_type = payload.get("brick_type", "4_lo")
        brick_norm = 55 if thickness == 110 else 110
        if brick_type == "dac":
            brick_norm = int(brick_norm * 1.15)
        mortar_norm = 0.022 if thickness == 110 else 0.045

        bricks_count = math.ceil(base_area * brick_norm * loss_mult)
        base_vol = base_area * mortar_norm
        grade = payload.get("grade", "M75")
        norm = list(MIX_NORMS["mortar"].get(grade, MIX_NORMS["mortar"]["M75"]))
        norm[0] = adjust_cement_norm(norm[0], cement_grade, slump, sand_type)
    elif work_type == "plaster":
        shape = payload.get("shape", "flat_wall")
        dims = payload.get("dims", {})
        if shape == "round_col":
            s_real = math.pi * dims.get("D", 0) * dims.get("H", 0)
        else:
            total_area = dims.get("L", 0) * dims.get("H", 0)
            s_minus = dims.get("S_minus", 0)
            s_real = max(total_area - s_minus, 0.0)
        base_area = s_real * n
        t = float(payload.get("thickness_m", 0.015))
        base_vol = base_area * t
        grade = payload.get("grade", "M75")
        norm = list(MIX_NORMS["mortar"].get(grade, MIX_NORMS["mortar"]["M75"]))
        norm[0] = adjust_cement_norm(norm[0], cement_grade, slump, sand_type)
    else:
        return jsonify({"error": "Loại công tác không hợp lệ."}), 400

    custom = payload.get("custom_norm")
    if isinstance(custom, dict):
        if custom.get("cement_kg") is not None:
            norm[0] = float(custom["cement_kg"])
        if custom.get("sand_m3") is not None:
            norm[1] = float(custom["sand_m3"])
        if custom.get("stone_m3") is not None:
            norm[2] = float(custom["stone_m3"])
        if custom.get("water_l") is not None:
            norm[3] = float(custom["water_l"])

    actual_vol = base_vol * loss_mult
    cement_kg = actual_vol * norm[0]
    cement_bags_exact = cement_kg / 50.0
    cement_bags_ceil = math.ceil(cement_bags_exact)
    sand_m3 = actual_vol * norm[1]
    stone_m3 = actual_vol * norm[2]
    water_l = actual_vol * norm[3]

    w_cement = cement_kg
    w_sand = sand_m3 * MAT_DENSITY["sand"]
    w_stone = stone_m3 * MAT_DENSITY["stone"]
    w_water = water_l
    total_w = max(w_cement + w_sand + w_stone + w_water, 1e-6)

    return jsonify({
        "base_area_m2": round(base_area, 3),
        "base_vol_m3": round(base_vol, 3),
        "actual_vol_m3": round(actual_vol, 3),
        "cement_kg": round(cement_kg, 2),
        "cement_bags_exact": round(cement_bags_exact, 2),
        "cement_bags_ceil": cement_bags_ceil,
        "sand_m3": round(sand_m3, 3),
        "stone_m3": round(stone_m3, 3),
        "water_l": round(water_l, 1),
        "bricks_count": bricks_count,
        "ratios": {
            "cement_pct": round(w_cement / total_w * 100, 1),
            "sand_pct": round(w_sand / total_w * 100, 1),
            "stone_pct": round(w_stone / total_w * 100, 1),
            "water_pct": round(w_water / total_w * 100, 1),
        },
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)