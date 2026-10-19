import { useEffect } from 'react';
import { useAppContext } from '../../context/AppProvider.jsx';

const DISPLAY_MS = 4000;

// Each notification removes itself a few seconds after it appears.
function NotificationItem({ notification, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(notification.id), DISPLAY_MS);
    return () => clearTimeout(timer); // cleanup: cancel if dismissed early or unmounted
  }, [notification.id, onDismiss]);

  return (
    <li className={`alert alert--${notification.type}`} role="status">
      {notification.message}
      <button type="button" onClick={() => onDismiss(notification.id)} aria-label="Dismiss">x</button>
    </li>
  );
}

function Notifications() {
  const { notifications, dismiss } = useAppContext();
  if (notifications.length === 0) return null;
  return (
    <ul className="notifications">
      {notifications.map((n) => (
        <NotificationItem key={n.id} notification={n} onDismiss={dismiss} />
      ))}
    </ul>
  );
}

export default Notifications;
