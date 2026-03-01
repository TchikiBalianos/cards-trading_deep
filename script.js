import { jsx as _jsx } from "react/jsx-runtime";
export default function ThemeSwitcher({ onChange }) {
    const themes = ['default', 'manga', 'street', 'premium', 'minimal', '3d', 'dopamine'];
    return (_jsx("div", { className: "fixed bottom-4 right-4 flex space-x-2 z-50", children: themes.map((t) => (_jsx("button", { className: "bg-gray-200 p-2 rounded-full hover:bg-gray-300", onClick: () => onChange(t), children: t }, t))) }));
}
