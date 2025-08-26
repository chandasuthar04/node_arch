import { Request, Response } from "express";
import UnitManagement from "../services/unitService";

export const getUnits = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await UnitManagement.getUnitList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const addEditUnit = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await UnitManagement.addEditUnit(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const getSpecificUnit = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const unit = await UnitManagement.getSpecificUnit(req.body);
    if (unit) {
      res.status(200).json(unit);
    } else {
      res.status(404).send("Unit not found");
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};

export const deleteUnit = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await UnitManagement.deleteUnit(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
