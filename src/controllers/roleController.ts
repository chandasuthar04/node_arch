import { Request, Response } from "express";
import RoleManagement from "../services/roleService";
import { validationResult } from "express-validator";
import CommonUtils from "../utils/common";
import { eReturnCodes } from "../enums/commonEnums";

export const getRoles = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await RoleManagement.getRoleList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const addEditRole = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const data = CommonUtils.getDataResponse(eReturnCodes.R_DUPLICATE_DATA);
      data.description = errors.array()[0].msg;
      res.status(400).json({ dataResponse: data, data: [] });
    } else {
      res.json(await RoleManagement.addEditRole(req.body));
    }
    // res.json(await RoleManagement.addEditRole(req.body, req.originalUrl));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const getSpecificRole = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const role = await RoleManagement.getSpecificRole(req.body);
    if (role) {
      res.status(200).json(role);
    } else {
      res.status(404).send("User not found");
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
