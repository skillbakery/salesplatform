import { customers, nextId } from '../models/customerStore.js';
import { NotFoundError } from '../utils/errors.js';
import { sendNoContent, sendSuccess } from '../utils/respond.js';

const FIELDS = ['name', 'email', 'phone', 'company', 'status'];

function pickFields(body = {}) {
  const picked = {};
  for (const field of FIELDS) {
    if (body[field] !== undefined) picked[field] = body[field];
  }
  return picked;
}

function findIndexOrThrow(rawId) {
  const index = customers.findIndex((c) => c.id === Number(rawId));
  if (index === -1) throw new NotFoundError(`Customer ${rawId} not found.`);
  return index;
}

// Controllers now only describe the happy path; failures are thrown and
// the central error handler turns them into responses.
export function listCustomers(req, res) {
  const search = (req.query.search ?? '').toLowerCase();
  const { status } = req.query;
  const result = customers.filter((c) => {
    const matchesSearch = !search || [c.name, c.email, c.company].some((f) => f.toLowerCase().includes(search));
    const matchesStatus = !status || c.status === status;
    return matchesSearch && matchesStatus;
  });
  sendSuccess(res, result);
}

export function getCustomer(req, res) {
  sendSuccess(res, customers[findIndexOrThrow(req.params.id)]);
}

export function createCustomer(req, res) {
  const customer = { id: nextId(), status: 'active', phone: '', company: '', ...pickFields(req.body) };
  customers.push(customer);
  sendSuccess(res, customer, 201);
}

export function updateCustomer(req, res) {
  const index = findIndexOrThrow(req.params.id);
  customers[index] = { ...customers[index], ...pickFields(req.body), id: customers[index].id };
  sendSuccess(res, customers[index]);
}

export function deleteCustomer(req, res) {
  const index = findIndexOrThrow(req.params.id);
  customers.splice(index, 1);
  sendNoContent(res);
}
