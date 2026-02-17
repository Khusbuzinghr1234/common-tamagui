"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Button: () => Button,
  Card: () => Card,
  tamaguiConfig: () => tamagui_config_default
});
module.exports = __toCommonJS(index_exports);

// src/components/Button/Button.tsx
var import_tamagui = require("tamagui");
var import_jsx_runtime = require("react/jsx-runtime");
var Button = (props) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tamagui.Button, { ...props });
};

// src/components/Card/Card.tsx
var import_tamagui2 = require("tamagui");
var import_jsx_runtime2 = require("react/jsx-runtime");
var Card = ({ children }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_tamagui2.Card, { padding: "$4", children });
};

// src/tamagui.config.ts
var import_tamagui3 = require("tamagui");
var config = (0, import_tamagui3.createTamagui)({
  tokens: {
    size: {
      1: 4,
      2: 8,
      3: 12,
      4: 16
    },
    space: {
      1: 4,
      2: 8,
      3: 12,
      4: 16
    }
  },
  themes: {
    light: {
      background: "#ffffff",
      color: "#000000"
    }
  }
});
var tamagui_config_default = config;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Button,
  Card,
  tamaguiConfig
});
