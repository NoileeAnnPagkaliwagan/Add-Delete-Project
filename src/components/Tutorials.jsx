import { useState } from 'react'
import { Play, Clock } from 'lucide-react'

function Tutorials() {
  const [selectedVideo, setSelectedVideo] = useState(null)

  const tutorials = [
    {
      id: 1,
      title: "Crochet Basic Tulips Flower",
      description: "Pattern: Chain 10, double crochet in next stitch, *chain 2, skip 2, double crochet in next stitch* repeat until end.",
      duration: "15:30",
      difficulty: "Beginner",
      thumbnail: "https://i.ytimg.com/vi/33GQm50lMYQ/maxresdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/33GQm50lMYQ"
    },
    {
      id: 2,
      title: "How to Make a Mesh Headband",
      description: "Pattern: Chain 20, skip 2, double crochet in next stitch, *chain 1, skip 1, double crochet in next stitch* repeat until end.",
      duration: "12:45",
      difficulty: "Beginner",
      thumbnail: "https://i.ytimg.com/vi/yudRUESZ-io/maxresdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/yudRUESZ-io"
    }
  ]

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* Video Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutorials.map((tutorial) => (
            <div
              key={tutorial.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => setSelectedVideo(tutorial)}
            >
              <div className="relative">
                <img
                  src={tutorial.thumbnail}
                  alt={tutorial.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <div className="bg-pink-500 rounded-full p-4">
                    <Play className="w-8 h-8 text-white fill-white" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {tutorial.duration}
                </div>
              </div>
              <div className="p-4">
                <div className="mb-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getDifficultyColor(tutorial.difficulty)}`}>
                    {tutorial.difficulty}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{tutorial.title}</h3>
                <p className="text-sm text-gray-600">{tutorial.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 text-2xl font-bold"
            >
              ✕
            </button>
            <div className="bg-white rounded-lg overflow-hidden">
              <div className="aspect-video">
                <iframe
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center">
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getDifficultyColor(selectedVideo.difficulty)}`}>
                    {selectedVideo.difficulty}
                  </span>
                  <span className="ml-3 text-sm text-gray-600 flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {selectedVideo.duration}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedVideo.title}</h2>
                <p className="text-gray-600">{selectedVideo.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Tutorials