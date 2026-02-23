function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-teal-600">
      <div className="text-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
        <h3 className="text-xl font-semibold mb-2">Loading UnderstandSalah</h3>
        <p className="text-blue-200">Preparing your spiritual journey...</p>
      </div>
    </div>
  );
}

export default LoadingFallback;