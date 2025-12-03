import { useState } from 'react'
import { Camera, BookOpen } from 'lucide-react'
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
    <>
      <nav>
        <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 bg-blue-950">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <button 
              onClick={handleHomeClick}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-pink-200 rounded-full"></div>
              <span className="font-semibold text-lg text-gray-200">Cro Leejh</span>
            </button>

            {/* Navigation Buttons */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={handleTutorialsClick}
                className="flex items-center space-x-2 px-4 py-2 bg-pink-200 text-blue-950 rounded-lg hover:bg-pink-300 transition-colors">
                <BookOpen className="w-5 h-5" />
                <span className="font-medium">Tutorial</span>
              </button>
              
              <button 
                onClick={handlePhotoClick}
                className="flex items-center space-x-2 px-4 py-2 bg-pink-200 text-blue-950 rounded-lg hover:bg-pink-300 transition-colors">
                <Camera className="w-5 h-5" />
                <span className="font-medium">Photo</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {showTutorials && <Tutorials/>}
      {showPhoto && <Photo/>}

      {/* Hero Section */}
      {showHome && (
        <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-blue-300">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Cro Leejh</h1>
            <p className="text-lg text-blue-900 max-w-2xl mx-auto text-justify">
              Hi my name is Noilee, the owner of the business Cro Leejh. I'm passionate about sharing the art of crochet with you through tutorials, projects, and handmade creations.
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default App