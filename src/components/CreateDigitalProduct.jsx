import React, { useState } from 'react'
import { Upload } from 'lucide-react'
import { Button } from './Button'
import { Input } from './Input'

export function CreateDigitalProduct({ onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'template',
  })
  const [files, setFiles] = useState({
    product: null,
    thumbnail: null
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Mock API call
    setTimeout(() => {
      console.log('Creating digital product:', formData, files)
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

  const handleFileChange = (type, file) => {
    setFiles({
      ...files,
      [type]: file
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Product Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g., Design Template Pack"
        required
      />

      <div className="space-y-2">
        <label className="block text-sm font-medium text-text">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="input w-full h-20 resize-none"
          placeholder="Describe your digital product"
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
          placeholder="29.99"
          required
        />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input w-full"
          >
            <option value="template">Template</option>
            <option value="preset">Preset</option>
            <option value="ebook">E-book</option>
            <option value="music">Music</option>
            <option value="art">Art</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">Product File</label>
          <div className="border-2 border-dashed border-surface rounded-lg p-6 text-center">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400 mb-2">
              {files.product ? files.product.name : 'Upload your digital product'}
            </p>
            <input
              type="file"
              onChange={(e) => handleFileChange('product', e.target.files[0])}
              className="hidden"
              id="product-file"
              accept=".zip,.pdf,.psd,.ai,.sketch,.fig"
            />
            <label htmlFor="product-file" className="btn-outline cursor-pointer">
              Choose File
            </label>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text">Thumbnail Image</label>
          <div className="border-2 border-dashed border-surface rounded-lg p-6 text-center">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400 mb-2">
              {files.thumbnail ? files.thumbnail.name : 'Upload a preview image'}
            </p>
            <input
              type="file"
              onChange={(e) => handleFileChange('thumbnail', e.target.files[0])}
              className="hidden"
              id="thumbnail-file"
              accept="image/*"
            />
            <label htmlFor="thumbnail-file" className="btn-outline cursor-pointer">
              Choose Image
            </label>
          </div>
        </div>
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
          Create Product
        </Button>
      </div>
    </form>
  )
}