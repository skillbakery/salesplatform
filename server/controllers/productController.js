import * as productService from '../services/productService.js';
import { NotFoundError } from '../utils/errors.js';
import { parseId } from '../utils/params.js';
import { sendNoContent, sendSuccess } from '../utils/respond.js';

export async function listProducts(req, res) {
  const { search, active } = req.query;
  sendSuccess(res, await productService.listProducts({ search, active }));
}

export async function getProduct(req, res) {
  const product = await productService.getProduct(parseId(req.params.id));
  if (!product) throw new NotFoundError(`Product ${req.params.id} not found.`);
  sendSuccess(res, product);
}

export async function createProduct(req, res) {
  sendSuccess(res, await productService.createProduct(req.body), 201);
}

export async function updateProduct(req, res) {
  const product = await productService.updateProduct(parseId(req.params.id), req.body);
  if (!product) throw new NotFoundError(`Product ${req.params.id} not found.`);
  sendSuccess(res, product);
}

export async function deleteProduct(req, res) {
  const deleted = await productService.deleteProduct(parseId(req.params.id));
  if (!deleted) throw new NotFoundError(`Product ${req.params.id} not found.`);
  sendNoContent(res);
}
