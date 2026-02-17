// src/components/Button/Button.tsx
import { Button as TButton } from "tamagui";
import { jsx } from "react/jsx-runtime";
var Button = (props) => {
  return /* @__PURE__ */ jsx(TButton, { ...props });
};

// src/components/Card/Card.tsx
import { Card as TCard } from "tamagui";
import { jsx as jsx2 } from "react/jsx-runtime";
var Card = ({ children }) => {
  return /* @__PURE__ */ jsx2(TCard, { padding: "$4", children });
};

// src/tamagui.config.ts
import { createTamagui } from "tamagui";
var config = createTamagui({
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
export {
  Button,
  Card,
  tamagui_config_default as tamaguiConfig
};
