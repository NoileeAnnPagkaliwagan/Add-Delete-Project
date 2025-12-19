import { useState } from 'react'
import { Camera, BookOpen, Facebook, Phone, MapPin } from 'lucide-react'
import Photo from "./components/Photo";
import Tutorials from './components/Tutorials';


function App() {
  const [showPhoto, setShowPhoto] = useState(false)
  const [showTutorials, setShowTutorials] = useState(false)
  const [showHome, setShowHome] = useState(true)

  const handleHomeClick = () => {
    setShowHome(true)
    setShowPhoto(false)
    setShowTutorials(false)
  }

  const handleTutorialsClick = () => {
    setShowTutorials(!showTutorials)
    setShowHome(false)
    setShowPhoto(false)
  }

  const handlePhotoClick = () => {
    setShowPhoto(!showPhoto)
    setShowHome(false)
    setShowTutorials(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <nav>
        <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 bg-blue-950">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <button 
              onClick={handleHomeClick}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-green-100 rounded-full"></div>
              <span className="font-semibold text-lg text-gray-200">Cro Leejh</span>
            </button>

            {/* Navigation Buttons */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={handleTutorialsClick}
                className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-blue-950 rounded-lg hover:bg-pink-300 transition-colors">
                <BookOpen className="w-5 h-5" />
                <span className="font-medium">Tutorial</span>
              </button>
              
              <button 
                onClick={handlePhotoClick}
                className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-blue-950 rounded-lg hover:bg-pink-300 transition-colors">
                <Camera className="w-5 h-5" />
                <span className="font-medium">Photo</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="flex-grow">
        {showTutorials && <Tutorials/>}
        {showPhoto && <Photo/>}

        {/* Hero Section */}
        {showHome && (
          <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-blue-300">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Cro Leejh</h1>
              <p className="text-lg text-blue-900 max-w-2xl mx-auto text-justify">
                Hi my name is Noilee, the owner of the business Cro Leejh. I'm passionate about sharing the art of crochet with you through tutorials, projects photo that you can insert here, and handmade creations.
              </p>
            </div>
          </div>
        )}

        {/* Different Types of Yarns Section */}
        {showHome && (
          <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-blue-100">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">The best 3 Types of Yarn</h1>
              <p className="text-lg text-blue-900 max-w-2xl mx-auto text-justify mb-8">
                Here's a recommendation to you, for better products result and easy to use in your hands.
              </p>
              
              {/* Pictures Container */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                <div className="bg-white rounded-lg shadow-md p-10">
                  <img 
                    src="src/image/chunky yarn.webp" 
                    alt="Chunky Yarn"
                    className="object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold text-lg text-gray-900">Chunky Yarn</h3>
                  <p className="text-gray-600 text-sm">Perfect for flower, blanket and bags</p>
                </div>
                
                <div className="bg-white rounded-lg shadow-md p-10">
                  <img 
                    src="src/image/monaco yarn.png" 
                    alt="Cotton Milk Yarn"
                    className="object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold text-lg text-gray-900">Monaco Yarn</h3>
                  <p className="text-gray-600 text-sm">It can use for pillow cover and diffrent home decors</p>
                </div>
                
                <div className="bg-white rounded-lg shadow-md p-10">
                  <img 
                    src="src/image/cotton milk yarn.webp" 
                    alt="Monaco Yarn"
                    className="object-cover rounded-lg mb-4"
                  />
                  <div className="bg-gray-200 rounded-lg mb-4"></div>
                  <h3 className="font-semibold text-lg text-gray-900">Milk Cotton Yarn</h3>
                  <p className="text-gray-600 text-sm">A multi-purpose yarn for various projects like flower & amigurumi</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-blue-950 text-gray-200 py-8">
        <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-20">
            {/* Facebook */}
            <div className="flex items-center space-x-2">
              <Facebook className="w-5 h-5 text-pink-200" />
              <span className="text-sm">CroLeejh</span>
            </div>
            
            {/* Contact */}
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-pink-200" />
              <span className="text-sm">09264348049</span>
            </div>
            
            {/* Location */}
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-pink-200" />
              <span className="text-sm">Balayan Batangas</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App