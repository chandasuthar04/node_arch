import { Request, Response } from "express";
import GateManagement from "../services/gateService";

export const getGateList = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await GateManagement.getGateList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
export const addEditGate = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await GateManagement.addEditGate(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
export const getSpecificGate = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await GateManagement.getSpecificGate(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
export const deleteGate = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await GateManagement.deleteGate(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
