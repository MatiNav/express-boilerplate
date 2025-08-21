import express, { Express, Router } from "express";

jest.mock("express");

describe("main.ts Test Suite", () => {
  let listen: jest.Mock;
  let use: jest.Mock;
  let get: jest.Mock;
  let post: jest.Mock;
  let put: jest.Mock;
  let del: jest.Mock;
  let mockApp: Partial<Express>;
  let mockRouter: Partial<Router>;

  beforeEach(() => {
    use = jest.fn();
    listen = jest.fn();
    get = jest.fn();
    post = jest.fn();
    put = jest.fn();
    del = jest.fn();

    mockRouter = {
      use,
      get,
      post,
      put,
      delete: del,
    };

    mockApp = {
      use,
      listen,
    };

    (express as jest.MockedFunction<typeof express>).mockReturnValue(
      mockApp as Express
    );

    (
      express.Router as jest.MockedFunction<typeof express.Router>
    ).mockReturnValue(mockRouter as Router);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should start app on the right port", () => {
    require("./main");

    expect(listen).toHaveBeenCalledWith(process.env.PORT, expect.any(Function));
  });
});
