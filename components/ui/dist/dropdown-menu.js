"use client";
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
exports.__esModule = true;
exports.DropdownMenuShortcut = exports.DropdownMenuRadioGroup = exports.DropdownMenuPortal = exports.DropdownMenuSubContent = exports.DropdownMenuSubTrigger = exports.DropdownMenuSub = exports.DropdownMenuRadioItem = exports.DropdownMenuCheckboxItem = exports.DropdownMenuSeparator = exports.DropdownMenuLabel = exports.DropdownMenuItem = exports.DropdownMenuContent = exports.DropdownMenuTrigger = exports.DropdownMenu = void 0;
var React = require("react");
var DropdownMenuPrimitive = require("@radix-ui/react-dropdown-menu");
// Root
exports.DropdownMenu = DropdownMenuPrimitive.Root;
// Trigger
exports.DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
// Content
exports.DropdownMenuContent = React.forwardRef(function (_a, ref) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (React.createElement(DropdownMenuPrimitive.Portal, null,
        React.createElement(DropdownMenuPrimitive.Content, __assign({ ref: ref, className: "bg-white rounded-md shadow-lg p-1 flex flex-col z-[1000] " + className }, props))));
});
exports.DropdownMenuContent.displayName = "DropdownMenuContent";
// Item
exports.DropdownMenuItem = React.forwardRef(function (_a, ref) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (React.createElement(DropdownMenuPrimitive.Item, __assign({ ref: ref, className: "px-4 py-2 rounded-md cursor-pointer select-none text-gray-700 hover:bg-gray-100 " + className }, props)));
});
exports.DropdownMenuItem.displayName = "DropdownMenuItem";
// Label
exports.DropdownMenuLabel = React.forwardRef(function (_a, ref) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (React.createElement(DropdownMenuPrimitive.Label, __assign({ ref: ref, className: "px-4 py-2 text-sm text-gray-500 " + className }, props)));
});
exports.DropdownMenuLabel.displayName = "DropdownMenuLabel";
// Separator
exports.DropdownMenuSeparator = React.forwardRef(function (_a, ref) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (React.createElement(DropdownMenuPrimitive.Separator, __assign({ ref: ref, className: "h-px bg-gray-200 my-1 " + className }, props)));
});
exports.DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
// Checkbox Item
exports.DropdownMenuCheckboxItem = React.forwardRef(function (_a, ref) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (React.createElement(DropdownMenuPrimitive.CheckboxItem, __assign({ ref: ref, className: "px-4 py-2 rounded-md cursor-pointer select-none text-gray-700 hover:bg-gray-100 " + className }, props)));
});
exports.DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";
// Radio Item
exports.DropdownMenuRadioItem = React.forwardRef(function (_a, ref) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (React.createElement(DropdownMenuPrimitive.RadioItem, __assign({ ref: ref, className: "px-4 py-2 rounded-md cursor-pointer select-none text-gray-700 hover:bg-gray-100 " + className }, props)));
});
exports.DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";
// Submenu
exports.DropdownMenuSub = DropdownMenuPrimitive.Sub;
exports.DropdownMenuSubTrigger = DropdownMenuPrimitive.SubTrigger;
exports.DropdownMenuSubContent = DropdownMenuPrimitive.SubContent;
// Portal
exports.DropdownMenuPortal = DropdownMenuPrimitive.Portal;
// Radio Group
exports.DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;
// Shortcut (for reference, optional)
exports.DropdownMenuShortcut = function (_a) {
    var className = _a.className, children = _a.children;
    return (React.createElement("span", { className: "ml-auto text-xs text-gray-400 " + className }, children));
};
