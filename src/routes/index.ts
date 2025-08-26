import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware";
import UserValidations from "../validations/uservalidation";

import {
  getState,
  getCountry,
  getDistrict,
  addMenuHierarchy,
  getMenuHierarchy,
  getDesignationMaster,
  addEditDesignationMaster,
  getSpecificDesignation,
  getDepartmentMaster,
  addEditDepartmentMaster,
  getSpecificDepartment,
  deleteConfigGroup,
  deleteConfigParam,
  getConfigGroupList,
  getConfigParamList,
  addEditConfigParam,
  addEditConfigGroup,
  getSpecificConfigGroup,
  getSpecificConfigParam,
  deleteDepartmentMaster,
  deleteDesignationMaster,
} from "../controllers/configController";

import {
  signIn,
  signUp,
  getUsers,
  deleteUser,
  getSpecificUserData,
  addEditUser,
  getAccessedUserList,
  addEditUserRoleAccess,
  getModuleAccessedList,
  addEditUserModuleAccess,
  editUserRoleId,
} from "../controllers/userController";

import {
  getRoles,
  addEditRole,
  getSpecificRole,
} from "../controllers/roleController";
import {
  getGateList,
  addEditGate,
  getSpecificGate,
  deleteGate,
} from "../controllers/gateController";
import {
  getUnits,
  addEditUnit,
  getSpecificUnit,
  deleteUnit,
} from "../controllers/unitController";
import {
  addEditEmployee,
  deleteEmployee,
  getAllEmployees,
  getSpecificEmployee,
} from "../controllers/employeeController";
import { addEditGulf, getGulfList } from "../controllers/gulfController";
import { addEditVendor, getVendorList } from "../controllers/vendorController";
import { addEditMaterial, addEditMaterialCreate, getMaterialCreateList, getMaterialList } from "../controllers/materialController";

const router = Router();

//User management routes
router.post("/signUp", signUp);
router.post("/addEditUser",  authMiddleware,  addEditUser);
router.post("/editRoleId", editUserRoleId);
router.post("/GetUserList", authMiddleware, getUsers);
router.post("/GetAccessedUserList", authMiddleware, getAccessedUserList);
router.post("/AddEditUserRoleAccess", authMiddleware, addEditUserRoleAccess);
router.post("/GetModuleAccessedList", authMiddleware, getModuleAccessedList);
router.post(
  "/AddEditUserModuleAccess",
  authMiddleware,
  addEditUserModuleAccess
);
router.post("/deleteUser", authMiddleware, deleteUser);
router.post("/signIn", UserValidations.signInValidation, signIn);
router.post("/GetSpecificUser", authMiddleware, getSpecificUserData);

//Configuration routes
router.post("/getState", getState);
router.post("/getCountry", getCountry);
router.post("/getDistrict", getDistrict);
router.post("/GetMenuHierarchy", authMiddleware, getMenuHierarchy);
router.post("/addMenuHierarchy", authMiddleware, addMenuHierarchy);
router.post("/getDesignation", authMiddleware, getDesignationMaster);
router.post(
  "/addEditDesignation",
  authMiddleware,
  addEditDesignationMaster
);
router.post("/getSpecificDesignation", authMiddleware, getSpecificDesignation);
router.post("/deleteDesignation", authMiddleware, deleteDesignationMaster);

router.post("/getDepartment", authMiddleware, getDepartmentMaster);
router.post(
  "/addEditDepartment",
  authMiddleware,
  addEditDepartmentMaster
);
router.post("/getSpecificDepartment", authMiddleware, getSpecificDepartment);
router.post("/deleteDepartment", authMiddleware, deleteDepartmentMaster);

//Config Param
router.post("/deleteConfigGroup", authMiddleware, deleteConfigGroup);
router.post("/deleteConfigParam", authMiddleware, deleteConfigParam);
router.post("/getConfigGroupList", getConfigGroupList);
router.post("/getConfigParamList", getConfigParamList);
router.post("/addEditConfigParam", authMiddleware, addEditConfigParam);
router.post("/addEditConfigGroup", authMiddleware, addEditConfigGroup);
router.post("/getSpecificConfigGroup", authMiddleware, getSpecificConfigGroup);
router.post("/getSpecificConfigParam", authMiddleware, getSpecificConfigParam);

//Unit management routes
router.post("/getUnitList", authMiddleware, getUnits);
router.post("/addEditUnit", authMiddleware, addEditUnit);
router.post("/getSpecificUnit", authMiddleware, getSpecificUnit);
router.post("/deleteUnit", authMiddleware, deleteUnit);

//Gate management routes
router.post("/getGateMasterList", authMiddleware, getGateList);
router.post("/addEditGateMaster", authMiddleware, addEditGate);
router.post("/getSpecificGateMaster", authMiddleware, getSpecificGate);
router.post("/deleteGateMaster", authMiddleware, deleteGate);

//Role management routes
router.post("/getRoleList", authMiddleware, getRoles);
router.post("/addEditRole", authMiddleware, addEditRole);
router.post("/getSpecificRole", authMiddleware, getSpecificRole);

//Host Employee management routes
router.post("/getEmployeeList", authMiddleware, getAllEmployees);
router.post("/addEditEmployee", authMiddleware, addEditEmployee);
router.post("/getSpecificEmployee", authMiddleware, getSpecificEmployee);
router.post("/deleteEmployee", authMiddleware, deleteEmployee);

//Gulf management routes
router.post("/addEditGulf", addEditGulf);
router.post("/getGulfList", getGulfList);

//Vendor management routes
router.post("/addEditVendor", addEditVendor);
router.post("/getVendorList", getVendorList);

//Material management routes
router.post("/addEditMaterial", addEditMaterial);
router.post("/getMaterialList", getMaterialList);
router.post("/addEditMaterialCreate", addEditMaterialCreate);
router.post("/getMaterialCreateList", getMaterialCreateList);

export default router;
