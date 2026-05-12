sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("materialproject.controller.View1", {

        onInit: function () {

            this.getView().setModel(new JSONModel({}), "selected");
            this.getView().setModel(new JSONModel({ edit: false }), "editMode");
        },

        // 🔥 Row click
        onItemPress: function (oEvent) {

            console.log("ROW CLICK WORKING"); // ✅ check in console

            var oData = oEvent.getSource().getBindingContext().getObject();

            this.getView().getModel("selected").setData(oData);

            // ✅ SPLIT SCREEN
            this.byId("fcl").setLayout("TwoColumnsMidExpanded");
        },

        onEdit: function () {
            this.getView().getModel("editMode").setProperty("/edit", true);
        },

        onSave: function () {

            var oSelected = this.getView().getModel("selected").getData();
            var oModel = this.getView().getModel();

            oModel.update("/MaterialdataSet('" + oSelected.Matnr + "')", oSelected, {
                success: function () {
                    MessageToast.show("Updated successfully");
                },
                error: function () {
                    MessageToast.show("Update failed");
                }
            });

            this.getView().getModel("editMode").setProperty("/edit", false);
        }

    });
});