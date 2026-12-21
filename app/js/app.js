System.register(["./controllers/livrocontroller"], function (exports_1, context_1) {
    "use strict";
    var livrocontroller_1;
    var __moduleName = context_1 && context_1.id;
    return {
        setters: [
            function (livrocontroller_1_1) {
                livrocontroller_1 = livrocontroller_1_1;
            }
        ],
        execute: function () {
            new livrocontroller_1.LivroController();
        }
    };
});
