from http.server import BaseHTTPRequestHandler
import json
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            # Read request body
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            input_data = json.loads(post_data.decode('utf-8'))
            
            # Generate synthetic banking customer data (1000 samples)
            np.random.seed(42)
            n_samples = 1000
            
            # Create realistic banking features
            credit_scores = np.random.normal(650, 96, n_samples)
            ages = np.random.normal(40, 10, n_samples)
            tenures = np.random.randint(0, 11, n_samples)
            balances = np.random.exponential(76000, n_samples)
            num_products = np.random.randint(1, 5, n_samples)
            has_cr_card = np.random.binomial(1, 0.7, n_samples)
            is_active = np.random.binomial(1, 0.5, n_samples)
            salaries = np.random.normal(100000, 50000, n_samples)
            
            # Create features matrix
            X = np.column_stack([
                credit_scores,
                ages,
                tenures,
                balances,
                num_products,
                has_cr_card,
                is_active,
                salaries
            ])
            
            # Generate target with realistic churn logic
            # Higher churn for: low credit score, inactive, few products, low balance
            churn_prob = (
                (credit_scores < 600).astype(float) * 0.3 +
                (1 - is_active) * 0.4 +
                (num_products == 1).astype(float) * 0.2 +
                (balances < 50000).astype(float) * 0.1 +
                np.random.uniform(0, 0.2, n_samples)
            )
            y = (churn_prob > 0.5).astype(int)
            
            # Train Random Forest model
            scaler = StandardScaler()
            X_scaled = scaler.fit_transform(X)
            
            model = RandomForestClassifier(
                n_estimators=100,
                max_depth=10,
                random_state=42,
                n_jobs=-1
            )
            model.fit(X_scaled, y)
            
            # Prepare user input
            user_input = np.array([[
                input_data['credit_score'],
                input_data['age'],
                input_data['tenure'],
                input_data['balance'],
                input_data['num_products'],
                1 if input_data['has_cr_card'] else 0,
                1 if input_data['is_active_member'] else 0,
                input_data['estimated_salary']
            ]])
            
            # Scale and predict
            user_input_scaled = scaler.transform(user_input)
            prediction = model.predict(user_input_scaled)[0]
            probability = model.predict_proba(user_input_scaled)[0]
            
            # Calculate churn probability
            churn_probability = float(probability[1])
            
            # Determine risk level
            if churn_probability >= 0.7:
                risk_level = "High"
            elif churn_probability >= 0.4:
                risk_level = "Medium"
            else:
                risk_level = "Low"
            
            # Get feature importance for insights
            feature_names = [
                'Credit Score', 'Age', 'Tenure', 'Balance',
                'Products', 'Credit Card', 'Active Status', 'Salary'
            ]
            importances = model.feature_importances_
            
            # Create feature importance list
            feature_importance = [
                {"feature": name, "importance": float(imp)}
                for name, imp in zip(feature_names, importances)
            ]
            feature_importance.sort(key=lambda x: x['importance'], reverse=True)
            
            # Prepare response
            response = {
                "prediction": int(prediction),
                "probability": round(churn_probability, 4),
                "risk_level": risk_level,
                "feature_importance": feature_importance[:5]  # Top 5 features
            }
            
            # Send response
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps(response).encode('utf-8'))
            
        except Exception as e:
            error_response = {
                "error": str(e),
                "message": "Failed to process prediction"
            }
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps(error_response).encode('utf-8'))
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()