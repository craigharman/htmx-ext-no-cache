;(function () {
	htmx.defineExtension("no-cache", {
		onEvent: function (name, evt) {
			if (
				name === "htmx:configRequest" &&
				evt.detail.verb.toLowerCase() === "get"
			) {
				evt.detail.parameters["_"] = Date.now().toString()
			}
		},
	})
})()
