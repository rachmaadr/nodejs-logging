import winston from "winston";


describe("logger", () => {
  test("showing logging with format", () => {
    const logger = winston.createLogger({
      level: "info",
      //format: winston.format.logstash()
      //format: winston.format.simple()
      //format: winston.format.json()
      format: winston.format.printf((info) => {
        return `${new Date()}: ${info.level.toUpperCase()}: ${info.message}`;
      }),
      transports: [new winston.transports.Console({})]
    });
    logger.info("Hello Format!");
  });
});
