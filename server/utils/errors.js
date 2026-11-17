// Error types the API understands. Each carries the HTTP status it maps to.
export class AppError extends Error {
  constructor(message, status = 500, details) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(details, message = 'The request contains invalid fields.') {
    super(message, 400, details);
  }
}

// 401: we do not know who you are (no token, bad token, expired token, wrong password).
export class UnauthorizedError extends AppError {
  constructor(message = 'Sign in to continue.') {
    super(message, 401);
  }
}

// 403: we know who you are, and your role does not allow this.
export class ForbiddenError extends AppError {
  constructor(message = 'Your role does not allow this action.') {
    super(message, 403);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found.') {
    super(message, 404);
  }
}
