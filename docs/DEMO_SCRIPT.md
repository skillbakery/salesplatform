# Demonstration script (about seven minutes)

1. **The problem (30 s)** - a small sales team needs one place for customers, orders and figures.
2. **Sign in (30 s)** - open the live URL; sign in as the sales user. Point out the role badge
   and that Products is missing from the navigation for this role.
3. **Customers (1 min)** - search, sort, page; open a detail view; add a customer with a bad
   email to show field validation, then fix it.
4. **A sale (1.5 min)** - New sale: choose a customer, add two lines, change a quantity and
   watch the total. Save; land on the sale's detail page. Mention the server re-prices every
   line and saves header and lines in one transaction.
5. **Reports (1 min)** - KPI tiles, revenue trend (switch week to month), top products,
   ranked customers. Shrink the window to phone width to show the layout reflow.
6. **Security (1 min)** - sign out; sign in as admin; show the Remove button that the sales
   user never saw. In the API client, call `/api/customers` with no token: 401.
7. **Engineering (1.5 min)** - the repository: layered server, tests passing, README diagrams,
   deployment record. Close with what you would build next.
