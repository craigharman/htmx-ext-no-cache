;(function () {
	htmx.defineExtension("no-cache", {
		onEvent: function (name, evt) {
			if (name === "htmx:configRequest") {
				evt.detail.parameters = evt.detail.parameters || {};
            	evt.detail.parameters['_'] = Date.now();
				
				evt.detail.headers["hx-no-cache"] = true
			}
		},
	})
})()
