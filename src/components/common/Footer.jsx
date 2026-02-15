import { Link } from 'react-router-dom'
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-dark-bg border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-display font-bold text-gradient">
                Lumine Beauty
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Curated luxury beauty products for the modern connoisseur.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-600 
                                   dark:hover:text-primary-400 transition-colors">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-600 
                                   dark:hover:text-primary-400 transition-colors">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-600 
                                   dark:hover:text-primary-400 transition-colors">
                <FiInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 
                         text-gray-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {['About Us', 'Contact', 'FAQs', 'Shipping', 'Returns'].map(item => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-gray-600 dark:text-gray-400 
                             hover:text-primary-600 dark:hover:text-primary-400 
                             transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 
                         text-gray-900 dark:text-white">
              Categories
            </h3>
            <ul className="space-y-2">
              {['Makeup', 'Skincare', 'Fragrance', 'Tools', 'Gifts'].map(item => (
                <li key={item}>
                  <Link
                    to={`/catalog?category=${item.toLowerCase()}`}
                    className="text-gray-600 dark:text-gray-400 
                             hover:text-primary-600 dark:hover:text-primary-400 
                             transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 
                         text-gray-900 dark:text-white">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FiMapPin className="text-primary-600 mt-1 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-400">
                  16 Jl Amal Gam, Citeureup, Kab Bogor
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="text-primary-600 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-gray-600 dark:text-gray-400 
                                                    hover:text-primary-600">
                  +62 881-0124-39827
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="text-primary-600 flex-shrink-0" />
                <a href="mailto:info@luminebeauty.com" 
                   className="text-gray-600 dark:text-gray-400 
                            hover:text-primary-600">
                  luminebeauty@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 
                      flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © 2026 Lumine Beauty. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="text-sm text-gray-600 dark:text-gray-400 
                                   hover:text-primary-600">
              Privacy Policy
            </Link>
            <Link to="#" className="text-sm text-gray-600 dark:text-gray-400 
                                   hover:text-primary-600">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer