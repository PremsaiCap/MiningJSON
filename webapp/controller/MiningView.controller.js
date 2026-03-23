sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Sorter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, JSONModel, Sorter, Filter, FilterOperator) => {
    "use strict";
 
    return Controller.extend("app.miningproject.controller.MiningView", {
        onInit() {
            // var oModel = new JSONModel();
            // oModel.loadData("/model/mockData/miningData.json")
            // this.getView().setModel(oModel, 'MiningModel');

            const oCompModel = this.getOwnerComponent().getModel("MiningModel");
            // Attach Component model to View
            this.getView().setModel(oCompModel,"MiningModel");
            console.log("MiningModel:", this.getOwnerComponent().getModel("MiningModel"));

        },
 
        onSort: function() {
            if (!this.bDescending) {
                this.bDescending = false;
            }
            var oSorter = new Sorter("Type_of_Mineral", this.bDescending);
            var oList = this.getView().byId("idMining");
            var oBinding = oList.getBinding("items");
            oBinding.sort(oSorter);
            this.bDescending = !this.bDescending;
        },
 
        onSearch: function(oEvent) {
            var searchString = oEvent.getParameter("query") || oEvent.getParameter("newValue");
            var oName = new Filter("idMining", FilterOperator.Contains, searchString);
            var oAvail = new Filter("Type_of_Mineral", FilterOperator.Contains, searchString);
            var aFilter = [oName, oAvail];
            var mainFilter = new Filter({
                filters: aFilter,
                and: false
            });
            var oList = this.getView().byId("idMining");
            var oBinding = oList.getBinding("items");
            oBinding.filter(mainFilter);
 
        },
        onItemSelect: function(oEvent) {
            var oList = oEvent.getParameter("listItem");
            var sPath = oList.getBindingContextPath();
            let aItems = sPath.split("/")
            let id = aItems[aItems.length - 1]
 
            let oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteDetailView", {
                index: id
            })
        },
        
        onCreate: function () {
            if (!this.oCreateDialog) {
            this.oCreateDialog = sap.ui.xmlfragment("app.miningproject.fragments.CreateRecord", this);
            this.getView().addDependent(this.oCreateDialog);
            }
            this.oCreateDialog.open();
        },
        onSaveCreate: function () {
            var oModel = this.getOwnerComponent().getModel("MiningModel");
            var aData = oModel.getProperty("/miningListSet") || [];

            var newRecord = {
                Location_ID: sap.ui.getCore().byId("locID").getValue(),
                Location_Description: sap.ui.getCore().byId("locDesc").getValue(),
                Mining_Resource_Allocated: sap.ui.getCore().byId("resource").getValue(),
                Total_Cost: sap.ui.getCore().byId("totalCost").getValue(),
                Number_of_Drills_Performed: Number(sap.ui.getCore().byId("drills").getValue()),
                Type_of_Mineral: sap.ui.getCore().byId("mineral").getValue(),
                Report_of_Possible_Mineral: sap.ui.getCore().byId("report").getValue()
            };

            aData.push(newRecord);
            oModel.setProperty("/miningListSet", aData);
            oModel.refresh(true);
            sap.m.MessageToast.show("Record Created");
            this.oCreateDialog.close();
        },

        onCancelCreate: function () {
            this.oCreateDialog.close();
        }
    });
});