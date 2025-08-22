import { FaExclamationCircle } from 'react-icons/fa';

const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center">
        <FaExclamationCircle className="text-red-500 mr-2" />
        <p className="text-red-700">{message}</p>
      </div>
    </div>
  );
};

export default ErrorMessage; 