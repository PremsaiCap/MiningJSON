sap.ui.define([
    "sap/ui/core/UIComponent",
    "app/miningproject/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models, JSONModel) => {
    "use strict";

    return UIComponent.extend("app.miningproject.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            
            // Load Mining Model
            var oMiningData = new JSONModel(sap.ui.require.toUrl("app/miningproject/model/mockData/miningData.json"));
            this.setModel(oMiningData, "MiningModel");


            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});