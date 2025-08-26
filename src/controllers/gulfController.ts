import { Request, Response } from "express";
import GulfManagement from "../services/gulfService";

export const addEditGulf = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await GulfManagement.addEditGulf(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
export const getGulfList = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await GulfManagement.getGulfList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
