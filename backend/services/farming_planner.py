def estimate_costs(data):

    crop = data.get("crop", "").strip().lower()
    land_size = float(data.get("land_size", 0))

    if not crop:
        raise ValueError("Please select a crop.")

    if land_size <= 0:
        raise ValueError("Land size must be greater than zero.")

    # Demo estimated costs per acre in Indian Rupees
    crop_costs = {
        "rice": {
            "seeds": 2500,
            "fertilizers": 5000,
            "labour": 8000,
            "irrigation": 3000,
            "other": 2000
        },
        "ragi": {
            "seeds": 800,
            "fertilizers": 2500,
            "labour": 5000,
            "irrigation": 1500,
            "other": 1200
        },
        "groundnut": {
            "seeds": 4000,
            "fertilizers": 3500,
            "labour": 6000,
            "irrigation": 2000,
            "other": 1500
        },
        "maize": {
            "seeds": 1800,
            "fertilizers": 4000,
            "labour": 5000,
            "irrigation": 2000,
            "other": 1500
        },
        "pulses": {
            "seeds": 1500,
            "fertilizers": 2000,
            "labour": 4500,
            "irrigation": 1500,
            "other": 1000
        }
    }

    if crop not in crop_costs:
        raise ValueError("Cost estimate is not available for this crop yet.")

    costs_per_acre = crop_costs[crop]

    estimated_costs = {
        item: round(amount * land_size, 2)
        for item, amount in costs_per_acre.items()
    }

    total_cost = sum(estimated_costs.values())

    return {
        "crop": crop.title(),
        "land_size_acres": land_size,
        "estimated_costs": estimated_costs,
        "total_estimated_cost": total_cost,
        "currency": "INR",
        "note": (
            "These are demo estimates, not actual market rates. "
            "Actual farming costs depend on location, season, "
            "crop variety and local prices."
        )
    }