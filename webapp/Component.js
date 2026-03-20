sap.ui.define([
    "sap/ui/core/UIComponent",
    "testproject1/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("testproject1.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();

            const oAuthModel = new sap.ui.model.json.JSONModel({
                token: null,
                tokenType: "Bearer"
            });

            this.setModel(oAuthModel, "auth");
        }
    });
});