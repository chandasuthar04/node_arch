import { Request, Response } from "express";
import ConfigManagement from "../services/configService";

export const getMenuHierarchy = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.getMenuHierarchy(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const addMenuHierarchy = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.addMenuHierarchy(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const getCountry = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.getCountry(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const getState = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await ConfigManagement.getState(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const getDistrict = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.getDistrict(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

// Designation master end points
export const getDesignationMaster = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.getDesignationMaster(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const addEditDesignationMaster = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.addEditDesignationMaster(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const deleteDepartmentMaster = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.deleteDepartment(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const deleteDesignationMaster = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.deleteDesignation(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const getSpecificDesignation = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.getSpecificDesignation(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

// Designation master end points
export const getDepartmentMaster = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.getDepartmentMaster(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const addEditDepartmentMaster = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.addEditDepartmentMaster(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};
export const getSpecificDepartment = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    res.json(await ConfigManagement.getSpecificDepartment(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
};

export const createConfigGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await ConfigManagement.addEditConfigGroup(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const createConfigParam = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await ConfigManagement.addEditConfigParam(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}
export const getSpecificConfigGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    const list = await ConfigManagement.getSpecificConfigGroup(req.body);
    if (list) {
      res.status(200).json(list);
    } else {
      res.status(404).json("No data found");
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const getSpecificConfigParam = async (req: Request, res: Response): Promise<void> => {
  try {
    const list = await ConfigManagement.getSpecificConfigParam(req.body);
    if (list) {
      res.status(200).json(list);
    } else {
      res.status(404).json("No data found");
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const addEditConfigGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await ConfigManagement.addEditConfigGroup(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const deleteConfigGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await ConfigManagement.deleteConfigGroup(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const deleteConfigParam = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await ConfigManagement.deleteConfigParam(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const addEditConfigParam = async (req: Request, res: Response): Promise<void> => {
  try {
    res.json(await ConfigManagement.addEditConfigParam(req.body));
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const getConfigGroupList = async (req: Request, res: Response): Promise<void> => {
  try {
    const list = await ConfigManagement.getConfigGroupList(req.body);
    if (list) {
      res.status(200).json(list);
    } else {
      res.status(404).json("No data found");
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const getConfigParamList = async (req: Request, res: Response): Promise<void> => {
  try {
    const list = await ConfigManagement.getConfigParamList(req.body);
    if (list) {
      res.status(200).json(list);
    } else {
      res.status(404).json("No data found");
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}

export const getSectionConfigParams = async (req: Request, res: Response): Promise<void> => {
  try {
    const list = await ConfigManagement.getSectionsList(req.body);
    if (list) {
      res.status(200).json(list);
    } else {
      res.status(404).json("No data found");
    }
  } catch (err) {
    console.error((err as Error).message);
    res.status(500);
  }
}   



