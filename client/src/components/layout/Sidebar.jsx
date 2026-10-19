import { Link } from 'react-router';

// Sidebar: quick actions are declarative links to the matching views.
function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Quick actions</h2>
      <ul>
        <li><Link to="/customers">New customer</Link></li>
        <li><Link to="/sales">New sale</Link></li>
        <li><Link to="/reports">View reports</Link></li>
      </ul>
    </aside>
  );
}

export default Sidebar;
