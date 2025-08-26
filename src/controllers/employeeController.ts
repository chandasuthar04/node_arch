import { Request, Response } from "express";
import EmployeeService from "../services/employeeService";
import { validationResult } from "express-validator";
import CommonUtils from "../utils/common";
import { eReturnCodes } from "../enums/commonEnums";

export const getAllEmployees = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await EmployeeService.getAllHostEmployees(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const addEditEmployee = async (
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
      res.json(await EmployeeService.addEditHostEmployee(req.body));
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const deleteEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await EmployeeService.deleteHostEmployee(req.body));
  } catch (err) {
    console.log((err as Error).message);
    res.status(500);
  }
};

export const getSpecificEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const hostEmployee = await EmployeeService.getSpecificHostEmployee(
      req.body
    );
    if (hostEmployee) {
      res.status(200).json(hostEmployee);
    } else {
      res.status(404).send("hostEmployee not found");
    }
  } catch (err) {
    console.log((err as Error).message);
    res.status(500);
  }
};

// Controller method to handle the Excel upload and delegate logic to the service layer
export const UploadEmployeeExcel = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    //  Call the service method to process and save uploaded Host Employee data from Excel
    const response = await EmployeeService.UploadHostEmployeeExcel(req);

    //  On successful processing, send the service response back to the client
    res.status(200).json(response);
  } catch (err) {
    //  Log the error for debugging
    console.error(
      "Error in getSpecificHostEmployeesbyUnit controller:",
      (err as Error).message
    );

    //  Send a generic server error response with details
    res.status(500).json({
      statusCode: 500,
      message: "Internal Server Error",
      description: (err as Error).message,
    });
  }
};
