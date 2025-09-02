import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Settings,
  Store,
  Mail,
  Shield,
  CreditCard,
  Truck,
  Save
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'

const AdminSettings = () => {
  const { t } = useTranslation()
  const [settings, setSettings] = useState({
    store: {
      name: 'FlowerStore',
      email: 'contact@flowerstore.com',
      phone: '+1 (555) 123-4567',
      address: '123 Flower Street, Garden City, NY 10001',
      description: 'Your trusted source for beautiful flowers and arrangements.'
    },
    notifications: {
      emailNotifications: true,
      orderNotifications: true,
      inventoryAlerts: true,
      marketingEmails: false
    },
    shipping: {
      freeShippingThreshold: 50,
      defaultShippingCost: 5.99,
      sameDayDelivery: true,
      deliveryRadius: 20
    },
    payment: {
      acceptCreditCards: true,
      acceptPayPal: true,
      acceptCashOnDelivery: false,
      currency: 'USD'
    }
  })

  const handleSettingChange = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
  }

  const handleSave = () => {
    // In real app, this would save to backend
    console.log('Saving settings:', settings)
    alert('Settings saved successfully!')
  }

  return (
    <div className="container-custom section-padding">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="heading-2 mb-2">Settings</h1>
          <p className="text-gray-600">Manage your store configuration and preferences.</p>
        </div>
        <Button onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Store Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Store className="h-5 w-5 mr-2" />
              Store Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="storeName">Store Name</Label>
              <Input
                id="storeName"
                value={settings.store.name}
                onChange={(e) => handleSettingChange('store', 'name', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="storeEmail">Email Address</Label>
              <Input
                id="storeEmail"
                type="email"
                value={settings.store.email}
                onChange={(e) => handleSettingChange('store', 'email', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="storePhone">Phone Number</Label>
              <Input
                id="storePhone"
                value={settings.store.phone}
                onChange={(e) => handleSettingChange('store', 'phone', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="storeAddress">Address</Label>
              <Textarea
                id="storeAddress"
                value={settings.store.address}
                onChange={(e) => handleSettingChange('store', 'address', e.target.value)}
                rows={3}
              />
            </div>
            
            <div>
              <Label htmlFor="storeDescription">Store Description</Label>
              <Textarea
                id="storeDescription"
                value={settings.store.description}
                onChange={(e) => handleSettingChange('store', 'description', e.target.value)}
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Mail className="h-5 w-5 mr-2" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Email Notifications</Label>
                <p className="text-sm text-gray-500">Receive email notifications for important events</p>
              </div>
              <Switch
                checked={settings.notifications.emailNotifications}
                onCheckedChange={(checked) => handleSettingChange('notifications', 'emailNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Order Notifications</Label>
                <p className="text-sm text-gray-500">Get notified when new orders are placed</p>
              </div>
              <Switch
                checked={settings.notifications.orderNotifications}
                onCheckedChange={(checked) => handleSettingChange('notifications', 'orderNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Inventory Alerts</Label>
                <p className="text-sm text-gray-500">Alert when products are running low</p>
              </div>
              <Switch
                checked={settings.notifications.inventoryAlerts}
                onCheckedChange={(checked) => handleSettingChange('notifications', 'inventoryAlerts', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Marketing Emails</Label>
                <p className="text-sm text-gray-500">Send promotional emails to customers</p>
              </div>
              <Switch
                checked={settings.notifications.marketingEmails}
                onCheckedChange={(checked) => handleSettingChange('notifications', 'marketingEmails', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Shipping Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Truck className="h-5 w-5 mr-2" />
              Shipping Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="freeShippingThreshold">Free Shipping Threshold ($)</Label>
              <Input
                id="freeShippingThreshold"
                type="number"
                value={settings.shipping.freeShippingThreshold}
                onChange={(e) => handleSettingChange('shipping', 'freeShippingThreshold', parseFloat(e.target.value))}
              />
            </div>
            
            <div>
              <Label htmlFor="defaultShippingCost">Default Shipping Cost ($)</Label>
              <Input
                id="defaultShippingCost"
                type="number"
                step="0.01"
                value={settings.shipping.defaultShippingCost}
                onChange={(e) => handleSettingChange('shipping', 'defaultShippingCost', parseFloat(e.target.value))}
              />
            </div>
            
            <div>
              <Label htmlFor="deliveryRadius">Delivery Radius (miles)</Label>
              <Input
                id="deliveryRadius"
                type="number"
                value={settings.shipping.deliveryRadius}
                onChange={(e) => handleSettingChange('shipping', 'deliveryRadius', parseInt(e.target.value))}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Same Day Delivery</Label>
                <p className="text-sm text-gray-500">Offer same day delivery service</p>
              </div>
              <Switch
                checked={settings.shipping.sameDayDelivery}
                onCheckedChange={(checked) => handleSettingChange('shipping', 'sameDayDelivery', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Payment Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="h-5 w-5 mr-2" />
              Payment Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Credit Cards</Label>
                <p className="text-sm text-gray-500">Accept credit and debit cards</p>
              </div>
              <Switch
                checked={settings.payment.acceptCreditCards}
                onCheckedChange={(checked) => handleSettingChange('payment', 'acceptCreditCards', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>PayPal</Label>
                <p className="text-sm text-gray-500">Accept PayPal payments</p>
              </div>
              <Switch
                checked={settings.payment.acceptPayPal}
                onCheckedChange={(checked) => handleSettingChange('payment', 'acceptPayPal', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Cash on Delivery</Label>
                <p className="text-sm text-gray-500">Accept cash payments on delivery</p>
              </div>
              <Switch
                checked={settings.payment.acceptCashOnDelivery}
                onCheckedChange={(checked) => handleSettingChange('payment', 'acceptCashOnDelivery', checked)}
              />
            </div>
            
            <div>
              <Label htmlFor="currency">Currency</Label>
              <select
                id="currency"
                className="w-full p-2 border border-gray-300 rounded-md"
                value={settings.payment.currency}
                onChange={(e) => handleSettingChange('payment', 'currency', e.target.value)}
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD (C$)</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AdminSettings
