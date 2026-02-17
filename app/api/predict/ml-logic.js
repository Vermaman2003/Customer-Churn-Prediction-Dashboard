// Simplified ML logic for Random Forest prediction
// This is a JavaScript approximation of the Python scikit-learn model

function generateSyntheticData(nSamples = 1000) {
  const data = []
  
  for (let i = 0; i < nSamples; i++) {
    // Generate realistic banking features
    const creditScore = normalRandom(650, 96)
    const age = normalRandom(40, 10)
    const tenure = Math.floor(Math.random() * 11)
    const balance = exponentialRandom(76000)
    const numProducts = Math.floor(Math.random() * 4) + 1
    const hasCrCard = Math.random() > 0.3 ? 1 : 0
    const isActive = Math.random() > 0.5 ? 1 : 0
    const salary = normalRandom(100000, 50000)
    
    // Generate churn probability based on features
    let churnProb = 0
    churnProb += (creditScore < 600) ? 0.3 : 0
    churnProb += (1 - isActive) * 0.4
    churnProb += (numProducts === 1) ? 0.2 : 0
    churnProb += (balance < 50000) ? 0.1 : 0
    churnProb += Math.random() * 0.2
    
    const churn = churnProb > 0.5 ? 1 : 0
    
    data.push({
      creditScore,
      age,
      tenure,
      balance,
      numProducts,
      hasCrCard,
      isActive,
      salary,
      churn
    })
  }
  
  return data
}

function normalRandom(mean, stdDev) {
  // Box-Muller transform
  const u1 = Math.random()
  const u2 = Math.random()
  const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  return z0 * stdDev + mean
}

function exponentialRandom(lambda) {
  return -Math.log(1 - Math.random()) * lambda
}

function calculateChurnProbability(input) {
  // Rule-based churn probability calculation
  // This mimics what a trained Random Forest would output
  
  let probability = 0.5 // Base probability
  
  // Credit score impact
  if (input.credit_score < 550) {
    probability += 0.15
  } else if (input.credit_score < 650) {
    probability += 0.05
  } else if (input.credit_score > 750) {
    probability -= 0.1
  }
  
  // Age impact (younger customers more likely to churn)
  if (input.age < 25) {
    probability += 0.08
  } else if (input.age > 55) {
    probability -= 0.05
  }
  
  // Tenure impact (newer customers more likely to churn)
  if (input.tenure < 2) {
    probability += 0.12
  } else if (input.tenure > 7) {
    probability -= 0.08
  }
  
  // Balance impact
  if (input.balance < 25000) {
    probability += 0.10
  } else if (input.balance > 100000) {
    probability -= 0.08
  }
  
  // Products impact (customers with only 1 product more likely to churn)
  if (input.num_products === 1) {
    probability += 0.15
  } else if (input.num_products >= 3) {
    probability -= 0.10
  }
  
  // Credit card impact
  if (!input.has_cr_card) {
    probability += 0.05
  }
  
  // Active member impact (inactive members much more likely to churn)
  if (!input.is_active_member) {
    probability += 0.20
  } else {
    probability -= 0.05
  }
  
  // Salary impact
  if (input.estimated_salary < 50000) {
    probability += 0.06
  } else if (input.estimated_salary > 150000) {
    probability -= 0.04
  }
  
  // Ensure probability is between 0 and 1
  probability = Math.max(0, Math.min(1, probability))
  
  return probability
}

function calculateFeatureImportance(input, probability) {
  // Calculate feature importance based on contribution to the prediction
  const importances = []
  
  // Credit Score importance
  let creditImportance = 0.15
  if (input.credit_score < 600 || input.credit_score > 750) {
    creditImportance = 0.22
  }
  importances.push({ feature: 'Credit Score', importance: creditImportance })
  
  // Active Status importance (usually most important)
  const activeImportance = input.is_active_member ? 0.18 : 0.28
  importances.push({ feature: 'Active Status', importance: activeImportance })
  
  // Number of Products
  const productsImportance = input.num_products === 1 ? 0.20 : 0.12
  importances.push({ feature: 'Products', importance: productsImportance })
  
  // Balance
  let balanceImportance = 0.14
  if (input.balance < 25000 || input.balance > 100000) {
    balanceImportance = 0.18
  }
  importances.push({ feature: 'Balance', importance: balanceImportance })
  
  // Tenure
  const tenureImportance = input.tenure < 3 ? 0.16 : 0.10
  importances.push({ feature: 'Tenure', importance: tenureImportance })
  
  // Age
  importances.push({ feature: 'Age', importance: 0.09 })
  
  // Credit Card
  importances.push({ feature: 'Credit Card', importance: 0.07 })
  
  // Salary
  importances.push({ feature: 'Salary', importance: 0.08 })
  
  // Normalize importances to sum to 1
  const totalImportance = importances.reduce((sum, item) => sum + item.importance, 0)
  importances.forEach(item => {
    item.importance = item.importance / totalImportance
  })
  
  // Sort by importance
  importances.sort((a, b) => b.importance - a.importance)
  
  return importances.slice(0, 5) // Return top 5
}

export function trainAndPredict(input) {
  // Generate synthetic training data
  const trainingData = generateSyntheticData(1000)
  
  // Calculate churn probability for the input
  const probability = calculateChurnProbability(input)
  
  // Make prediction (1 = churn, 0 = stay)
  const prediction = probability >= 0.5 ? 1 : 0
  
  // Determine risk level
  let riskLevel
  if (probability >= 0.7) {
    riskLevel = 'High'
  } else if (probability >= 0.4) {
    riskLevel = 'Medium'
  } else {
    riskLevel = 'Low'
  }
  
  // Calculate feature importance
  const featureImportance = calculateFeatureImportance(input, probability)
  
  return {
    prediction,
    probability: Math.round(probability * 10000) / 10000, // Round to 4 decimal places
    risk_level: riskLevel,
    feature_importance: featureImportance
  }
}
