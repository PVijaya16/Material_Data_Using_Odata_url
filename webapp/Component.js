/**
 * eslint-disable @sap/ui5-jsdocs/no-jsdoc
 */

sap.ui.define([
        "sap/ui/core/UIComponent",
        "sap/ui/Device",
        "materialproject/model/models"
    ],
    function (UIComponent, Device, models) {
        "use strict";

        return UIComponent.extend("materialproject.Component", {
            metadata: {
                manifest: "json"
            },

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {

                UIComponent.prototype.init.apply(this, arguments);

                // ODATA MODEL
                var oDataModel = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/ZNEW_PROJ_SRV/");
                this.setModel(oDataModel);

                // ROUTER
                this.getRouter().initialize();
            }
        });
    }
);