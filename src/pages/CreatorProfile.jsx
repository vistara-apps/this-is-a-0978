import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Star, Heart, Calendar, Download, Check } from 'lucide-react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Modal } from '../components/Modal'
import { PaymentModal } from '../components/PaymentModal'

export function CreatorProfile() {
  const { username } = useParams()
  const [activeTab, setActiveTab] = useState('overview')
  const [paymentModal, setPaymentModal] = useState(null)

  // Mock creator data
  const creator = {
    name: 'Sarah Johnson',
    username: 'sarahcreates',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=300&fit=crop',
    bio: 'Digital artist and designer creating beautiful templates and educational content. Helping creators build their visual brand.',
    followers: '2.3K',
    rating: 4.9,
    category: 'Digital Art & Design'
  }

  const subscriptionTiers = [
    {
      id: 1,
      name: 'Basic',
      price: 9.99,
      interval: 'monthly',
      features: ['Weekly Newsletter', 'Community Access', 'Basic Templates'],
      popular: false
    },
    {
      id: 2,
      name: 'Pro',
      price: 19.99,
      interval: 'monthly',
      features: ['All Basic Features', 'Monthly Video Call', 'Premium Templates', 'Early Access'],
      popular: true
    },
    {
      id: 3,
      name: 'Premium',
      price: 39.99,
      interval: 'monthly',
      features: ['All Pro Features', '1:1 Consultation', 'Custom Templates', 'Priority Support'],
      popular: false
    }
  ]

  const digitalProducts = [
    {
      id: 1,
      name: 'Instagram Template Pack',
      price: 29.99,
      thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
      description: 'Beautiful Instagram post templates for creators'
    },
    {
      id: 2,
      name: 'Brand Identity Kit',
      price: 49.99,
      thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=300&h=200&fit=crop',
      description: 'Complete brand identity design package'
    },
    {
      id: 3,
      name: 'Social Media Presets',
      price: 19.99,
      thumbnail: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=300&h=200&fit=crop',
      description: 'Lightroom presets for stunning social media photos'
    }
  ]

  const services = [
    {
      id: 1,
      name: '1:1 Design Consultation',
      price: 99.99,
      duration: 60,
      description: 'Personalized design feedback and strategy session'
    },
    {
      id: 2,
      name: 'Portfolio Review',
      price: 49.99,
      duration: 30,
      description: 'Professional review of your creative portfolio'
    }
  ]

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'subscriptions', label: 'Subscriptions' },
    { id: 'products', label: 'Products' },
    { id: 'services', label: 'Services' }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Banner */}
      <div className="relative h-48 md:h-64">
        <img
          src={creator.banner}
          alt="Creator banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="relative -mt-16 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6">
            <img
              src={creator.avatar}
              alt={creator.name}
              className="w-32 h-32 rounded-full border-4 border-bg object-cover"
            />
            <div className="flex-1 space-y-2">
              <h1 className="text-3xl font-bold text-text">{creator.name}</h1>
              <p className="text-accent">@{creator.username}</p>
              <p className="text-gray-300 max-w-2xl">{creator.bio}</p>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span>{creator.followers} followers</span>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{creator.rating}</span>
                </div>
                <span>{creator.category}</span>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button
                variant="primary"
                onClick={() => setPaymentModal({ type: 'tip', item: creator })}
                className="flex items-center space-x-2"
              >
                <Heart className="w-4 h-4" />
                <span>Tip Creator</span>
              </Button>
              <Button variant="outline">Follow</Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-surface mb-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="pb-16">
          {activeTab === 'overview' && (
            <div className="space-y-12">
              {/* Featured Subscriptions */}
              <section>
                <h2 className="text-2xl font-bold text-text mb-6">Subscription Tiers</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {subscriptionTiers.map((tier) => (
                    <Card key={tier.id} variant={tier.popular ? 'featured' : 'default'}>
                      {tier.popular && (
                        <div className="text-center mb-4">
                          <span className="bg-accent text-bg px-3 py-1 rounded-full text-sm font-medium">
                            Most Popular
                          </span>
                        </div>
                      )}
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold text-text mb-2">{tier.name}</h3>
                        <div className="text-3xl font-bold text-accent mb-1">
                          ${tier.price}
                          <span className="text-base text-gray-400">/{tier.interval}</span>
                        </div>
                      </div>
                      <ul className="space-y-3 mb-6">
                        {tier.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-3">
                            <Check className="w-4 h-4 text-accent" />
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        variant={tier.popular ? 'primary' : 'outline'}
                        className="w-full"
                        onClick={() => setPaymentModal({ type: 'subscription', item: tier })}
                      >
                        Subscribe
                      </Button>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Featured Products */}
              <section>
                <h2 className="text-2xl font-bold text-text mb-6">Featured Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {digitalProducts.slice(0, 3).map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="w-full h-40 object-cover rounded-lg mb-4"
                      />
                      <h3 className="font-semibold text-text mb-2">{product.name}</h3>
                      <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-accent font-semibold">${product.price}</span>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setPaymentModal({ type: 'product', item: product })}
                        >
                          Buy Now
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'subscriptions' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subscriptionTiers.map((tier) => (
                <Card key={tier.id} variant={tier.popular ? 'featured' : 'default'}>
                  {tier.popular && (
                    <div className="text-center mb-4">
                      <span className="bg-accent text-bg px-3 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-semibold text-text mb-2">{tier.name}</h3>
                    <div className="text-3xl font-bold text-accent mb-1">
                      ${tier.price}
                      <span className="text-base text-gray-400">/{tier.interval}</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <Check className="w-4 h-4 text-accent" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={tier.popular ? 'primary' : 'outline'}
                    className="w-full"
                    onClick={() => setPaymentModal({ type: 'subscription', item: tier })}
                  >
                    Subscribe
                  </Button>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'products' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {digitalProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold text-text mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-accent font-semibold">${product.price}</span>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setPaymentModal({ type: 'product', item: product })}
                      className="flex items-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Buy</span>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'services' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service) => (
                <Card key={service.id}>
                  <h3 className="text-xl font-semibold text-text mb-2">{service.name}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-accent font-semibold text-lg">${service.price}</span>
                    <span className="text-gray-400 text-sm">{service.duration} minutes</span>
                  </div>
                  <Button
                    variant="primary"
                    className="w-full flex items-center justify-center space-x-2"
                    onClick={() => setPaymentModal({ type: 'service', item: service })}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Session</span>
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      <Modal
        isOpen={!!paymentModal}
        onClose={() => setPaymentModal(null)}
        title={`${paymentModal?.type === 'tip' ? 'Tip' : 'Purchase'} ${
          paymentModal?.type === 'subscription' ? 'Subscription' :
          paymentModal?.type === 'product' ? 'Product' :
          paymentModal?.type === 'service' ? 'Service' : 'Creator'
        }`}
      >
        {paymentModal && (
          <PaymentModal
            type={paymentModal.type}
            item={paymentModal.item}
            onClose={() => setPaymentModal(null)}
          />
        )}
      </Modal>
    </div>
  )
}