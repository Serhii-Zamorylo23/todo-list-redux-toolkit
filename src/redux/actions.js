import { createAction } from "@reduxjs/toolkit";

export const AddTask= createAction("Add")

export const DeleteTask= createAction("Delete")

export const RenameTask= createAction("Rename")

export const NewNameTask= createAction("NewName")

export const FilterTask= createAction("Filter")