# ChurnCast Analytics - Customer Churn Prediction Dashboard

A deployment-ready, AI-powered customer churn prediction platform built with Next.js 14 and machine learning. Features real-time risk assessment, interactive visualizations, and a corporate-grade UI.

## 🚀 Features

- **Real-time ML Predictions**: Random Forest classifier with on-the-fly training
- **Interactive Dashboard**: Beautiful dark mode UI with Slate/Blue corporate aesthetic
- **Rich Visualizations**: Risk gauges, feature importance charts using Recharts
- **Instant Deployment**: Vercel-ready with Python serverless function support
- **Realistic Synthetic Data**: Generates banking customer data for model training
- **Feature Analysis**: Shows top risk factors influencing churn predictions

## 🎯 Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Charts**: Recharts
- **Backend**: Next.js API Routes + Python Serverless Functions
- **ML Model**: scikit-learn Random Forest Classifier

## 📊 Input Features

The model accepts 8 customer metrics:

1. **Credit Score** (300-850): Customer creditworthiness
2. **Age** (18-80): Customer age in years
3. **Tenure** (0-10): Years with the bank
4. **Account Balance** ($0-$250K): Current account balance
5. **Number of Products** (1-4): Banking products owned
6. **Has Credit Card** (Yes/No): Credit card ownership status
7. **Is Active Member** (Yes/No): Account activity status
8. **Estimated Salary** ($): Annual income estimate

## 🎨 UI Components

### Left Panel - Input Form
- Slider controls for continuous variables
- Switch toggles for boolean features
- Real-time value updates
- Beautiful dark mode design

### Right Panel - Results
- **Risk Score Card**: Large percentage display with color-coded risk levels
  - 🔴 High Risk (≥70%)
  - 🟡 Medium Risk (40-69%)
  - 🟢 Low Risk (<40%)
- **Risk Gauge**: Semi-circular pie chart showing churn vs retention
- **Feature Importance**: Bar chart highlighting top 5 risk factors

## 🚀 Getting Started

### Local Development

1. **Install dependencies**:
```bash
yarn install
```

2. **Run the development server**:
```bash
yarn dev
```

3. **Open the app**:
Navigate to [http://localhost:3000](http://localhost:3000)

### Python Environment (for Vercel deployment)

The Python ML backend requires:
```txt
scikit-learn==1.3.2
numpy==1.24.3
pandas==2.0.3
```

## 📦 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel automatically detects both Next.js and Python functions
4. Deploy with zero configuration needed

The `vercel.json` configuration handles routing for both Next.js and Python serverless functions.

## 🏗️ Project Structure

```
/app/
├── api/
│   └── predict.py              # Python ML serverless function
├── app/
│   ├── api/
│   │   └── predict/
│   │       ├── route.js        # Next.js API proxy
│   │       └── ml-logic.js     # JavaScript ML logic (dev)
│   ├── page.js                 # Main dashboard UI
│   ├── layout.js               # Root layout
│   └── globals.css             # Global styles
├── components/ui/              # shadcn/ui components
├── requirements.txt            # Python dependencies
├── vercel.json                 # Vercel configuration
└── package.json                # Node dependencies
```

## 🔬 ML Model Details

### Training Process
1. Generates 1000 synthetic banking customer records
2. Creates realistic feature distributions:
   - Credit scores: Normal distribution (μ=650, σ=96)
   - Ages: Normal distribution (μ=40, σ=10)
   - Balances: Exponential distribution (λ=76000)
   - Products, cards, activity: Binomial distributions
3. Trains Random Forest with 100 trees
4. Returns probability scores with feature importance

### Prediction Output
```json
{
  "prediction": 0 | 1,              // 0=Stay, 1=Churn
  "probability": 0.8234,             // Churn probability (0-1)
  "risk_level": "High" | "Medium" | "Low",
  "feature_importance": [
    {"feature": "Active Status", "importance": 0.28},
    {"feature": "Products", "importance": 0.20},
    ...
  ]
}
```

## 🎯 Use Cases

- **Banking**: Identify at-risk customers for retention campaigns
- **Gaming**: Predict player churn in gaming platforms (e.g., Krafton-style analytics)
- **SaaS**: Monitor subscription cancellation risks
- **Telecom**: Analyze customer loyalty trends

## 🛠️ Customization

### Modify Risk Thresholds
Edit the risk level logic in `/app/api/predict/ml-logic.js`:
```javascript
if (probability >= 0.7) {
  riskLevel = 'High'
} else if (probability >= 0.4) {
  riskLevel = 'Medium'
} else {
  riskLevel = 'Low'
}
```

### Adjust Model Parameters
In `api/predict.py`, modify the Random Forest settings:
```python
model = RandomForestClassifier(
    n_estimators=100,    # Number of trees
    max_depth=10,        # Tree depth
    random_state=42
)
```

## 📱 Responsive Design

The dashboard is fully responsive:
- Desktop: Two-column layout
- Tablet/Mobile: Stacked single-column layout
- All charts adapt to screen size

## 🔒 Security Notes

For production deployment:
- Add authentication (Auth0, NextAuth)
- Implement rate limiting on API endpoints
- Add input validation and sanitization
- Use environment variables for sensitive configs

## 📄 License

MIT License - feel free to use for commercial or personal projects.

## 🤝 Contributing

Contributions welcome! Feel free to open issues or submit PRs.

---

Built with ❤️ using Next.js, Python, and scikit-learn
