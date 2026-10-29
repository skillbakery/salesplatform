import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks.ts';
import { selectNotifications } from '../../store/selectors.ts';
import { dismissNotification, type AppNotification } from '../../store/uiSlice.ts';

const DISPLAY_MS = 4000;

function NotificationItem({ notification }: { notification: AppNotification }) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const timer = setTimeout(() => dispatch(dismissNotification(notification.id)), DISPLAY_MS);
    return () => clearTimeout(timer);
  }, [notification.id, dispatch]);

  return (
    <li className={`alert alert--${notification.type}`} role="status">
      {notification.message}
      <button type="button" onClick={() => dispatch(dismissNotification(notification.id))} aria-label="Dismiss">
        x
      </button>
    </li>
  );
}

// The notification queue now lives in the store; this component only reads it.
function Notifications() {
  const notifications = useAppSelector(selectNotifications);
  if (notifications.length === 0) return null;
  return (
    <ul className="notifications">
      {notifications.map((n) => (
        <NotificationItem key={n.id} notification={n} />
      ))}
    </ul>
  );
}

export default Notifications;
