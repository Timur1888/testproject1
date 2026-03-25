sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("testproject1.controller.View1", {
        onInit: function () {
            this._loadMetadata();
        },

        _loadMetadata: async function () {              
            $.ajax({
                type: "GET",
                url: "/backend/application/api/v1/documenthub/$metadata",
                headers: {
                    "Accept": "application/json"
                },
                success: function (oData) {
                    console.log("Success", oData);
                    MessageToast.show("Metadata erfolgreich geladen");
                },
                error: function (err) {
                    console.log("Error", err);
                    MessageBox.error("Fehler beim Laden von Metadata");
                }
            });

        }
    });
});