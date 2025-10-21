import winston from "winston";

describe("logger", () => {
  test("create new logger transport error", () => {
    const logger = winston.createLogger({
      level: "info",
      transports: [
        new winston.transports.Console({}),
        new winston.transports.File({
          filename: "logs/application.log"
        }),
        new winston.transports.File({
          level: "error",
          filename: "logs/application-error.log"
        })
      ]
    });
    logger.info("Hello World!");
    logger.error("Hello error!");
  });
});
