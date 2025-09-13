import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, DollarSign, Calendar, Heart, TrendingUp } from 'lucide-react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

export function HomePage() {
  const features = [
    {
      icon: Zap,
      title: 'Micro-Subscriptions',
      description: 'Create tiered monthly access to exclusive content with branded subscription pages.',
    },
    {
      icon: DollarSign,
      title: 'Digital Product Sales',
      description: 'Sell e-books, templates, presets, and more through your branded storefront.',
    },
    {
      icon: Calendar,
      title: 'Service Booking',
      description: 'Schedule and get paid for 1:1 coaching, consulting, and personalized services.',
    },
    {
      icon: Heart,
      title: 'Direct Creator Tipping',
      description: 'Receive one-time monetary support from fans who want to show appreciation.',
    },
  ]

  const creators = [
    {
      name: 'Sarah Johnson',
      username: 'sarahcreates',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      category: 'Digital Art',
      subscribers: '2.3K',
      monthlyRevenue: '$4,200'
    },
    {
      name: 'Mike Chen',
      username: 'designwithmike',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      category: 'UI/UX Design',
      subscribers: '1.8K',
      monthlyRevenue: '$3,100'
    },
    {
      name: 'Emma Rodriguez',
      username: 'emmawrites',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      category: 'Writing & Content',
      subscribers: '3.1K',
      monthlyRevenue: '$5,500'
    }
  ]

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="pt-16 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-6">
            Monetize your creativity,{' '}
            <span className="text-accent">simplify your business</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            The all-in-one platform for creators to manage subscriptions, sell digital products, 
            offer services, and receive direct support from their audience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" className="flex items-center space-x-2">
              <span>Start Creating</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg">
              Explore Creators
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">
              Everything you need to succeed
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              CreatorFlow provides all the tools you need to turn your passion into profit
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="text-center hover:scale-105 transition-transform">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-text mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Creators */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">
              Successful creators on CreatorFlow
            </h2>
            <p className="text-gray-300 text-lg">
              Join thousands of creators building their dream business
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {creators.map((creator, index) => (
              <Card key={index} className="hover:scale-105 transition-transform">
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-text">{creator.name}</h3>
                    <p className="text-sm text-gray-400">@{creator.username}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Category</span>
                    <span className="text-sm text-text">{creator.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Subscribers</span>
                    <span className="text-sm text-accent">{creator.subscribers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-400">Monthly Revenue</span>
                    <span className="text-sm text-accent font-semibold">{creator.monthlyRevenue}</span>
                  </div>
                </div>
                <Link
                  to={`/creator/${creator.username}`}
                  className="mt-4 block w-full btn-outline text-center"
                >
                  View Profile
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card variant="featured" className="p-12">
            <TrendingUp className="w-16 h-16 text-accent mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-text mb-4">
              Ready to start your creator journey?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Join CreatorFlow today and turn your passion into a thriving business. 
              No setup fees, no hidden costs.
            </p>
            <Button variant="primary" size="lg" className="flex items-center space-x-2 mx-auto">
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Card>
        </div>
      </section>
    </div>
  )
}