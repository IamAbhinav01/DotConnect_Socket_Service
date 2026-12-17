import { StatusCodes } from 'http-status-codes';

class ApplicationError extends Error {
  constructor(name, statusCode, message) {
    super(message);
    this.name = name;
    this.statusCode = statusCode;
  }
}

export class InvalidRequest extends ApplicationError {
  constructor(message) {
    super(
      'Invalid Parameter',
      StatusCodes.BAD_REQUEST,
      'Incorrect or Invalid Paramter Found'
    );
  }
}
