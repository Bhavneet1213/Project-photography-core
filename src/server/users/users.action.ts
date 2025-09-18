"use server";

import { User } from "next-auth";
import { db } from "../db";

export const getAllUsers = async () => {
  const users = await db.user.findMany();
  return users;
};

export const createUser = async (user: User) => {
  const newUser = await db.user.create({
    data: user,
  });
  return newUser;
};

export const updateUser = async (user: User) => {
  const updatedUser = await db.user.update({
    where: { id: user.id },
    data: user,
  });
  return updatedUser;
};

export const deleteUser = async (id: string) => {
  const deletedUser = await db.user.delete({
    where: { id },
  });
  return deletedUser;
};

export const getUserById = async (id: string) => {
  const user = await db.user.findUnique({
    where: { id },
  });
  return user;
};
