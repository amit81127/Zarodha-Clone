const {model}=require("mongoose");

const {OrdersModels, OrdersSchema}=require('../schemas/OrdersSchema');

const OrdersModel=new model("order",OrdersSchema);

module.exports={OrdersModel};