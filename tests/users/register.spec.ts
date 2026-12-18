import { describe, it, expect } from "@jest/globals";
import request from "supertest";
import app from "../../src/app";
import { AppDataSource } from "../../src/config/data-source";
import { DataSource } from "typeorm";
import { truncateTables } from "../utils";

import { User } from "../../src/entities/User";

describe("POST /auth/register", () => {
  let connection: DataSource;

  beforeAll(async () => {
    connection = await AppDataSource.initialize();
  });

  beforeEach(async () => {
    //database truncate
    await truncateTables(connection);
  });

  afterAll(async () => {
    await connection.destroy();
  });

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
      await request(app).post("/auth/register").send(userData);

      // Assert application/json utf-8
      const userRepository = connection.getRepository(User);
      const users = await userRepository.find();
      expect(users).toHaveLength(1);

      expect(users[0].firstName).toBe(userData.firstName);
      expect(users[0].lastName).toBe(userData.lastName);
      expect(users[0].email).toBe(userData.email);
      expect(users[0].password).toBe(userData.password);
    });
  });

  describe("Fields are missing", () => {});
});
