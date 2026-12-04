def recommend_crops(data):

    location = data.get("location", "").strip()
    soil = data.get("soil", "").lower()
    season = data.get("season", "").lower()
    water = data.get("water", "").lower()

    land_size = float(data.get("land_size", 0))

    if not location or not soil or not season or not water:
        raise ValueError("Please provide all farm details.")

    if land_size <= 0:
        raise ValueError("Land size must be greater than zero.")

    # Crop suggestions based on soil type
    soil_crops = {
        "red": ["Ragi", "Groundnut", "Pulses"],
        "black": ["Cotton", "Pigeon Pea", "Soybean"],
        "alluvial": ["Rice", "Wheat", "Maize"],
        "laterite": ["Rice", "Cashew", "Arecanut"]
    }

    # Crop suggestions based on water availability
    water_crops = {
        "low": ["Ragi", "Millets", "Pulses"],
        "medium": ["Groundnut", "Maize", "Pulses"],
        "high": ["Rice", "Sugarcane", "Vegetables"]
    }

    # Crop suggestions based on season
    season_crops = {
        "kharif": ["Rice", "Maize", "Groundnut"],
        "rabi": ["Wheat", "Pulses", "Mustard"],
        "summer": ["Groundnut", "Green Gram", "Vegetables"]
    }

    if soil not in soil_crops:
        raise ValueError("Invalid soil type.")

    if water not in water_crops:
        raise ValueError("Invalid water availability.")

    if season not in season_crops:
        raise ValueError("Invalid growing season.")

    # Find crops common to all three conditions
    suitable_crops = []

    for crop in soil_crops[soil]:

        if (
            crop in water_crops[water]
            and crop in season_crops[season]
        ):
            suitable_crops.append(crop)

    # If no common crop is found, show soil-based suggestions
    if not suitable_crops:
        suitable_crops = soil_crops[soil][:2]

    return {
        "location": location,
        "land_size_acres": land_size,
        "recommended_crops": suitable_crops,
        "note": (
            "These are preliminary demo suggestions based on "
            "soil type, season and water availability. "
            "Actual suitability depends on local climate, "
            "soil testing and agricultural guidance."
        )
    }