const {model}=require("mongoose");

const {PositionsModels, PositionsSchema}=require('../schemas/PositionsSchema');

const PositionsModel=new model("position",PositionsSchema);

module.exports={PositionsModel};