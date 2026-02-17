import * as react_jsx_runtime from 'react/jsx-runtime';
import * as tamagui from 'tamagui';
import { Button as Button$1 } from 'tamagui';
import { ComponentProps, ReactNode } from 'react';

type Props$1 = ComponentProps<typeof Button$1>;
declare const Button: (props: Props$1) => react_jsx_runtime.JSX.Element;

type Props = {
    children: ReactNode;
};
declare const Card: ({ children }: Props) => react_jsx_runtime.JSX.Element;

declare const config: tamagui.TamaguiInternalConfig<{
    size: {
        1: number;
        2: number;
        3: number;
        4: number;
    };
    space: {
        1: number;
        2: number;
        3: number;
        4: number;
    };
}, {
    light: {
        background: string;
        color: string;
    };
}, {}, {}, {}, {}, {
    allowedStyleValues: false;
    autocompleteSpecificTokens: "except-special";
}>;

export { Button, Card, config as tamaguiConfig };
