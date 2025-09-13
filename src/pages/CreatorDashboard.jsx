import React, { useState } from 'react'
import { Plus, DollarSign, Users, TrendingUp, Calendar, Settings } from 'lucide-react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Modal } from '../components/Modal'
import { CreateSubscriptionTier } from '../components/CreateSubscriptionTier'
import { CreateDigitalProduct } from '../components/CreateDigitalProduct'
import { CreateService } from '../components/CreateService'
import { useAuth } from '../contexts/AuthContext'

export function CreatorDashboard() {
  const [activeModal, setActiveModal] = useState(null)
  const { user } = useAuth()

  const stats = [
    { label: 'Total Revenue', value: '$3,240', icon: DollarSign, change: '+12%' },
    { label: 'Subscribers', value: '156', icon: Users, change: '+8%' },
    { label: 'Products Sold', value: '23', icon: TrendingUp, change: '+15%' },
    { label: 'Bookings', value: '12', icon: Calendar, change: '+5%' },
  ]

  const subscriptionTiers = [
    { id: 1, name: 'Basic', price: 9.99, subscribers: 45, features: ['Weekly Newsletter', 'Community Access'] },
    { id: 2, name: 'Pro', price: 19.99, subscribers: 78, features: ['All Basic Features', 'Monthly Video Call', 'Exclusive Content'] },
    { id: 3, name: 'Premium', price: 39.99, subscribers: 33, features: ['All Pro Features', '1:1 Consultation', 'Priority Support'] },
  ]

  const digitalProducts = [
    { id: 1, name: 'Design Template Pack', price: 29.99, sales: 12 },
    { id: 2, name: 'Photography Presets', price: 19.99, sales: 8 },
    { id: 3, name: 'Business Guide eBook', price: 14.99, sales: 15 },
  ]

  const services = [
    { id: 1, name: '1:1 Design Consultation', price: 99.99, duration: 60, bookings: 5 },
    { id: 2, name: 'Portfolio Review', price: 49.99, duration: 30, bookings: 7 },
  ]

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Creator Dashboard</h1>
          <p className="text-gray-400">Welcome back, {user?.name}! Here's your creator overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-text">{stat.value}</p>
                    <p className="text-accent text-sm">{stat.change} this month</p>
                  </div>
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <h2 className="text-xl font-semibold text-text mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Button
              variant="primary"
              onClick={() => setActiveModal('subscription')}
              className="flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Subscription Tier</span>
            </Button>
            <Button
              variant="secondary"
              onClick={() => setActiveModal('product')}
              className="flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Digital Product</span>
            </Button>
            <Button
              variant="secondary"
              onClick={() => setActiveModal('service')}
              className="flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create Service</span>
            </Button>
          </div>
        </Card>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Subscription Tiers */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text">Subscription Tiers</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveModal('subscription')}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-4">
              {subscriptionTiers.map((tier) => (
                <div key={tier.id} className="border border-surface rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-text">{tier.name}</h3>
                    <span className="text-accent font-semibold">${tier.price}/mo</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{tier.subscribers} subscribers</p>
                  <div className="text-xs text-gray-500">
                    {tier.features.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Digital Products */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text">Digital Products</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveModal('product')}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-4">
              {digitalProducts.map((product) => (
                <div key={product.id} className="border border-surface rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-text">{product.name}</h3>
                    <span className="text-accent font-semibold">${product.price}</span>
                  </div>
                  <p className="text-sm text-gray-400">{product.sales} sales this month</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Services */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text">Services</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveModal('service')}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-4">
              {services.map((service) => (
                <div key={service.id} className="border border-surface rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-text">{service.name}</h3>
                    <span className="text-accent font-semibold">${service.price}</span>
                  </div>
                  <p className="text-sm text-gray-400">
                    {service.duration} minutes • {service.bookings} bookings this month
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Activity */}
          <Card>
            <h2 className="text-xl font-semibold text-text mb-6">Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-sm text-gray-300">New subscriber: John Doe</span>
                <span className="text-xs text-gray-500">2 hours ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm text-gray-300">Product sold: Design Template Pack</span>
                <span className="text-xs text-gray-500">5 hours ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-300">Service booked: Portfolio Review</span>
                <span className="text-xs text-gray-500">1 day ago</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Modals */}
      <Modal
        isOpen={activeModal === 'subscription'}
        onClose={() => setActiveModal(null)}
        title="Create Subscription Tier"
        size="lg"
      >
        <CreateSubscriptionTier onClose={() => setActiveModal(null)} />
      </Modal>

      <Modal
        isOpen={activeModal === 'product'}
        onClose={() => setActiveModal(null)}
        title="Add Digital Product"
        size="lg"
      >
        <CreateDigitalProduct onClose={() => setActiveModal(null)} />
      </Modal>

      <Modal
        isOpen={activeModal === 'service'}
        onClose={() => setActiveModal(null)}
        title="Create Service"
        size="lg"
      >
        <CreateService onClose={() => setActiveModal(null)} />
      </Modal>
    </div>
  )
}