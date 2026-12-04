from flask import Flask, send_from_directory, jsonify, request
from pathlib import Path
import requests

from ai_agent.farming_assistant import recommend_crops
from services.weather import get_weather
from services.market import get_market_prices


BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "frontend"

app = Flask(
    __name__,
    static_folder=str(FRONTEND_DIR),
    static_url_path="/static"
)


# HOME PAGE
@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


# OTHER PAGES
@app.route("/pages/<path:page>")
def pages(page):
    return send_from_directory(FRONTEND_DIR / "pages", page)


# BACKEND HEALTH CHECK
@app.route("/api/health")
def health():
    return jsonify({
        "status": "success",
        "message": "AgriSmart AI backend is running!"
    })


# CROP RECOMMENDATION
@app.route("/api/recommend-crops", methods=["POST"])
def crop_recommendation():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "Please provide farm details."}), 400

        result = recommend_crops(data)
        return jsonify(result)

    except (ValueError, TypeError):
        return jsonify({"error": "Please enter valid farm details."}), 400

    except Exception:
        return jsonify({"error": "Something went wrong. Please try again."}), 500


# WEATHER INFORMATION
@app.route("/api/weather", methods=["POST"])
def weather():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "Please provide a location."}), 400

        location = data.get("location", "").strip()

        if not location:
            return jsonify({"error": "Please enter a location."}), 400

        result = get_weather(location)
        return jsonify(result)

    except ValueError as error:
        return jsonify({"error": str(error)}), 400

    except requests.RequestException:
        return jsonify({
            "error": "Unable to connect to the weather service."
        }), 503

    except Exception:
        return jsonify({"error": "Something went wrong. Please try again."}), 500


# MARKET PRICES
@app.route("/api/market-prices", methods=["POST"])
def market_prices():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "Please provide crop and location."}), 400

        crop = data.get("crop", "").strip()
        location = data.get("location", "").strip()

        if not crop or not location:
            return jsonify({
                "error": "Please enter both crop and location."
            }), 400

        result = get_market_prices(crop, location)

        return jsonify(result)

    except ValueError as error:
        return jsonify({"error": str(error)}), 400

    except FileNotFoundError:
        return jsonify({
            "error": "Market price dataset was not found."
        }), 500

    except Exception:
        return jsonify({
            "error": "Unable to retrieve market prices."
        }), 500


# RUN APPLICATION
if __name__ == "__main__":
    app.run(debug=True)