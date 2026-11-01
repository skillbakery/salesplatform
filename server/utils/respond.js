// The single success envelope every endpoint replies with: { success, data }.
export function sendSuccess(res, data, status = 200) {
  return res.status(status).json({ success: true, data });
}

// 204 No Content carries no body at all - not even an envelope.
export function sendNoContent(res) {
  return res.status(204).end();
}
