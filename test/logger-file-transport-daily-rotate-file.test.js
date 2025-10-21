import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";

describe("logger", () => {
  test("create new logger transport error", () => {
    const logger = winston.createLogger({
      level: "info",
      transports: [
        new winston.transports.Console({}),
        new DailyRotateFile({
          filename: "log/application-%DATE%.log",
          zippedArchive: true,
          maxSize: "1m",
          maxFiles: "14d"
        })
      ]
    });
    for (let i = 1; i < 10000; i++) {
      logger.info(`Hello world ${i}`);
    }
  });
});
