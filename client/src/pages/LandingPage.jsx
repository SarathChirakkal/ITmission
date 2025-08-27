// client/src/pages/LandingPage.jsx
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Citizen Service Simulation</h1>
      <p className="text-lg text-gray-700 text-center max-w-xl mb-6">
        A platform where citizens request services, officers manage them, and admins oversee everything.
      </p>

      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md mb-6">
        <h2 className="text-xl font-semibold mb-2">Role Capabilities</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li><strong>Admin:</strong> Manage users, view audit logs</li>
          <li><strong>Officer:</strong> Review and process service requests</li>
          <li><strong>Citizen:</strong> Submit requests, track status</li>
        </ul>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => navigate('/login')}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
        <button
          onClick={() => navigate('/signup')}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
