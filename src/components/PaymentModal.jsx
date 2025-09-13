import React, { useState } from 'react'
import { CreditCard, Heart, Calendar, Download } from 'lucide-react'
import { Button } from './Button'
import { Input } from './Input'

export function PaymentModal({ type, item, onClose }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [tipAmount, setTipAmount] = useState('')
  const [tipMessage, setTipMessage] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')

  const handlePayment = async () => {
    setIsProcessing(true)
    
    // Mock payment processing
    setTimeout(() => {
      alert(`Payment successful! ${getSuccessMessage()}`)
      setIsProcessing(false)
      onClose()
    }, 2000)
  }

  const getSuccessMessage = () => {
    switch (type) {
      case 'subscription':
        return `You've successfully subscribed to ${item.name}!`
      case 'product':
        return `${item.name} has been added to your downloads!`
      case 'service':
        return `Your ${item.name} session has been booked!`
      case 'tip':
        return `Your tip has been sent to ${item.name}!`
      default:
        return 'Payment completed!'
    }
  }

  const getIcon = () => {
    switch (type) {
      case 'subscription':
        return <CreditCard className="w-6 h-6 text-primary" />
      case 'product':
        return <Download className="w-6 h-6 text-primary" />
      case 'service':
        return <Calendar className="w-6 h-6 text-primary" />
      case 'tip':
        return <Heart className="w-6 h-6 text-accent" />
      default:
        return <CreditCard className="w-6 h-6 text-primary" />
    }
  }

  const getPrice = () => {
    if (type === 'tip') return `$${tipAmount || '0.00'}`
    if (type === 'subscription') return `$${item.price}/${item.interval}`
    return `$${item.price}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        {getIcon()}
        <div>
          <h3 className="text-lg font-semibold text-text">
            {type === 'tip' ? `Tip ${item.name}` : item.name}
          </h3>
          {type !== 'tip' && item.description && (
            <p className="text-sm text-gray-400">{item.description}</p>
          )}
        </div>
      </div>

      {/* Tip-specific fields */}
      {type === 'tip' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Tip Amount
            </label>
            <div className="flex space-x-2">
              {['5', '10', '25', '50'].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setTipAmount(amount)}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    tipAmount === amount
                      ? 'border-primary bg-primary text-white'
                      : 'border-surface text-gray-300 hover:border-primary'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>
            <div className="mt-2">
              <Input
                type="number"
                placeholder="Custom amount"
                value={tipAmount}
                onChange={(e) => setTipAmount(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Message (Optional)
            </label>
            <textarea
              value={tipMessage}
              onChange={(e) => setTipMessage(e.target.value)}
              className="input w-full h-20 resize-none"
              placeholder="Say something nice to the creator..."
            />
          </div>
        </div>
      )}

      {/* Service booking fields */}
      {type === 'service' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Select Date
            </label>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Select Time
            </label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="input w-full"
            >
              <option value="">Choose a time</option>
              <option value="09:00">9:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="14:00">2:00 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="16:00">4:00 PM</option>
            </select>
          </div>

          <div className="text-sm text-gray-400">
            Duration: {item.duration} minutes
          </div>
        </div>
      )}

      {/* Price Summary */}
      <div className="border-t border-surface pt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-400">Total</span>
          <span className="text-2xl font-bold text-accent">{getPrice()}</span>
        </div>
      </div>

      {/* Mock Payment Form */}
      <div className="space-y-4">
        <Input
          label="Card Number"
          placeholder="1234 5678 9012 3456"
          disabled={isProcessing}
        />
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Expiry"
            placeholder="MM/YY"
            disabled={isProcessing}
          />
          <Input
            label="CVC"
            placeholder="123"
            disabled={isProcessing}
          />
        </div>
        <Input
          label="Cardholder Name"
          placeholder="John Doe"
          disabled={isProcessing}
        />
      </div>

      {/* Actions */}
      <div className="flex space-x-4">
        <Button
          variant="secondary"
          onClick={onClose}
          className="flex-1"
          disabled={isProcessing}
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handlePayment}
          loading={isProcessing}
          className="flex-1"
          disabled={
            (type === 'tip' && !tipAmount) ||
            (type === 'service' && (!selectedDate || !selectedTime))
          }
        >
          {isProcessing ? 'Processing...' : `Pay ${getPrice()}`}
        </Button>
      </div>
    </div>
  )
}