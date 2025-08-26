import { Request, Response } from "express";
import VendorManagement from "../services/vendorService";

export const addEditVendor = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await VendorManagement.addEditVendor(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
export const getVendorList = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await VendorManagement.getVendorList(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500).send("Server Error");
  }
};
