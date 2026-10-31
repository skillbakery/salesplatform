import { customers, nextId } from '../models/customerStore.js';

const FIELDS = ['name', 'email', 'phone', 'company', 'status'];

// Copy only the known fields from the body - never trust the whole object.
function pickFields(body = {}) {
  const picked = {};
  for (const field of FIELDS) {
    if (body[field] !== undefined) picked[field] = body[field];
  }
  return picked;
}

// GET /api/customers?search=&status=   -> 200 + array
export function listCustomers(req, res) {
  const search = (req.query.search ?? '').toLowerCase();
  const { status } = req.query;
  const result = customers.filter((c) => {
    const matchesSearch = !search || [c.name, c.email, c.company].some((f) => f.toLowerCase().includes(search));
    const matchesStatus = !status || c.status === status;
    return matchesSearch && matchesStatus;
  });
  res.status(200).json(result);
}

// GET /api/customers/:id   -> 200 + object, or 404
export function getCustomer(req, res) {
  const id = Number(req.params.id); // route parameters always arrive as strings
  const customer = customers.find((c) => c.id === id);
  if (!customer) {
    return res.status(404).json({ message: `Customer ${req.params.id} not found` });
  }
  res.status(200).json(customer);
}

// POST /api/customers   -> 201 + the created object
export function createCustomer(req, res) {
  const customer = { id: nextId(), status: 'active', phone: '', company: '', ...pickFields(req.body) };
  customers.push(customer);
  res.status(201).json(customer);
}

// PUT /api/customers/:id   -> 200 + the updated object, or 404
export function updateCustomer(req, res) {
  const id = Number(req.params.id);
  const index = customers.findIndex((c) => c.id === id);
  if (index === -1) {
    return res.status(404).json({ message: `Customer ${req.params.id} not found` });
  }
  customers[index] = { ...customers[index], ...pickFields(req.body), id };
  res.status(200).json(customers[index]);
}

// DELETE /api/customers/:id   -> 204 with no body, or 404
export function deleteCustomer(req, res) {
  const id = Number(req.params.id);
  const index = customers.findIndex((c) => c.id === id);
  if (index === -1) {
    return res.status(404).json({ message: `Customer ${req.params.id} not found` });
  }
  customers.splice(index, 1);
  res.status(204).end();
}
