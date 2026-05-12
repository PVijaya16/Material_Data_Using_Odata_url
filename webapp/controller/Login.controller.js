sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("materialproject.controller.Login", {

        onInit: function () {
            this.getView().setModel(new JSONModel({
                username: "",
                password: "",
                usernameState: "None",
                usernameText: "",
                passwordState: "None",
                passwordText: ""
            }), "login");
        },

        onLogin: function () {

            var oModel = this.getView().getModel("login");
            var oData = oModel.getData();

            // Reset states
            oModel.setProperty("/usernameState", "None");
            oModel.setProperty("/passwordState", "None");
            oModel.setProperty("/usernameText", "");
            oModel.setProperty("/passwordText", "");

            var valid = true;

            // 🔴 Username validation
            if (!oData.username) {
                oModel.setProperty("/usernameState", "Error");
                oModel.setProperty("/usernameText", "Username is required");
                valid = false;
            } 
            else if (oData.username.length > 10) {
                oModel.setProperty("/usernameState", "Error");
                oModel.setProperty("/usernameText", "Max 10 characters allowed");
                valid = false;
            } 
            else if (!/^[A-Za-z]+$/.test(oData.username)) {
                oModel.setProperty("/usernameState", "Error");
                oModel.setProperty("/usernameText", "Only alphabets allowed");
                valid = false;
            }

            // 🔴 Password validation
            if (!oData.password) {
                oModel.setProperty("/passwordState", "Error");
                oModel.setProperty("/passwordText", "Password is required");
                valid = false;
            } 
            else if (oData.password.length < 8) {
                oModel.setProperty("/passwordState", "Error");
                oModel.setProperty("/passwordText", "Minimum 8 characters required");
                valid = false;
            }

            if (!valid) {
                MessageToast.show("Please fix validation errors");
                return;
            }

            // ✅ Login success
            if (oData.username === "admin" && oData.password === "12345678") {

                MessageToast.show("Login Successful");

                this.getOwnerComponent().getRouter().navTo("table");

            } else {
                MessageToast.show("Invalid Credentials");
            }
        }

    });
});