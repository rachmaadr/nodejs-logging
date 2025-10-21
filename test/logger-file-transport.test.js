import winston from "winston";

describe("logger", () => {
  test("create new logger file transport", () => {
    const logger = winston.createLogger({
      level: "info",
      transports: [
        new winston.transports.Console({}),
        new winston.transports.File({
          filename: "logs/application.log"
        })
      ]
    });
    logger.info("Hello World!");
  });
});