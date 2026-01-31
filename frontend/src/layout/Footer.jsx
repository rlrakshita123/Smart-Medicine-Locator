

function Footer() {
  return (
    <footer className="bg-teal-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        
        <div>
          <h3 className="text-xl font-semibold mb-3">
            Smart Medicine Locator
          </h3>
          <p className="text-sm text-teal-100">
            A smart platform to find nearby medicines with real-time
            availability, pricing, and intelligent insights.
          </p>
        </div>

        
        <div>
          <h4 className="font-semibold mb-3">Features</h4>
          <ul className="space-y-2 text-sm text-teal-100">
            <li>Medicine Availability Search</li>
            <li>Smart Pharmacy Ranking</li>
            <li>Alternative Medicine Recommendation</li>
            <li>Stock Risk Prediction</li>
            <li>Area-wise Analytics</li>
          </ul>
        </div>

        
        <div>
          <h4 className="font-semibold mb-3">Technology</h4>
          <ul className="space-y-2 text-sm text-teal-100">
            <li>MERN Stack</li>
            <li>Machine Learning</li>
            <li>Geolocation Services</li>
            <li>Data Analytics</li>
          </ul>
        </div>

    
        <div>
          <h4 className="font-semibold mb-3">More</h4>
          <ul className="space-y-2 text-sm text-teal-100">
            <li>About Project</li>
            <li>Future Enhancements</li>
            <li>Contact</li>
            <li className="text-teal-300">
              © 2026 Smart Medicine Locator
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
