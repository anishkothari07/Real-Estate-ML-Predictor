# Bengaluru House Price Prediction Dashboard

This is an AI/ML project built for a home price prediction system using Bangalore housing data. The project includes data cleaning, feature engineering, model training, and a Flask-based dashboard for estimating home prices in real time.

## Project Overview

- **Goal:** Predict Bangalore house prices based on location, square footage, bedrooms, and bathrooms.
- **Frontend:** HTML/CSS/JavaScript dashboard with instant estimate, price-per-sqft, affordability indicator, and recent prediction history.
- **Backend:** Flask API that loads the trained model and returns price estimates.
- **Data:** Uses a cleaned Bangalore housing dataset and model artifacts stored in `server/artifacts/`.

## Folder Structure

- `client/`
  - `app.html` — dashboard UI file
  - `app.css` — dashboard styling
  - `app.js` — frontend logic and AJAX requests
- `server/`
  - `server.py` — Flask backend server
  - `util.py` — model loading and prediction utility
  - `artifacts/` — model and metadata files used by the backend
- `model/`
  - `bhp.ipynb` — Jupyter notebook with the data science workflow
  - `bengaluru_house_prices.csv` — raw dataset used for training
  - `columns.json` — model feature metadata
- `README.md` — this project documentation

## Data Science Workflow

The notebook `model/bhp.ipynb` documents the key steps:

1. **Data Cleaning**
   - Loaded the raw dataset.
   - Dropped unused columns like `area_type`, `society`, `balcony`, and `availability`.
   - Removed missing values and cleaned inconsistent rows.
   - Converted `total_sqft` values from ranges to numeric values.

2. **Feature Processing**
   - Extracted `bhk` from the `size` column.
   - Created a new feature `price_per_sqft`.
   - Normalized location names and grouped low-frequency locations into `other`.

3. **Outlier Removal**
   - Filtered unrealistic records with low `total_sqft / bhk` ratios.
   - Removed `price_per_sqft` outliers per location.
   - Cleaned records with unreasonable bathroom counts.

4. **Model Training & Evaluation**
   - Prepared the final dataset for regression.
   - Used dummy variables for categorical location features.
   - Trained regression models and validated performance.
   - Selected the best model for deployment.

## How to Run Locally

1. Open a terminal in the project root.
2. Activate the existing virtual environment (Windows PowerShell):

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
```

3. Install dependencies if not already installed:

```powershell
pip install -r server/requirements.txt
```

4. Start the Flask server:

```powershell
python server/server.py
```

5. Open `client/app.html` in a browser, or serve it with a static server if needed.

## Dashboard Features

- Instant price estimation using the trained model
- Price per square foot
- Monthly EMI estimate
- Affordability indicator
- Recent prediction history
- Full-screen dashboard layout

## Notes

- The backend expects the Flask API to run at `http://127.0.0.1:5000`.
- If the browser blocks local file requests for `app.html`, use a simple static server or open via the Flask route if configured.

## Optional LinkedIn Summary

This project is ideal to share on LinkedIn as an AI/ML case study:

- Built a house price prediction dashboard for Bangalore real estate.
- Completed data cleaning, feature engineering, model training, and deployment.
- Created a front-end dashboard for real-time user interaction.

---

Feel free to update the model training section with the exact approach you used and the evaluation metrics from the notebook.