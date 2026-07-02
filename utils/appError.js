class MyError extends Error {
  constructor() {
    super();
  }

  createError(message, statusCode, statusText) {
    this.statusCode = statusCode;
    this.statusText = statusText;
    this.message = message;
    return this;
  }
}

module.exports = new MyError();
