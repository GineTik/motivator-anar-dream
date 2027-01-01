import type { Block } from "payload";
import { smartUrlField } from "../fields/smart-url-field";

export const HeroBlock: Block = {
    slug: "hero",
    interfaceName: "HeroBlock",
    labels: {
        singular: "Головний банер",
        plural: "Головні банери",
    },
    fields: [
        {
            name: "heading",
            type: "text",
            label: "Заголовок",
            required: true,
            localized: true,
            defaultValue: "Create your path",
            admin: {
                description: "Головний заголовок секції",
            },
        },
        {
            name: "subtitle",
            type: "textarea",
            label: "Підзаголовок",
            required: true,
            localized: true,
            defaultValue:
                "Connect with yourself, unlock your potential, and create your reality through love, clarity, and strength",
            admin: {
                description: "Короткий опис під заголовком",
            },
        },
        {
            name: "ctaButton",
            type: "group",
            label: "Кнопка дії",
            fields: [
                {
                    name: "text",
                    type: "text",
                    label: "Текст кнопки",
                    required: true,
                    localized: true,
                    defaultValue: "Start Your Journey",
                },
                smartUrlField(),
                {
                    name: "openInNewTab",
                    type: "checkbox",
                    label: "Відкрити в новій вкладці",
                    defaultValue: false,
                    admin: {
                        description:
                            "Якщо увімкнено — посилання відкриється в новій вкладці браузера",
                    },
                },
            ],
        },
    ],
};
