import React from 'react'
import { ImageIcon } from 'lucide-react';

const images = [
  {
    id: 1,
    url: 'https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Mountain landscape at sunset'
  },
  {
    id: 2,
    url: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Ocean waves on sandy beach'
  },
  {
    id: 3,
    url: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Dense green forest canopy'
  },
  {
    id: 4,
    url: 'https://images.pexels.com/photos/1631677/pexels-photo-1631677.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Urban cityscape at night'
  },
  {
    id: 5,
    url: 'https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Desert landscape with cacti'
  },
  {
    id: 6,
    url: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Colorful autumn forest'
  },
  {
    id: 7,
    url: 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Peaceful lake reflection'
  },
  {
    id: 8,
    url: 'https://images.pexels.com/photos/1624438/pexels-photo-1624438.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Snow-capped mountain peaks'
  },
  {
    id: 9,
    url: 'https://images.pexels.com/photos/1547813/pexels-photo-1547813.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Cherry blossoms in spring'
  }
];


const Gallery = () => {
  return (
    <>
     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <ImageIcon className="w-8 h-8 text-indigo-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">
              Nature Gallery
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A curated collection of stunning landscapes and natural beauty from around the world
          </p>
        </div>

        {/* Responsive Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 aspect-square bg-gray-200"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-end">
                <div className="p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {image.alt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm">
            Responsive image gallery built with CSS Grid and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
    
    </>
  )
}

export default Gallery