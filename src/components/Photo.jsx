import { useState, useEffect } from 'react'
import { Trash2, Plus, X, Check } from 'lucide-react'

function Photo() {
  const [photos, setPhotos] = useState([])
  const [savedPhotos, setSavedPhotos] = useState([])
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [showSuccess, setShowSuccess] = useState(false)


  // Load saved photos from storage on mount
  useEffect(() => {
    loadSavedPhotos()
  }, [])

  const loadSavedPhotos = async () => {
    try {
      const result = await window.storage.get('photo-storage-images')
      if (result && result.value) {
        setSavedPhotos(JSON.parse(result.value))
      }
    } catch (error) {
      console.log('No saved photos found')
    }
  }

  const handleAddPhoto = (event) => {
    const files = Array.from(event.target.files)
    const newPhotos = files.map(file => ({
      id: Date.now() + Math.random(),
      url: URL.createObjectURL(file),
      name: file.name
    }))
    setPhotos([...photos, ...newPhotos])
  }

  const handleDeletePhoto = (id, isFromStorage = false) => {
    if (isFromStorage) {
      const updatedPhotos = savedPhotos.filter(photo => photo.id !== id)
      setSavedPhotos(updatedPhotos)
      // Update storage
      window.storage.set('photo-storage-images', JSON.stringify(updatedPhotos))
    } else {
      setPhotos(photos.filter(photo => photo.id !== id))
    }
    if (selectedPhoto?.id === id) {
      setSelectedPhoto(null)
    }
  }

  const handleViewPhoto = (photo) => {
    setSelectedPhoto(photo)
  }

  const handleSavePhotos = async () => {
    if (photos.length === 0) return
    
    try {
      // Convert blob URLs to base64 for storage
      const photosToSave = await Promise.all(
        photos.map(async (photo) => {
          try {
            const response = await fetch(photo.url)
            const blob = await response.blob()
            const base64 = await new Promise((resolve) => {
              const reader = new FileReader()
              reader.onloadend = () => resolve(reader.result)
              reader.readAsDataURL(blob)
            })
            return { ...photo, url: base64 }
          } catch (error) {
            console.error('Error converting photo:', error)
            return photo
          }
        })
      )

      // Combine with existing saved photos
      const allSavedPhotos = [...savedPhotos, ...photosToSave]
      setSavedPhotos(allSavedPhotos)
      await window.storage.set('photo-storage-images', JSON.stringify(allSavedPhotos))
      
      // Clear the system photos after saving
      setPhotos([])
      
      // Show success message
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
      
    } catch (error) {
      console.error('Error saving photos:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-200">
      {/* Header */}
      <div className="bg-blue-200 mb-7">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Photo Gallery System</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <Check className="w-5 h-5" />
            <span className="font-semibold">Photos saved successfully to Photo Storage!</span>
          </div>
        )}
        
        {/* System Photo Section */}
        <div className="mb-15">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Crochet Photo Storing</h2>
            <div className="flex gap-4">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleAddPhoto}
                className="hidden"
                id="photoUpload"
              />
              <label
                htmlFor="photoUpload"
                className="inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold cursor-pointer hover:bg-blue-400 transition"
              >
                <Plus className="w-5 h-5" />
                Add Photo
              </label>
              
              <button
                onClick={handleSavePhotos}
                disabled={photos.length === 0}
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                <Check className="w-5 h-5" />
                OK
              </button>
            </div>
          </div>

          {/* System Photo Grid */}
          {photos.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-gray-500 text-lg">No photos yet. Click "Add Photo" to upload.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
                >
                  <div
                    className="relative aspect-square cursor-pointer"
                    onClick={() => handleViewPhoto(photo)}
                  >
                    <img
                      src={photo.url}
                      alt={photo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate flex-1">{photo.name}</p>
                    <button
                      onClick={() => handleDeletePhoto(photo.id, false)}
                      className="ml-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Delete photo"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Photo Storage Section */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Crochet Photo Viewing</h2>
            <p className="text-gray-600 text-sm mt-1">Saved photos are stored here permanently</p>
          </div>

          {/* Photo Storage Grid */}
          {savedPhotos.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-lg border-2 border-dashed border-green-300">
              <p className="text-gray-500 text-lg">No saved photos yet. Click "OK" button above to save photos here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {savedPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition border-2 border-green-200"
                >
                  <div
                    className="relative aspect-square cursor-pointer"
                    onClick={() => handleViewPhoto(photo)}
                  >
                    <img
                      src={photo.url}
                      alt={photo.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate flex-1">{photo.name}</p>
                    <button
                      onClick={() => handleDeletePhoto(photo.id, true)}
                      className="ml-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Delete photo"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.name}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute -bottom-12 left-0 right-0 text-white text-center">
              <p className="text-lg">{selectedPhoto.name}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Photo