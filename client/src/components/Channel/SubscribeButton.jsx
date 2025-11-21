import { useState } from 'react';
import { subscriptionService } from '../../services/subscriptionService';
import { useToast } from '../../contexts/ToastContext';

const SubscribeButton = ({ channelId, initialSubscribed = false }) => {
  const [isSubscribed, setIsSubscribed] = useState(initialSubscribed);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = async () => {
    setLoading(true);
    try {
      await subscriptionService.toggleSubscription(channelId);
      const newSubscribedState = !isSubscribed;
      setIsSubscribed(newSubscribedState);
      
      if (newSubscribedState) {
        showToast('Subscribed successfully! 🔔', 'success');
      } else {
        showToast('Unsubscribed successfully', 'success');
      }
    } catch (error) {
      console.error('Failed to toggle subscription:', error);
      showToast('Failed to update subscription. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className={`px-6 py-2.5 rounded-3xl text-sm font-semibold transition-all ${
        isSubscribed
          ? 'bg-[#272727] text-white hover:bg-[#3a3a3a]'
          : 'bg-red-600 text-white hover:bg-red-700'
      } disabled:opacity-60 disabled:cursor-not-allowed`}
      onClick={handleSubscribe}
      disabled={loading}
    >
      {isSubscribed ? 'Subscribed' : 'Subscribe'}
    </button>
  );
};

export default SubscribeButton;
