/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./image.png"
/*!*******************!*\
  !*** ./image.png ***!
  \*******************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "3398f8eadd424cc675b4.png";

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _loadHome_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./loadHome.js */ \"./src/loadHome.js\");\n/* harmony import */ var _loadMenu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./loadMenu.js */ \"./src/loadMenu.js\");\n/* harmony import */ var _loadAbout_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./loadAbout.js */ \"./src/loadAbout.js\");\n\n\n\n\nconst buttons = document.querySelectorAll(\"nav button\");\nconst content = document.querySelector(\".content\");\nconst tabs = { loadHome: _loadHome_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"], loadMenu: _loadMenu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"], loadAbout: _loadAbout_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"] };\nbuttons.forEach((button) => {\n  button.addEventListener(\"click\", () => {\n    content.textContent = \"\";\n    tabs[button.id]?.();\n  });\n});\n(0,_loadHome_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFxQztBQUNBO0FBQ0U7O0FBRXZDO0FBQ0E7QUFDQSxlQUFlLFFBQVEsZ0VBQVUsaUVBQVc7QUFDNUM7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0gsQ0FBQztBQUNELHdEQUFRIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdHJhdW50LXBhZ2UvLi9zcmMvaW5kZXguanM/MWQyNyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbG9hZEhvbWUgZnJvbSBcIi4vbG9hZEhvbWUuanNcIjtcbmltcG9ydCBsb2FkTWVudSBmcm9tIFwiLi9sb2FkTWVudS5qc1wiO1xuaW1wb3J0IGxvYWRBYm91dCBmcm9tIFwiLi9sb2FkQWJvdXQuanNcIjtcblxuY29uc3QgYnV0dG9ucyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJuYXYgYnV0dG9uXCIpO1xuY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuY29udGVudFwiKTtcbmNvbnN0IHRhYnMgPSB7IGxvYWRIb21lLCBsb2FkTWVudSwgbG9hZEFib3V0IH07XG5idXR0b25zLmZvckVhY2goKGJ1dHRvbikgPT4ge1xuICBidXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgICBjb250ZW50LnRleHRDb250ZW50ID0gXCJcIjtcbiAgICB0YWJzW2J1dHRvbi5pZF0/LigpO1xuICB9KTtcbn0pO1xubG9hZEhvbWUoKTtcbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/loadAbout.js"
/*!**************************!*\
  !*** ./src/loadAbout.js ***!
  \**************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadAbout)\n/* harmony export */ });\n/* harmony import */ var _image_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../image.png */ \"./image.png\");\n\n\nfunction loadAbout() {\n  const homePage = document.createElement(\"div\");\n  homePage.classList.add(\"homePage\");\n  const img = document.createElement(\"img\");\n  img.src = _image_png__WEBPACK_IMPORTED_MODULE_0__;\n  img.classList.add(\"restImg\");\n  homePage.appendChild(img);\n  const description = document.createElement(\"div\");\n  const heading = document.createElement(\"h1\");\n  heading.innerText = \"Our story\";\n  description.appendChild(heading);\n  const para = document.createElement(\"p\");\n  para.innerText =\n    \"At Noa's, we strive to provide the best Vietnamese food in all of Sydney. from Hanoi to Saigon, we serve all kinds of Viet delicacies. Food so good, you'll be back for more.\";\n  description.appendChild(para);\n  homePage.appendChild(description);\n  const content = document.querySelector(\".content\");\n  content.appendChild(homePage);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbG9hZEFib3V0LmpzIiwibWFwcGluZ3MiOiI7Ozs7O0FBQW1DO0FBQ2I7QUFDUDtBQUNmO0FBQ0E7QUFDQTtBQUNBLFlBQVksdUNBQU87QUFDbkI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RyYXVudC1wYWdlLy4vc3JjL2xvYWRBYm91dC5qcz8xMjM2Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCByZXN0SW1nIGZyb20gXCIuLi9pbWFnZS5wbmdcIjtcbmltcG9ydCBcIi4vc3R5bGVzLmNzc1wiO1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gbG9hZEFib3V0KCkge1xuICBjb25zdCBob21lUGFnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGhvbWVQYWdlLmNsYXNzTGlzdC5hZGQoXCJob21lUGFnZVwiKTtcbiAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgaW1nLnNyYyA9IHJlc3RJbWc7XG4gIGltZy5jbGFzc0xpc3QuYWRkKFwicmVzdEltZ1wiKTtcbiAgaG9tZVBhZ2UuYXBwZW5kQ2hpbGQoaW1nKTtcbiAgY29uc3QgZGVzY3JpcHRpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBoZWFkaW5nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICBoZWFkaW5nLmlubmVyVGV4dCA9IFwiT3VyIHN0b3J5XCI7XG4gIGRlc2NyaXB0aW9uLmFwcGVuZENoaWxkKGhlYWRpbmcpO1xuICBjb25zdCBwYXJhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gIHBhcmEuaW5uZXJUZXh0ID1cbiAgICBcIkF0IE5vYSdzLCB3ZSBzdHJpdmUgdG8gcHJvdmlkZSB0aGUgYmVzdCBWaWV0bmFtZXNlIGZvb2QgaW4gYWxsIG9mIFN5ZG5leS4gZnJvbSBIYW5vaSB0byBTYWlnb24sIHdlIHNlcnZlIGFsbCBraW5kcyBvZiBWaWV0IGRlbGljYWNpZXMuIEZvb2Qgc28gZ29vZCwgeW91J2xsIGJlIGJhY2sgZm9yIG1vcmUuXCI7XG4gIGRlc2NyaXB0aW9uLmFwcGVuZENoaWxkKHBhcmEpO1xuICBob21lUGFnZS5hcHBlbmRDaGlsZChkZXNjcmlwdGlvbik7XG4gIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmNvbnRlbnRcIik7XG4gIGNvbnRlbnQuYXBwZW5kQ2hpbGQoaG9tZVBhZ2UpO1xufVxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/loadAbout.js\n\n}");

