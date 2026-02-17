import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const body = await request.json()
    
    // Validate input data
    const requiredFields = [
      'credit_score', 'age', 'tenure', 'balance',
      'num_products', 'has_cr_card', 'is_active_member', 'estimated_salary'
    ]
    
    for (const field of requiredFields) {
      if (body[field] === undefined) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }
    
    // For local development, we'll implement the ML logic directly in Node.js
    // Generate synthetic data and train model (simplified version)
    const { trainAndPredict } = await import('./ml-logic')
    const result = trainAndPredict(body)
    
    return NextResponse.json(result)
  } catch (error) {
    console.error('Prediction error:', error)
    return NextResponse.json(
      { error: 'Failed to process prediction', message: error.message },
      { status: 500 }
    )
  }
}

export async function OPTIONS(request) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
