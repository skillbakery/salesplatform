// NavBar: the main menu. Becomes real links in Lab 6.
function NavBar() {
  const items = ['Dashboard', 'Customers', 'Products', 'Sales', 'Reports'];
  return (
    <nav className="navbar" aria-label="Main">
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;
