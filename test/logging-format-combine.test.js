import winston from "winston";

describe("logger", () => {
  test("showing logging with format combine", () => {
    const logger = winston.createLogger({
      level: "info",
      //format: winston.format.logstash()
      //format: winston.format.simple()
      //format: winston.format.json()
      //format: winston.format.printf()
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.ms(),
        winston.format.json()
      ),
      transports: [new winston.transports.Console({})]
    });
    logger.info("Hello Format!");
    logger.warn("Range time!");
    logger.error("convert to json!");
  });
});
