import winston, { level } from "winston";

describe("logger", () => {
  test("create new logger", () => {
    const logger = winston.createLogger({});
    logger.log({
      level: "info",
      message: "Hello Logger"
    });
  });
});
