import React, { useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'

export function CreateSubscriptionTier({ onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    interval: 'monthly',
    features: ['']
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Mock API call
    setTimeout(() => {
      console.log('Creating subscription tier:', formData)
      setIsLoading(false)
      onClose()
    }, 1000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...formData.features]
    newFeatures[index] = value
    setFormData({ ...formData, features: newFeatures })
  }

  const addFeature = () => {
    setFormData({ 
      ...formData, 
      features: [...formData.features, ''] 
    })
  }

  const removeFeature = (index) => {
    const newFeatures = formData.features.filter((_, i) => i !== index)
    setFormData({ ...formData, features: newFeatures })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Tier Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g., Premium Access"
        required
      />

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="input w-full h-20 resize-none"
          placeholder="Describe what subscribers get with this tier"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Price"
          name="price"
          type="number"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          placeholder="9.99"
          required
        />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">Billing Interval</label>
          <select
            name="interval"
            value={formData.interval}
            onChange={handleChange}
            className="input w-full"
          >
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-text">Features</label>
        {formData.features.map((feature, index) => (
          <div key={index} className="flex space-x-2">
            <input
              type="text"
              value={feature}
              onChange={(e) => handleFeatureChange(index, e.target.value)}
              className="input flex-1"
              placeholder="Feature description"
            />
            {formData.features.length > 1 && (
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => removeFeature(index)}
              >
                Remove
              </Button>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          onClick={addFeature}
          className="w-full"
        >
          Add Feature
        </Button>
      </div>

      <div className="flex space-x-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={isLoading}
          className="flex-1"
        >
          Create Tier
        </Button>
      </div>
    </form>
  )
}