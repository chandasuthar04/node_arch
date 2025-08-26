import { Request, Response } from "express";
import MaterialManagemnet from "../services/materialMasterService";

export const addEditMaterial = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await MaterialManagemnet.addEditMaterialMaster(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
export const getMaterialList = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await MaterialManagemnet.getMaterialMasterList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};

export const addEditMaterialCreate = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await MaterialManagemnet.addEditMaterialMasterCreate(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
export const getMaterialCreateList = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await MaterialManagemnet.getMaterialMasterCreateList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
