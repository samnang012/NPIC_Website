export default function StatsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Statistic 1 */}
          <div className="flex flex-col items-center bg-white p-8 rounded-xl shadow-md">
            <div className="bg-yellow-400 p-4 rounded-full mb-4">
              <img
                src="/img/school.png" // Replace with your image path
                alt="Statistic 1"
                className="w-12 h-12 object-contain"
              />
            </div>
            <h2 className="text-4xl font-bold text-yellow-500">2005</h2>
            <p className="text-gray-600">បណ្តុះបណ្តាលចាប់ពីឆ្នាំ ២០០៥</p>
          </div>

          {/* Statistic 2 */}
          <div className="flex flex-col items-center bg-white p-8 rounded-xl shadow-md">
            <div className="bg-yellow-400 p-4 rounded-full mb-4">
              <img
                src="/img/reading.png" // Replace with your image path
                alt="Statistic 2"
                className="w-12 h-12 object-contain"
              />
            </div>
            <h2 className="text-4xl font-bold text-yellow-500">7,037</h2>
            <p className="text-gray-600">សិស្សបញ្ជីសិក្សា ៧០៣៧ នាក់</p>
          </div>

          {/* Statistic 3 */}
          <div className="flex flex-col items-center bg-white p-8 rounded-xl shadow-md">
            <div className="bg-yellow-400 p-4 rounded-full mb-4">
              <img
                src="/img/graduated.png" // Replace with your image path
                alt="Statistic 3"
                className="w-12 h-12 object-contain"
              />
            </div>
            <h2 className="text-4xl font-bold text-yellow-500">85%</h2>
            <p className="text-gray-600">ស្រេចបញ្ជីបញ្ចប់ការសិក្សា</p>
          </div>

          {/* Statistic 4 */}
          <div className="flex flex-col items-center bg-white p-8 rounded-xl shadow-md">
            <div className="bg-yellow-400 p-4 rounded-full mb-4">
              <img
                src="/img/handshake.png" // Replace with your image path
                alt="Statistic 4"
                className="w-12 h-12 object-contain"
              />
            </div>
            <h2 className="text-4xl font-bold text-yellow-500">258</h2>
            <p className="text-gray-600">បណ្តាញសហការណ៍</p>
          </div>
        </div>
      </div>
    </section>
  );
}
