const {model}=require("mongoose");

const {HoldingsModels, HoldingsSchema}=require('../schemas/HoldingsSchema');

const HoldingsModel=new model("holding",HoldingsSchema);

module.exports={HoldingsModel};