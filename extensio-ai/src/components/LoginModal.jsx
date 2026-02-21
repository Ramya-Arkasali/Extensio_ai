
import { useAuth } from "../context/AuthContext";

const LoginModal = ({ onClose }) => {
  const { refreshUser } = useAuth();

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  // When user returns from Google → refresh session
  React.useEffect(() => {
    refreshUser();
  }, []);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-slate-900 p-8 rounded-xl w-96">
        <h2 className="text-xl font-bold mb-4">Login Required</h2>

        <button
          onClick={handleGoogleLogin}
          className="w-full bg-cyan-500 py-3 rounded-lg text-black font-semibold"
        >
          Continue with Google
        </button>

        <button
          onClick={onClose}
          className="mt-4 text-sm text-gray-400 hover:text-white"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default LoginModal;