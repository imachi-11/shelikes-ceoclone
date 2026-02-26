'use client'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-text-primary text-white py-12">
      <div className="px-4">
        <div className="text-center mb-6">
          <p className="font-handwriting text-3xl text-primary-light">BitStar Next</p>
          <p className="text-sm text-white/60 mt-2 font-serif">
            Audition
          </p>
        </div>

        <div className="text-center text-sm text-white/50">
          <p>&copy; {currentYear} BitStar Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
