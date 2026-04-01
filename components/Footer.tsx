import Link from 'next/link'
import { Mail, Phone, MapPin, Music, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-gray-300">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 gradient-celebration rounded-full flex items-center justify-center">
                <Music className="w-7 h-7 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white">Celebrate Life</span>
                <span className="text-xs text-gray-400">Events & Entertainment</span>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Creating unforgettable celebrations through professional DJ services, 
              event planning, and Caribbean-African fusion entertainment.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>(203) 555-0456</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>celebrate@celebratelifeevents.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Connecticut, USA</span>
              </div>
            </div>
            
            {/* Social Media */}
            <div className="flex items-center space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="hover:text-secondary-500 transition-colors">Services</Link></li>
              <li><Link href="/weddings" className="hover:text-secondary-500 transition-colors">Weddings</Link></li>
              <li><Link href="/gallery" className="hover:text-secondary-500 transition-colors">Gallery</Link></li>
              <li><Link href="/about" className="hover:text-secondary-500 transition-colors">About</Link></li>
              <li><Link href="/booking" className="hover:text-secondary-500 transition-colors">Book Now</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><span className="text-sm">DJ Services</span></li>
              <li><span className="text-sm">Event Planning</span></li>
              <li><span className="text-sm">Equipment Rental</span></li>
              <li><span className="text-sm">Pre-Marital Counseling</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm mb-2">
            Managed by <span className="text-secondary-500 font-semibold">Kirk & Sidney Holdings</span>
          </p>
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Celebrate Life Events. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
