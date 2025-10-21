import winston from "winston";
import TransformStream from "winston-transport";

describe("logger", () => {
  test("create new customize logger transport", () => {
    class myStream extends TransformStream {
      constructor(opts) {
        super(opts);
      }

      log(info, next) {
        console.log(
          `${new Date()} : ${info.level.toUpperCase()} : ${info.message}`
        );
        next();
      }
    }
    const logger = winston.createLogger({
      level: "silly",
      transports: [
        new myStream({})
      ]
    });
    logger.error("Hello Error");
    logger.warn("Hello Warn");
    logger.info("Hello Info");
    logger.http("Hello HTTP");
    logger.verbose("Hello Verbose");
    logger.debug("Hello Debug");
    logger.silly("Hello Silly");
  });
});
