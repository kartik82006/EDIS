import Spinner from './Spinner';

const LoadingScreen = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 bg-[#0f0f0f] flex items-center justify-center z-50">
      <div className="text-center">
        <Spinner size="xl" className="mx-auto mb-4" />
        <p className="text-gray-400 text-lg animate-pulse">{message}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