/***/ },

/***/ "./src/loadHome.js"
/*!*************************!*\
  !*** ./src/loadHome.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _image_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../image.png */ \"./image.png\");\n\n\nfunction loadHome() {\n  const homePage = document.createElement(\"div\");\n  homePage.classList.add(\"homePage\");\n  const img = document.createElement(\"img\");\n  img.src = _image_png__WEBPACK_IMPORTED_MODULE_0__;\n  img.classList.add(\"restImg\");\n  homePage.appendChild(img);\n  const description = document.createElement(\"div\");\n  const heading = document.createElement(\"h1\");\n  heading.innerText = \"An unmatched dining experience.\";\n  description.appendChild(heading);\n  const para = document.createElement(\"p\");\n  para.innerText =\n    \"At Noa's, we strive to provide the best Vietnamese food in all of Sydney. from Hanoi to Saigon, we serve all kinds of Viet delicacies. Food so good, you'll be back for more.\";\n  description.appendChild(para);\n  homePage.appendChild(description);\n  const content = document.querySelector(\".content\");\n  content.appendChild(homePage);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbG9hZEhvbWUuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBbUM7QUFDYjtBQUNQO0FBQ2Y7QUFDQTtBQUNBO0FBQ0EsWUFBWSx1Q0FBTztBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdHJhdW50LXBhZ2UvLi9zcmMvbG9hZEhvbWUuanM/YjJiNiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgcmVzdEltZyBmcm9tIFwiLi4vaW1hZ2UucG5nXCI7XG5pbXBvcnQgXCIuL3N0eWxlcy5jc3NcIjtcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGxvYWRIb21lKCkge1xuICBjb25zdCBob21lUGFnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGhvbWVQYWdlLmNsYXNzTGlzdC5hZGQoXCJob21lUGFnZVwiKTtcbiAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgaW1nLnNyYyA9IHJlc3RJbWc7XG4gIGltZy5jbGFzc0xpc3QuYWRkKFwicmVzdEltZ1wiKTtcbiAgaG9tZVBhZ2UuYXBwZW5kQ2hpbGQoaW1nKTtcbiAgY29uc3QgZGVzY3JpcHRpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBoZWFkaW5nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICBoZWFkaW5nLmlubmVyVGV4dCA9IFwiQW4gdW5tYXRjaGVkIGRpbmluZyBleHBlcmllbmNlLlwiO1xuICBkZXNjcmlwdGlvbi5hcHBlbmRDaGlsZChoZWFkaW5nKTtcbiAgY29uc3QgcGFyYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICBwYXJhLmlubmVyVGV4dCA9XG4gICAgXCJBdCBOb2Encywgd2Ugc3RyaXZlIHRvIHByb3ZpZGUgdGhlIGJlc3QgVmlldG5hbWVzZSBmb29kIGluIGFsbCBvZiBTeWRuZXkuIGZyb20gSGFub2kgdG8gU2FpZ29uLCB3ZSBzZXJ2ZSBhbGwga2luZHMgb2YgVmlldCBkZWxpY2FjaWVzLiBGb29kIHNvIGdvb2QsIHlvdSdsbCBiZSBiYWNrIGZvciBtb3JlLlwiO1xuICBkZXNjcmlwdGlvbi5hcHBlbmRDaGlsZChwYXJhKTtcbiAgaG9tZVBhZ2UuYXBwZW5kQ2hpbGQoZGVzY3JpcHRpb24pO1xuICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5jb250ZW50XCIpO1xuICBjb250ZW50LmFwcGVuZENoaWxkKGhvbWVQYWdlKTtcbn1cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/loadHome.js\n\n}");

