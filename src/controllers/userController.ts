import CommonUtils from "../utils/common";
import { Request, Response } from "express";
import { eReturnCodes } from "../enums/commonEnums";
import UserManagement from "../services/userService";
import { validationResult } from "express-validator";

export const addEditUser = async (
  req: Request,
  res: Response,
  authUrl: any
): Promise<void> => {
  try {
    res.json(await UserManagement.addEditUser(req.body, authUrl));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
export const editUserRoleId = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await UserManagement.editUserRoleId(req.body))  
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await UserManagement.getUsers(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const createUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const user = await UserManagement.editUserDetails(req.body);
    res.status(201).json(user);
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};

export const getSpecificUserData = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const user = await UserManagement.getSpecificUserData(req.body);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).send("User not found");
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};

export const deleteUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const deletedRowCount = await UserManagement.deleteUser(req.body);
    res.status(200).send(deletedRowCount);
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};

export const signIn = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const data = CommonUtils.getDataResponse(eReturnCodes.R_NOT_FOUND);
      data.description = errors.array()[0].msg;
      res.status(400).json({ data });
      return;
    } else res.json(await UserManagement.signIn(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const signUp = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await UserManagement.signUp(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const getAccessedUserList = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await UserManagement.getAccessedUserList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
export const addEditUserRoleAccess = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await UserManagement.addEditUserRoleAccess(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const getModuleAccessedList = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await UserManagement.getModuleAccessedList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
export const addEditUserModuleAccess = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await UserManagement.addEditUserModuleAccess(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
