import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin,
  CreditCard,
  Truck,
  Shield,
  Clock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { trackUserAction } from '../lib/supabase'

const Footer = () => {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsSubscribing(true)
    
    try {
      // Track newsletter signup
      trackUserAction('newsletter_signup', { email })
      
      // TODO: Implement actual newsletter subscription
      console.log('Newsletter signup:', email)
      
      // Reset form
      setEmail('')
      
      // Show success message (you can implement a toast notification)
      alert(t('footer.newsletter.success'))
      
    } catch (error) {
      console.error('Newsletter signup error:', error)
      alert(t('footer.newsletter.error'))
    } finally {
      setIsSubscribing(false)
    }
  }

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://facebook.com/flowerstore',
      color: 'hover:text-blue-600'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com/flowerstore',
      color: 'hover:text-pink-600'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://twitter.com/flowerstore',
      color: 'hover:text-blue-400'
    }
  ]

  const companyLinks = [
    { name: t('footer.links.about'), href: '/about' },
    { name: t('footer.links.contact'), href: '/contact' },
    { name: t('footer.links.faq'), href: '/faq' },
    { name: t('footer.links.terms'), href: '/terms' },
    { name: t('footer.links.privacy'), href: '/privacy' }
  ]

  const customerServiceLinks = [
    { name: t('footer.links.shipping'), href: '/shipping' },
    { name: t('footer.links.returns'), href: '/returns' },
    { name: 'Order Tracking', href: '/track-order' },
    { name: 'Size Guide', href: '/size-guide' },
    { name: 'Care Instructions', href: '/care' }
  ]

  const features = [
    {
      icon: Truck,
      title: 'Free Delivery',
      description: 'On orders over $50'
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: '100% secure checkout'
    },
    {
      icon: Clock,
      title: 'Same Day Delivery',
      description: 'Order before 2 PM'
    },
    {
      icon: Phone,
      title: '24/7 Support',
      description: 'Dedicated support team'
    }
  ]

  return (
    <footer className="bg-navy-900 text-white">
      {/* Features Section */}
      <div className="border-b border-navy-800">
        <div className="container-custom py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <feature.icon size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{feature.title}</h4>
                  <p className="text-sm text-gray-300">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">🌸</span>
              </div>
              <h3 className="text-xl font-bold">Flower Store</h3>
            </div>
            
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner for beautiful flowers and memorable moments. 
              We deliver fresh, handpicked flowers with love and care.
            </p>

            {/* Contact Info */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin size={16} className="text-pink-400" />
                <span className="text-gray-300">123 Flower Street, Garden City, GC 12345</span>
              </div>
              
              <div className="flex items-center space-x-2 text-sm">
                <Phone size={16} className="text-pink-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              
              <div className="flex items-center space-x-2 text-sm">
                <Mail size={16} className="text-pink-400" />
                <span className="text-gray-300">info@flowerstore.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-400 ${social.color} transition-colors`}
                  onClick={() => trackUserAction('social_link_click', { platform: social.name })}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-pink-400 transition-colors text-sm"
                    onClick={() => trackUserAction('footer_link_click', { link: link.name })}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold text-white mb-4">{t('footer.customerService')}</h4>
            <ul className="space-y-2">
              {customerServiceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-pink-400 transition-colors text-sm"
                    onClick={() => trackUserAction('footer_link_click', { link: link.name })}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4">{t('footer.newsletter.title')}</h4>
            <p className="text-gray-300 text-sm mb-4">
              {t('footer.newsletter.subtitle')}
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder={t('footer.newsletter.placeholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-navy-800 border-navy-700 text-white placeholder-gray-400"
                required
              />
              <Button
                type="submit"
                disabled={isSubscribing}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white"
              >
                {isSubscribing ? 'Subscribing...' : t('footer.newsletter.subscribe')}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Payment Methods & Copyright */}
      <div className="border-t border-navy-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">We accept:</span>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-5 bg-white rounded flex items-center justify-center">
                  <CreditCard size={12} className="text-navy-900" />
                </div>
                <span className="text-xs text-gray-400">Visa</span>
                <span className="text-xs text-gray-400">Mastercard</span>
                <span className="text-xs text-gray-400">PayPal</span>
                <span className="text-xs text-gray-400">Apple Pay</span>
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-400">
                {t('footer.copyright')}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Made with ❤️ for flower lovers everywhere
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

