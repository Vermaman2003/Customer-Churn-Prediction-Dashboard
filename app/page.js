'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts'
import { TrendingUp, TrendingDown, AlertCircle, Users, DollarSign, CreditCard, Activity } from 'lucide-react'

export default function ChurnPredictionDashboard() {
  const [formData, setFormData] = useState({
    credit_score: 650,
    age: 35,
    tenure: 5,
    balance: 75000,
    num_products: 2,
    has_cr_card: true,
    is_active_member: true,
    estimated_salary: 100000
  })

  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handlePredict = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      if (!response.ok) {
        throw new Error('Prediction failed')
      }
      
      const data = await response.json()
      setPrediction(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'High': return 'text-red-500'
      case 'Medium': return 'text-yellow-500'
      case 'Low': return 'text-green-500'
      default: return 'text-gray-500'
    }
  }

  const getRiskBgColor = (riskLevel) => {
    switch (riskLevel) {
      case 'High': return 'bg-red-500/10 border-red-500/20'
      case 'Medium': return 'bg-yellow-500/10 border-yellow-500/20'
      case 'Low': return 'bg-green-500/10 border-green-500/20'
      default: return 'bg-gray-500/10 border-gray-500/20'
    }
  }

  const getBarColor = (riskLevel) => {
    switch (riskLevel) {
      case 'High': return '#ef4444'
      case 'Medium': return '#eab308'
      case 'Low': return '#22c55e'
      default: return '#6b7280'
    }
  }

  const formatImportanceData = (featureImportance) => {
    if (!featureImportance) return []
    return featureImportance.map(item => ({
      name: item.feature,
      value: (item.importance * 100).toFixed(1),
      importance: item.importance
    }))
  }

  const gaugeData = prediction ? [
    { name: 'Churn Risk', value: (prediction.probability * 100).toFixed(0) },
    { name: 'Retention', value: ((1 - prediction.probability) * 100).toFixed(0) }
  ] : []

  const COLORS = prediction?.risk_level === 'High' ? ['#ef4444', '#1e293b'] :
                  prediction?.risk_level === 'Medium' ? ['#eab308', '#1e293b'] :
                  ['#22c55e', '#1e293b']

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">ChurnCast Analytics</h1>
                <p className="text-sm text-slate-400">Customer Retention Intelligence Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-400">Model Status</p>
                <p className="text-sm font-semibold text-green-500">● Active</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Input Form */}
          <div className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  Customer Profile
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Enter customer metrics for churn risk assessment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Credit Score */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-slate-300 flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-blue-400" />
                      Credit Score
                    </Label>
                    <span className="text-sm font-semibold text-white bg-slate-800 px-3 py-1 rounded-full">
                      {formData.credit_score}
                    </span>
                  </div>
                  <Slider
                    value={[formData.credit_score]}
                    onValueChange={([value]) => setFormData({ ...formData, credit_score: value })}
                    min={300}
                    max={850}
                    step={10}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>300</span>
                    <span>850</span>
                  </div>
                </div>

                {/* Age */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-slate-300">Age</Label>
                    <span className="text-sm font-semibold text-white bg-slate-800 px-3 py-1 rounded-full">
                      {formData.age} years
                    </span>
                  </div>
                  <Slider
                    value={[formData.age]}
                    onValueChange={([value]) => setFormData({ ...formData, age: value })}
                    min={18}
                    max={80}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>18</span>
                    <span>80</span>
                  </div>
                </div>

                {/* Tenure */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-slate-300">Tenure (Years with Bank)</Label>
                    <span className="text-sm font-semibold text-white bg-slate-800 px-3 py-1 rounded-full">
                      {formData.tenure} years
                    </span>
                  </div>
                  <Slider
                    value={[formData.tenure]}
                    onValueChange={([value]) => setFormData({ ...formData, tenure: value })}
                    min={0}
                    max={10}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>0</span>
                    <span>10</span>
                  </div>
                </div>

                {/* Balance */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-slate-300 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-green-400" />
                      Account Balance
                    </Label>
                    <span className="text-sm font-semibold text-white bg-slate-800 px-3 py-1 rounded-full">
                      ${formData.balance.toLocaleString()}
                    </span>
                  </div>
                  <Slider
                    value={[formData.balance]}
                    onValueChange={([value]) => setFormData({ ...formData, balance: value })}
                    min={0}
                    max={250000}
                    step={5000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>$0</span>
                    <span>$250K</span>
                  </div>
                </div>

                {/* Number of Products */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-slate-300">Number of Products</Label>
                    <span className="text-sm font-semibold text-white bg-slate-800 px-3 py-1 rounded-full">
                      {formData.num_products}
                    </span>
                  </div>
                  <Slider
                    value={[formData.num_products]}
                    onValueChange={([value]) => setFormData({ ...formData, num_products: value })}
                    min={1}
                    max={4}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>1</span>
                    <span>4</span>
                  </div>
                </div>

                {/* Estimated Salary */}
                <div className="space-y-2">
                  <Label className="text-slate-300">Estimated Salary</Label>
                  <Input
                    type="number"
                    value={formData.estimated_salary}
                    onChange={(e) => setFormData({ ...formData, estimated_salary: parseInt(e.target.value) || 0 })}
                    className="bg-slate-800 border-slate-700 text-white"
                    placeholder="100000"
                  />
                </div>

                {/* Boolean Switches */}
                <div className="grid grid-cols-1 gap-4 pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                    <Label className="text-slate-300">Has Credit Card</Label>
                    <Switch
                      checked={formData.has_cr_card}
                      onCheckedChange={(checked) => setFormData({ ...formData, has_cr_card: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                    <Label className="text-slate-300">Is Active Member</Label>
                    <Switch
                      checked={formData.is_active_member}
                      onCheckedChange={(checked) => setFormData({ ...formData, is_active_member: checked })}
                    />
                  </div>
                </div>

                {/* Predict Button */}
                <Button
                  onClick={handlePredict}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Analyzing...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Predict Churn Risk
                    </span>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {error && (
              <Alert className="bg-red-500/10 border-red-500/20 text-red-500">
                <AlertCircle className="w-4 h-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {prediction ? (
              <>
                {/* Risk Score Card */}
                <Card className={`${getRiskBgColor(prediction.risk_level)} backdrop-blur-sm border-2`}>
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span>Churn Risk Assessment</span>
                      {prediction.risk_level === 'High' ? <TrendingUp className="w-5 h-5 text-red-500" /> : <TrendingDown className="w-5 h-5 text-green-500" />}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center space-y-4">
                      <div>
                        <div className={`text-7xl font-bold ${getRiskColor(prediction.risk_level)}`}>
                          {(prediction.probability * 100).toFixed(0)}%
                        </div>
                        <div className="text-2xl font-semibold text-slate-300 mt-2">
                          {prediction.risk_level} Risk
                        </div>
                      </div>

                      {/* Risk Gauge */}
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={gaugeData}
                              cx="50%"
                              cy="50%"
                              startAngle={180}
                              endAngle={0}
                              innerRadius={60}
                              outerRadius={100}
                              dataKey="value"
                              label={({ name, value }) => `${name}: ${value}%`}
                              labelLine={false}
                            >
                              {gaugeData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index]} />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={{
                                backgroundColor: '#1e293b',
                                border: '1px solid #334155',
                                borderRadius: '8px',
                                color: '#fff'
                              }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700">
                        <div className="text-center">
                          <p className="text-slate-400 text-sm">Prediction</p>
                          <p className="text-white font-semibold text-lg">
                            {prediction.prediction === 1 ? 'Will Churn' : 'Will Stay'}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-slate-400 text-sm">Confidence</p>
                          <p className="text-white font-semibold text-lg">
                            {(prediction.probability * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Feature Importance */}
                <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Key Risk Factors</CardTitle>
                    <CardDescription className="text-slate-400">
                      Top features influencing churn prediction
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={formatImportanceData(prediction.feature_importance)}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                          <XAxis
                            dataKey="name"
                            stroke="#94a3b8"
                            angle={-45}
                            textAnchor="end"
                            height={100}
                            interval={0}
                          />
                          <YAxis stroke="#94a3b8" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#1e293b',
                              border: '1px solid #334155',
                              borderRadius: '8px',
                              color: '#fff'
                            }}
                            formatter={(value) => `${value}%`}
                          />
                          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                            {formatImportanceData(prediction.feature_importance).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={getBarColor(prediction.risk_level)} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
                <CardContent className="flex flex-col items-center justify-center py-20">
                  <Activity className="w-16 h-16 text-slate-600 mb-4" />
                  <p className="text-slate-400 text-center">
                    Enter customer information and click "Predict Churn Risk" to see results
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}