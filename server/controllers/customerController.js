import * as customerService from '../services/customerService.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';
import { parseId } from '../utils/params.js';
import { sendNoContent, sendSuccess } from '../utils/respond.js';

// Controllers orchestrate: read the request, call a service, send the reply.
// They contain no SQL and no business rules.

export async function listCustomers(req, res) {
  const { search, status, sort } = req.query;
  if (status && !['active', 'inactive'].includes(status)) {
    throw new ValidationError({ status: 'status must be active or inactive.' });
  }
  if (sort && !(sort in customerService.SORTS)) {
    throw new ValidationError({ sort: `sort must be one of: ${Object.keys(customerService.SORTS).join(', ')}.` });
  }
  sendSuccess(res, await customerService.listCustomers({ search, status, sort }));
}

export async function getCustomer(req, res) {
  const customer = await customerService.getCustomer(parseId(req.params.id));
  if (!customer) throw new NotFoundError(`Customer ${req.params.id} not found.`);
  sendSuccess(res, customer);
}

export async function createCustomer(req, res) {
  sendSuccess(res, await customerService.createCustomer(req.body), 201);
}

export async function updateCustomer(req, res) {
  const customer = await customerService.updateCustomer(parseId(req.params.id), req.body);
  if (!customer) throw new NotFoundError(`Customer ${req.params.id} not found.`);
  sendSuccess(res, customer);
}

export async function deleteCustomer(req, res) {
  const deleted = await customerService.deleteCustomer(parseId(req.params.id));
  if (!deleted) throw new NotFoundError(`Customer ${req.params.id} not found.`);
  sendNoContent(res);
}
