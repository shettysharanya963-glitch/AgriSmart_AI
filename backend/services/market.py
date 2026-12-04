import pandas as pd
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent.parent
DATASET_PATH = BASE_DIR / "dataset" / "market_prices.csv"


def get_market_prices(crop, location):

    if not crop or not location:
        raise ValueError("Please enter crop and location.")

    if not DATASET_PATH.exists():
        raise FileNotFoundError("Market price dataset not found.")

    df = pd.read_csv(DATASET_PATH)

    required_columns = ["crop", "market", "location", "price_per_quintal"]

    for column in required_columns:
        if column not in df.columns:
            raise ValueError(
                f"Dataset is missing the required column: {column}"
            )

    crop = crop.strip().lower()
    location = location.strip().lower()

    # Filter selected crop
    crop_data = df[
        df["crop"].astype(str).str.lower() == crop
    ]

    # Filter location
    location_data = crop_data[
        crop_data["location"].astype(str).str.lower().str.contains(
            location, na=False
        )
    ]

    if location_data.empty:
        return {
            "status": "success",
            "message": "No matching sample market prices found.",
            "prices": [],
            "source": "Demonstration dataset"
        }

    prices = []

    for _, row in location_data.iterrows():

        prices.append({
            "crop": str(row["crop"]),
            "market": str(row["market"]),
            "location": str(row["location"]),
            "price_per_quintal": float(row["price_per_quintal"])
        })

    # Sort markets by price
    prices.sort(
        key=lambda item: item["price_per_quintal"],
        reverse=True
    )

    return {
        "status": "success",
        "crop": crop,
        "location": location,
        "prices": prices,
        "best_market": prices[0]["market"],
        "highest_price": prices[0]["price_per_quintal"],
        "source": "Demonstration dataset - not live market prices"
    }