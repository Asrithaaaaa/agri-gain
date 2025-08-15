import { Cloud, Sun, Wind, Droplet, ThermometerSun } from 'lucide-react';

export function Weather() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Weather Forecast</h1>
        <p className="mt-2 text-gray-600">Get real-time weather updates for better farming decisions</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Temperature</p>
              <h3 className="mt-1 text-2xl font-bold">28°C</h3>
            </div>
            <ThermometerSun className="h-8 w-8 text-primary-600" />
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Humidity</p>
              <h3 className="mt-1 text-2xl font-bold">65%</h3>
            </div>
            <Droplet className="h-8 w-8 text-primary-600" />
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Wind Speed</p>
              <h3 className="mt-1 text-2xl font-bold">12 km/h</h3>
            </div>
            <Wind className="h-8 w-8 text-primary-600" />
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Conditions</p>
              <h3 className="mt-1 text-2xl font-bold">Sunny</h3>
            </div>
            <Sun className="h-8 w-8 text-primary-600" />
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">7-Day Forecast</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {[...Array(7)].map((_, index) => (
            <div key={index} className="rounded-lg bg-white p-4 shadow-md">
              <p className="text-sm font-medium text-gray-500">
                {new Date(Date.now() + index * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <Cloud className="h-6 w-6 text-primary-600" />
                <span className="text-lg font-semibold">{Math.round(25 + Math.random() * 5)}°C</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">Farming Advisory</h2>
        <div className="rounded-lg bg-white p-6 shadow-md">
          <p className="text-gray-600">
            Today's weather conditions are suitable for irrigation and pesticide application. 
            Consider harvesting crops in the morning hours when humidity is lower.
          </p>
        </div>
      </div>
    </div>
  );
}