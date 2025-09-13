import React, { useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'

export function CreateService({ onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    duration: '60',
    category: 'consultation'
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Mock API call
    setTimeout(() => {
      console.log('Creating service:', formData)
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Service Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g., 1:1 Design Consultation"
        required
      />

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="input w-full h-20 resize-none"
          placeholder="Describe what clients can expect from this service"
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
          placeholder="99.99"
          required
        />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">Duration (minutes)</label>
          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="input w-full"
          >
            <option value="30">30 minutes</option>
            <option value="60">60 minutes</option>
            <option value="90">90 minutes</option>
            <option value="120">120 minutes</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text">Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="input w-full"
        >
          <option value="consultation">Consultation</option>
          <option value="coaching">Coaching</option>
          <option value="review">Review/Critique</option>
          <option value="mentorship">Mentorship</option>
          <option value="other">Other</option>
        </select>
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
          Create Service
        </Button>
      </div>
    </form>
  )
}