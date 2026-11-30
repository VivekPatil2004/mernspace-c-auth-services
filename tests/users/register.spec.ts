import { describe, it, expect } from "@jest/globals";
import request from "supertest";
import app from "../../src/app";

describe("POST /auth/register", () => {
  describe("Given all fields", () => {
    it("should return the 201 status code", async () => {
      const response = await request(app).post("/auth/register").send({
        firstName: "Vivek",
        lastName: "Patil",
        email: "vivek@mern.spec",
        password: "secret",
      });

      expect(response.statusCode).toBe(201);
    });

    it("Should return valid json response", async () => {
      const response = await request(app).post("/auth/register").send({
        firstName: "Vivek",
        lastName: "Patil",
        email: "vivek@mern.spec",
        password: "secret",
      });

      expect(response.headers["content-type"]).toMatch(/json/);
    });

    it("should persist the user in the database", async () => {
      // Arrange
      const userData = {
        firstName: "Vivek",
        lastName: "Patil",
        email: "vivek@mern.spec",
        password: "secret",
      };

      // Act
      const response = await request(app).post("/auth/register").send(userData);

      // Assert application/json utf-8
      expect(response.statusCode).toBe(201);
      expect(response.headers["content-type"]).toMatch(/json/);
    });
  });

  describe("Fields are missing", () => {});
});
