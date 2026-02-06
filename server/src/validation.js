import Joi from "joi";

export const leadSchema = Joi.object({
  name: Joi.string().min(2).max(80).required(),
  phone: Joi.string().min(6).max(20).required(),
  email: Joi.string().allow("").email().optional(),
  goal: Joi.string().allow("").max(120).optional(),
  serviceInterest: Joi.string().allow("").max(80).optional(),
  message: Joi.string().allow("").max(1000).optional(),
  sourcePage: Joi.string().allow("").max(60).optional(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(128).required(),
});