/***/ },

/***/ "./src/loadMenu.js"
/*!*************************!*\
  !*** ./src/loadMenu.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadMenu)\n/* harmony export */ });\n/* harmony import */ var _image_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../image.png */ \"./image.png\");\n\n\nfunction loadMenu() {\n  const homePage = document.createElement(\"div\");\n  homePage.classList.add(\"homePage\");\n  const img = document.createElement(\"img\");\n  img.src = _image_png__WEBPACK_IMPORTED_MODULE_0__;\n  img.classList.add(\"restImg\");\n  homePage.appendChild(img);\n  const description = document.createElement(\"div\");\n  const heading = document.createElement(\"h1\");\n  heading.innerText = \"An unmatched dining Menu.\";\n  description.appendChild(heading);\n  const para = document.createElement(\"p\");\n  para.innerText =\n    \"At Noa's, we strive to provide the best Vietnamese food in all of Sydney. from Hanoi to Saigon, we serve all kinds of Viet delicacies. Food so good, you'll be back for more.\";\n  description.appendChild(para);\n  homePage.appendChild(description);\n  const content = document.querySelector(\".content\");\n  content.appendChild(homePage);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbG9hZE1lbnUuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBbUM7QUFDYjtBQUNQO0FBQ2Y7QUFDQTtBQUNBO0FBQ0EsWUFBWSx1Q0FBTztBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdHJhdW50LXBhZ2UvLi9zcmMvbG9hZE1lbnUuanM/YTM1NCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgcmVzdEltZyBmcm9tIFwiLi4vaW1hZ2UucG5nXCI7XG5pbXBvcnQgXCIuL3N0eWxlcy5jc3NcIjtcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGxvYWRNZW51KCkge1xuICBjb25zdCBob21lUGFnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gIGhvbWVQYWdlLmNsYXNzTGlzdC5hZGQoXCJob21lUGFnZVwiKTtcbiAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgaW1nLnNyYyA9IHJlc3RJbWc7XG4gIGltZy5jbGFzc0xpc3QuYWRkKFwicmVzdEltZ1wiKTtcbiAgaG9tZVBhZ2UuYXBwZW5kQ2hpbGQoaW1nKTtcbiAgY29uc3QgZGVzY3JpcHRpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICBjb25zdCBoZWFkaW5nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICBoZWFkaW5nLmlubmVyVGV4dCA9IFwiQW4gdW5tYXRjaGVkIGRpbmluZyBNZW51LlwiO1xuICBkZXNjcmlwdGlvbi5hcHBlbmRDaGlsZChoZWFkaW5nKTtcbiAgY29uc3QgcGFyYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICBwYXJhLmlubmVyVGV4dCA9XG4gICAgXCJBdCBOb2Encywgd2Ugc3RyaXZlIHRvIHByb3ZpZGUgdGhlIGJlc3QgVmlldG5hbWVzZSBmb29kIGluIGFsbCBvZiBTeWRuZXkuIGZyb20gSGFub2kgdG8gU2FpZ29uLCB3ZSBzZXJ2ZSBhbGwga2luZHMgb2YgVmlldCBkZWxpY2FjaWVzLiBGb29kIHNvIGdvb2QsIHlvdSdsbCBiZSBiYWNrIGZvciBtb3JlLlwiO1xuICBkZXNjcmlwdGlvbi5hcHBlbmRDaGlsZChwYXJhKTtcbiAgaG9tZVBhZ2UuYXBwZW5kQ2hpbGQoZGVzY3JpcHRpb24pO1xuICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5jb250ZW50XCIpO1xuICBjb250ZW50LmFwcGVuZENoaWxkKGhvbWVQYWdlKTtcbn1cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/loadMenu.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	let scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
