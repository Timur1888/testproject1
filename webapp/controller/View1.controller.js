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
            try {
                // /backend/application/api/v1/iam/login
                // /backend/application/api/v1/documenthub/document(3XfR-q5oRSK_wRviCc5dYg)                https://test.app.clarc.com:443/application/api/v1/documenthub/document(KUhtVDdAT2KiqNaWQkuGBg)
                // /backend/application/api/v1/iam/oauth/token
                const oResponse = await fetch("/backend/documenthub/document(KUhtVDdAT2KiqNaWQkuGBg)", {
                    method: "GET",
                    headers: {
                        "Accept": "application/json"
                    }
                });

                if (!oResponse.ok) {
                    throw new Error("HTTP " + oResponse.status + " " + oResponse.statusText);
                }

                const sText = await oResponse.text();

                console.log("Metadata response:", sText);
                MessageToast.show("Metadata erfolgreich geladen");
            } catch (oError) {
                console.error("Fehler beim Laden von Metadata:", oError);
                MessageBox.error("Fehler beim Laden von Metadata: " + oError.message);
            }
        }
    });
});