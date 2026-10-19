var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// <define:aliases>
var init_define_aliases = __esm({
  "<define:aliases>"() {
  }
});

// <define:animLang>
var init_define_animLang = __esm({
  "<define:animLang>"() {
  }
});

// animation-library/node_modules/inputmask/dist/inputmask.min.js
var require_inputmask_min = __commonJS({
  "animation-library/node_modules/inputmask/dist/inputmask.min.js"(exports, module) {
    init_define_aliases();
    init_define_animLang();
    (function webpackUniversalModuleDefinition(root, factory) {
      if (typeof exports === "object" && typeof module === "object")
        module.exports = factory();
      else if (typeof define === "function" && define.amd)
        define([], factory);
      else {
        var a = factory();
        for (var i in a) (typeof exports === "object" ? exports : root)[i] = a[i];
      }
    })(Object(typeof self !== "undefined" ? self : exports), function() {
      return (
        /******/
        (function() {
          "use strict";
          var __webpack_modules__ = [
            ,
            /* 1 */
            /***/
            (function() {
              if (typeof Object.getPrototypeOf !== "function") {
                Object.getPrototypeOf = typeof "test".__proto__ === "object" ? function(object) {
                  return object.__proto__;
                } : function(object) {
                  return object.constructor.prototype;
                };
              }
            }),
            /* 2 */
            /***/
            (function() {
              if (!Array.prototype.includes) {
                Object.defineProperty(Array.prototype, "includes", {
                  value: function(searchElement, fromIndex) {
                    if (this == null) {
                      throw new TypeError('"this" is null or not defined');
                    }
                    const o = Object(this), len = o.length >>> 0;
                    if (len === 0) {
                      return false;
                    }
                    let n = fromIndex | 0, k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);
                    while (k < len) {
                      if (o[k] === searchElement) {
                        return true;
                      }
                      k++;
                    }
                    return false;
                  }
                });
              }
            }),
            /* 3 */
            /***/
            (function() {
              const reduce = Function.bind.call(Function.call, Array.prototype.reduce), isEnumerable = Function.bind.call(Function.call, Object.prototype.propertyIsEnumerable), concat = Function.bind.call(Function.call, Array.prototype.concat), keys = Object.keys;
              if (!Object.entries) {
                Object.entries = function entries(O) {
                  return reduce(keys(O), (e, k) => concat(e, typeof k === "string" && isEnumerable(O, k) ? [[k, O[k]]] : []), []);
                };
              }
            }),
            /* 4 */
            /***/
            (function() {
              if (!String.prototype.includes) {
                String.prototype.includes = function(search, start) {
                  if (typeof start !== "number") {
                    start = 0;
                  }
                  if (start + search.length > this.length) {
                    return false;
                  } else {
                    return this.indexOf(search, start) !== -1;
                  }
                };
              }
            }),
            /* 5 */
            /***/
            (function() {
              if (FormData.Inputmask === void 0) {
                class FormDataPatch extends FormData {
                  constructor(form, submitter) {
                    super(form, submitter);
                    const entries = this.entries();
                    let entry;
                    while ((entry = entries.next()).done === false) {
                      const fieldName = entry.value[0], originalValue = entry.value[1], element = form[fieldName];
                      if (element && element.inputmask !== void 0 && !(originalValue instanceof File)) {
                        this.set(fieldName, element.value);
                      }
                    }
                    return this;
                  }
                }
                FormDataPatch.Inputmask = true;
                FormData = FormDataPatch;
              }
            }),
            /* 6 */
            /***/
            (function(__unused_webpack_module, __unused_webpack_exports, __webpack_require__2) {
              var _inputmask = _interopRequireDefault(__webpack_require__2(7));
              var _positioning = __webpack_require__2(20);
              var _validationTests = __webpack_require__2(22);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              _inputmask.default.extendDefinitions({
                A: {
                  validator: "[A-Za-z\u0410-\u044F\u0401\u0451\xC0-\xFF\xB5]",
                  casing: "upper"
                  // auto uppercasing
                },
                "&": {
                  // alfanumeric uppercasing
                  validator: "[0-9A-Za-z\u0410-\u044F\u0401\u0451\xC0-\xFF\xB5]",
                  casing: "upper"
                },
                "#": {
                  // hexadecimal
                  validator: "[0-9A-Fa-f]",
                  casing: "upper"
                }
              });
              const ipValidatorRegex = /25[0-5]|2[0-4][0-9]|[01][0-9][0-9]/;
              function ipValidator(chrs, maskset, pos, strict, opts) {
                if (pos - 1 > -1 && maskset.buffer[pos - 1] !== ".") {
                  chrs = maskset.buffer[pos - 1] + chrs;
                  if (pos - 2 > -1 && maskset.buffer[pos - 2] !== ".") {
                    chrs = maskset.buffer[pos - 2] + chrs;
                  } else chrs = "0" + chrs;
                } else chrs = "00" + chrs;
                if (opts.greedy && parseInt(chrs) > 255 && ipValidatorRegex.test("00" + chrs.charAt(2))) {
                  const buffer = [...maskset.buffer.slice(0, pos), ".", chrs.charAt(2)];
                  if (buffer.join("").match(/\./g).length < 4) {
                    return {
                      refreshFromBuffer: true,
                      buffer,
                      caret: pos + 2
                    };
                  }
                }
                return ipValidatorRegex.test(chrs);
              }
              _inputmask.default.extendAliases({
                cssunit: {
                  regex: "[+-]?[0-9]+\\.?([0-9]+)?(px|em|rem|ex|%|in|cm|mm|pt|pc)"
                },
                url: {
                  // needs update => https://en.wikipedia.org/wiki/URL
                  regex: "(https?|ftp)://.*",
                  autoUnmask: false,
                  keepStatic: false,
                  tabThrough: true
                },
                ip: {
                  // ip-address mask
                  mask: "i{1,3}.j{1,3}.k{1,3}.l{1,3}",
                  definitions: {
                    i: {
                      validator: ipValidator
                    },
                    j: {
                      validator: ipValidator
                    },
                    k: {
                      validator: ipValidator
                    },
                    l: {
                      validator: ipValidator
                    }
                  },
                  onUnMask: function(maskedValue, unmaskedValue, opts) {
                    return maskedValue;
                  },
                  inputmode: "decimal",
                  substitutes: {
                    ",": "."
                  }
                },
                email: {
                  // https://en.wikipedia.org/wiki/Domain_name#Domain_name_space
                  // https://en.wikipedia.org/wiki/Hostname#Restrictions_on_valid_host_names
                  // should be extended with the toplevel domains at the end
                  mask: function({
                    separator,
                    quantifier
                  }) {
                    let emailMask = "*{1,64}[.*{1,64}][.*{1,64}][.*{1,63}]@-{1,63}.-{1,63}[.-{1,63}][.-{1,63}]", mask = emailMask;
                    if (separator) {
                      for (let i = 0; i < quantifier; i++) {
                        mask += `[${separator}${emailMask}]`;
                      }
                    }
                    return mask;
                  },
                  greedy: false,
                  casing: "lower",
                  separator: null,
                  quantifier: 5,
                  skipOptionalPartCharacter: "",
                  onBeforePaste: function(pastedValue, opts) {
                    pastedValue = pastedValue.toLowerCase();
                    return pastedValue.replace("mailto:", "");
                  },
                  definitions: {
                    "*": {
                      validator: "[0-9\uFF11-\uFF19A-Za-z\u0410-\u044F\u0401\u0451\xC0-\xFF\xB5!#$%&'*+/=?^_`{|}~-]"
                    },
                    "-": {
                      validator: "[0-9A-Za-z-]"
                    }
                  },
                  onUnMask: function(maskedValue, unmaskedValue, opts) {
                    return maskedValue;
                  },
                  inputmode: "email"
                },
                mac: {
                  mask: "##:##:##:##:##:##"
                },
                // https://en.wikipedia.org/wiki/Vehicle_identification_number
                // see issue #1199
                vin: {
                  mask: "V{13}9{4}",
                  definitions: {
                    V: {
                      validator: "[A-HJ-NPR-Za-hj-npr-z\\d]",
                      casing: "upper"
                    }
                  },
                  clearIncomplete: true,
                  autoUnmask: true
                },
                // http://rion.io/2013/09/10/validating-social-security-numbers-through-regular-expressions-2/
                // https://en.wikipedia.org/wiki/Social_Security_number
                ssn: {
                  mask: "999-99-9999",
                  postValidation: function(buffer, pos, c, currentResult, opts, maskset, strict) {
                    const bffr = _validationTests.getMaskTemplate.call(this, true, _positioning.getLastValidPosition.call(this), true, true);
                    return /^(?!219-09-9999|078-05-1120)(?!666|000|9.{2}).{3}-(?!00).{2}-(?!0{4}).{4}$/.test(bffr.join(""));
                  }
                }
              });
            }),
            /* 7 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2["default"] = void 0;
              var _defaults2 = _interopRequireDefault(__webpack_require__2(8));
              var _definitions = _interopRequireDefault(__webpack_require__2(9));
              var _inputmask = _interopRequireDefault(__webpack_require__2(10));
              var _eventruler = __webpack_require__2(15);
              var _window = _interopRequireDefault(__webpack_require__2(11));
              var _inputHandling = __webpack_require__2(16);
              var _mask = __webpack_require__2(23);
              var _maskLexer = __webpack_require__2(24);
              var _positioning = __webpack_require__2(20);
              var _validation = __webpack_require__2(21);
              var _validationTests = __webpack_require__2(22);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const document2 = _window.default.document, dataKey = "_inputmask_opts";
              function Inputmask2(alias, options, internal) {
                if (!(this instanceof Inputmask2)) {
                  return new Inputmask2(alias, options, internal);
                }
                this.dependencyLib = _inputmask.default;
                this.el = void 0;
                this.events = {};
                this.maskset = void 0;
                if (internal !== true) {
                  if (Object.prototype.toString.call(alias) === "[object Object]") {
                    options = alias;
                  } else {
                    options = options || {};
                    if (alias) options.alias = alias;
                  }
                  this.opts = _inputmask.default.extend(true, {}, this.defaults, options);
                  this.noMasksCache = options && options.definitions !== void 0;
                  this.userOptions = options || {};
                  resolveAlias(this.opts.alias, options, this.opts);
                }
                this.refreshValue = false;
                this.undoValue = void 0;
                this.$el = void 0;
                this.skipInputEvent = false;
                this.validationEvent = false;
                this.ignorable = false;
                this.maxLength;
                this.mouseEnter = false;
                this.clicked = 0;
                this.originalPlaceholder = void 0;
                this.isComposing = false;
                this.lastInputEvent = null;
                this.hasAlternator = false;
              }
              Inputmask2.prototype = {
                dataAttribute: "data-inputmask",
                // data attribute prefix used for attribute binding
                // options default
                defaults: _defaults2.default,
                definitions: _definitions.default,
                aliases: {},
                // aliases definitions
                masksCache: {},
                i18n: {},
                get isRTL() {
                  return this.opts.isRTL || this.opts.numericInput;
                },
                mask: function(elems) {
                  const that = this;
                  if (typeof elems === "string") {
                    elems = document2.getElementById(elems) || document2.querySelectorAll(elems);
                  }
                  elems = elems.nodeName ? [elems] : Array.isArray(elems) ? elems : [].slice.call(elems);
                  elems.forEach(function(el, ndx) {
                    const scopedOpts = _inputmask.default.extend(true, {}, that.opts);
                    if (importAttributeOptions(el, scopedOpts, _inputmask.default.extend(true, {}, that.userOptions), that.dataAttribute)) {
                      const maskset = (0, _maskLexer.generateMaskSet)(scopedOpts, that.noMasksCache);
                      if (maskset !== void 0) {
                        if (el.inputmask !== void 0) {
                          el.inputmask.opts.autoUnmask = true;
                          el.inputmask.remove();
                        }
                        el.inputmask = new Inputmask2(void 0, void 0, true);
                        el.inputmask.opts = scopedOpts;
                        el.inputmask.noMasksCache = that.noMasksCache;
                        el.inputmask.userOptions = _inputmask.default.extend(true, {}, that.userOptions);
                        el.inputmask.el = el;
                        el.inputmask.$el = (0, _inputmask.default)(el);
                        el.inputmask.maskset = maskset;
                        _inputmask.default.data(el, dataKey, that.userOptions);
                        _mask.mask.call(el.inputmask);
                      }
                    }
                  });
                  return elems && elems[0] ? elems[0].inputmask || this : this;
                },
                option: function(options, noremask) {
                  if (typeof options === "string") {
                    return this.opts[options];
                  } else if (typeof options === "object") {
                    _inputmask.default.extend(this.userOptions, options);
                    if (this.el && noremask !== true) {
                      this.mask(this.el);
                    }
                    return this;
                  }
                },
                unmaskedvalue: function(value) {
                  this.maskset = this.maskset || (0, _maskLexer.generateMaskSet)(this.opts, this.noMasksCache);
                  if (this.el === void 0 || value !== void 0) {
                    const valueBuffer = (typeof this.opts.onBeforeMask === "function" ? this.opts.onBeforeMask.call(this, value, this.opts) || value : value).split("");
                    _inputHandling.checkVal.call(this, void 0, false, false, valueBuffer);
                    if (typeof this.opts.onBeforeWrite === "function") this.opts.onBeforeWrite.call(this, void 0, _positioning.getBuffer.call(this), 0, this.opts);
                  }
                  return _inputHandling.unmaskedvalue.call(this, this.el);
                },
                remove: function() {
                  if (this.el) {
                    _inputmask.default.data(this.el, dataKey, null);
                    const cv = this.opts.autoUnmask ? (0, _inputHandling.unmaskedvalue)(this.el) : this._valueGet(this.opts.autoUnmask);
                    if (cv !== _positioning.getBufferTemplate.call(this).join("")) this._valueSet(cv, this.opts.autoUnmask);
                    else this._valueSet("");
                    _eventruler.EventRuler.off(this.el);
                    let valueProperty;
                    if (Object.getOwnPropertyDescriptor && Object.getPrototypeOf) {
                      valueProperty = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(this.el), "value");
                      if (valueProperty) {
                        if (this.__valueGet) {
                          Object.defineProperty(this.el, "value", {
                            get: this.__valueGet,
                            set: this.__valueSet,
                            configurable: true
                          });
                        }
                      }
                    } else if (document2.__lookupGetter__ && this.el.__lookupGetter__("value")) {
                      if (this.__valueGet) {
                        this.el.__defineGetter__("value", this.__valueGet);
                        this.el.__defineSetter__("value", this.__valueSet);
                      }
                    }
                    this.el.inputmask = void 0;
                  }
                  return this.el;
                },
                getemptymask: function() {
                  this.maskset = this.maskset || (0, _maskLexer.generateMaskSet)(this.opts, this.noMasksCache);
                  return (this.isRTL ? _positioning.getBufferTemplate.call(this).reverse() : _positioning.getBufferTemplate.call(this)).join("");
                },
                hasMaskedValue: function() {
                  return !this.opts.autoUnmask;
                },
                isComplete: function() {
                  this.maskset = this.maskset || (0, _maskLexer.generateMaskSet)(this.opts, this.noMasksCache);
                  return _validation.isComplete.call(this, _positioning.getBuffer.call(this));
                },
                getmetadata: function() {
                  this.maskset = this.maskset || (0, _maskLexer.generateMaskSet)(this.opts, this.noMasksCache);
                  if (Array.isArray(this.maskset.metadata)) {
                    let maskTarget = _validationTests.getMaskTemplate.call(this, true, 0, false).join("");
                    this.maskset.metadata.forEach(function(mtdt) {
                      if (mtdt.mask === maskTarget) {
                        maskTarget = mtdt;
                        return false;
                      }
                      return true;
                    });
                    return maskTarget;
                  }
                  return this.maskset.metadata;
                },
                isValid: function(value) {
                  this.maskset = this.maskset || (0, _maskLexer.generateMaskSet)(this.opts, this.noMasksCache);
                  if (value) {
                    const valueBuffer = (typeof this.opts.onBeforeMask === "function" ? this.opts.onBeforeMask.call(this, value, this.opts) || value : value).split("");
                    _inputHandling.checkVal.call(this, void 0, true, false, valueBuffer);
                  }
                  const buffer = _inputHandling.clearOptionalTail.call(this, []), isC = _validation.isComplete.call(this, buffer), isc2 = value === (this.isRTL ? buffer.reverse().join("") : buffer.join(""));
                  return isC && (value === void 0 || isc2);
                },
                format: function(value, metadata) {
                  this.maskset = this.maskset || (0, _maskLexer.generateMaskSet)(this.opts, this.noMasksCache);
                  const valueBuffer = (typeof this.opts.onBeforeMask === "function" ? this.opts.onBeforeMask.call(this, value, this.opts) || value : value).split("");
                  _inputHandling.checkVal.call(this, void 0, true, false, valueBuffer);
                  const formattedValue = this.isRTL ? _positioning.getBuffer.call(this).slice().reverse().join("") : _positioning.getBuffer.call(this).join("");
                  return metadata ? {
                    value: formattedValue,
                    metadata: this.getmetadata()
                  } : formattedValue;
                },
                setValue: function(value) {
                  if (this.el) {
                    (0, _inputmask.default)(this.el).trigger("setvalue", [value]);
                  }
                },
                analyseMask: _maskLexer.analyseMask
              };
              function resolveAlias(aliasStr, options, opts) {
                const aliasDefinition = Inputmask2.prototype.aliases[aliasStr];
                if (aliasDefinition) {
                  if (aliasDefinition.alias) resolveAlias(aliasDefinition.alias, void 0, opts);
                  _inputmask.default.extend(true, opts, aliasDefinition);
                  _inputmask.default.extend(true, opts, options);
                  return true;
                } else if (opts.mask === null) {
                  opts.mask = aliasStr;
                }
                return false;
              }
              function importAttributeOptions(npt, opts, userOptions, dataAttribute) {
                function importOption(option, optionData) {
                  const attrOption = dataAttribute === "" ? option : dataAttribute + "-" + option;
                  optionData = optionData !== void 0 ? optionData : npt.getAttribute(attrOption);
                  if (optionData !== null) {
                    if (typeof optionData === "string") {
                      if (option.startsWith("on")) {
                        optionData = _window.default[optionData];
                      } else if (optionData === "false") optionData = false;
                      else if (optionData === "true") optionData = true;
                      else if (option === "mask") optionData = optionData.replace(/\\\\/g, "\\");
                    }
                    userOptions[option] = optionData;
                  }
                }
                if (opts.importDataAttributes === true) {
                  let attrOptions = npt.getAttribute(dataAttribute), option, dataoptions, optionData, p;
                  if (attrOptions && attrOptions !== "") {
                    attrOptions = attrOptions.replace(/'/g, '"');
                    dataoptions = JSON.parse("{" + attrOptions + "}");
                  }
                  if (dataoptions) {
                    optionData = void 0;
                    for (p in dataoptions) {
                      if (p.toLowerCase() === "alias") {
                        optionData = dataoptions[p];
                        break;
                      }
                    }
                  }
                  importOption("alias", optionData);
                  if (userOptions.alias) {
                    resolveAlias(userOptions.alias, userOptions, opts);
                  }
                  for (option in opts) {
                    if (dataoptions) {
                      optionData = void 0;
                      for (p in dataoptions) {
                        if (p.toLowerCase() === option.toLowerCase()) {
                          optionData = dataoptions[p];
                          break;
                        }
                      }
                    }
                    importOption(option, optionData);
                  }
                }
                _inputmask.default.extend(true, opts, userOptions);
                if (npt.dir === "rtl" || opts.rightAlign) {
                  npt.style.textAlign = "right";
                }
                if (npt.dir === "rtl" || opts.numericInput) {
                  npt.dir = "ltr";
                  npt.removeAttribute("dir");
                  opts.isRTL = true;
                }
                return Object.keys(userOptions).length;
              }
              Inputmask2.extendDefaults = function(options) {
                _inputmask.default.extend(true, Inputmask2.prototype.defaults, options);
              };
              Inputmask2.extendDefinitions = function(definition) {
                _inputmask.default.extend(true, Inputmask2.prototype.definitions, definition);
              };
              Inputmask2.extendAliases = function(alias) {
                _inputmask.default.extend(true, Inputmask2.prototype.aliases, alias);
              };
              Inputmask2.format = function(value, options, metadata) {
                return Inputmask2(options).format(value, metadata);
              };
              Inputmask2.unmask = function(value, options) {
                return Inputmask2(options).unmaskedvalue(value);
              };
              Inputmask2.isValid = function(value, options) {
                return Inputmask2(options).isValid(value);
              };
              Inputmask2.remove = function(elems) {
                if (typeof elems === "string") {
                  elems = document2.getElementById(elems) || document2.querySelectorAll(elems);
                }
                elems = elems.nodeName ? [elems] : elems;
                for (let i = 0; i < elems.length; i++) {
                  if (elems[i].inputmask) elems[i].inputmask.remove();
                }
              };
              Inputmask2.setValue = function(elems, value) {
                if (typeof elems === "string") {
                  elems = document2.getElementById(elems) || document2.querySelectorAll(elems);
                }
                elems = elems.nodeName ? [elems] : elems;
                elems.forEach(function(el) {
                  if (el.inputmask) el.inputmask.setValue(value);
                  else (0, _inputmask.default)(el).trigger("setvalue", [value]);
                });
              };
              Inputmask2.dependencyLib = _inputmask.default;
              _window.default.Inputmask = Inputmask2;
              var _default = exports2["default"] = Inputmask2;
            }),
            /* 8 */
            /***/
            (function(__unused_webpack_module, exports2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2["default"] = void 0;
              var _default = exports2["default"] = {
                _maxTestPos: 500,
                placeholder: "_",
                optionalmarker: ["[", "]"],
                quantifiermarker: ["{", "}"],
                groupmarker: ["(", ")"],
                alternatormarker: "|",
                escapeChar: "\\",
                mask: null,
                // needs tobe null instead of undefined as the extend method does not consider props with the undefined value
                regex: null,
                // regular expression as a mask
                oncomplete: () => {
                },
                // executes when the mask is complete
                onincomplete: () => {
                },
                // executes when the mask is incomplete and focus is lost
                oncleared: () => {
                },
                // executes when the mask is cleared
                repeat: 0,
                // repetitions of the mask: * ~ forever, otherwise specify an integer
                greedy: false,
                // true: allocated buffer for the mask and repetitions - false: allocate only if needed
                autoUnmask: false,
                // automatically unmask when retrieving the value with $.fn.val or value if the browser supports __lookupGetter__ or getOwnPropertyDescriptor
                removeMaskOnSubmit: false,
                // remove the mask before submitting the form.
                clearMaskOnLostFocus: true,
                insertMode: true,
                // insert the input or overwrite the input
                insertModeVisual: true,
                // show selected caret when insertmode = false
                clearIncomplete: false,
                // clear the incomplete input on blur
                alias: null,
                onKeyDown: () => {
                },
                // callback to implement autocomplete on certain keys for example. args => event, buffer, caretPos, opts
                onBeforeMask: null,
                // executes before masking the initial value to allow preprocessing of the initial value.	args => initialValue, opts => return processedValue
                onBeforePaste: function(pastedValue, opts) {
                  return typeof opts.onBeforeMask === "function" ? opts.onBeforeMask.call(this, pastedValue, opts) : pastedValue;
                },
                // executes before masking the pasted value to allow preprocessing of the pasted value.	args => pastedValue, opts => return processedValue
                onBeforeWrite: null,
                // executes before writing to the masked element. args => event, opts
                onUnMask: null,
                // executes after unmasking to allow postprocessing of the unmaskedvalue.	args => maskedValue, unmaskedValue, opts
                outputMask: null,
                // mask to apply when unmasking
                showMaskOnFocus: true,
                // show the mask-placeholder when the input has focus
                showMaskOnHover: true,
                // show the mask-placeholder when hovering the empty input
                onKeyValidation: () => {
                },
                // executes on every key-press with the result of isValid. Params: key, result, opts
                skipOptionalPartCharacter: " ",
                // a character which can be used to skip an optional part of a mask
                numericInput: false,
                // numericInput input direction style (input shifts to the left while holding the caret position)
                rightAlign: false,
                // align to the right
                undoOnEscape: true,
                // pressing escape reverts the value to the value before focus
                // numeric basic properties
                radixPoint: "",
                // ".", // | ","
                _radixDance: false,
                // dance around the radixPoint
                groupSeparator: "",
                // ",", // | "."
                // numeric basic properties
                keepStatic: null,
                // try to keep the mask static while typing. Decisions to alter the mask will be posponed if possible
                positionCaretOnTab: true,
                // when enabled the caret position is set after the latest valid position on TAB
                tabThrough: false,
                // allows for tabbing through the different parts of the masked field
                supportsInputType: ["text", "tel", "url", "password", "search"],
                // list with the supported input types
                isComplete: null,
                // override for isComplete - args => buffer, opts - return true || false
                preValidation: null,
                // hook to preValidate the input.  Usefull for validating regardless the definition.	args => buffer, pos, char, isSelection, opts, maskset, caretPos, strict => return true/false/command object
                postValidation: null,
                // hook to postValidate the result from isValid.	Usefull for validating the entry as a whole.	args => buffer, pos, c, currentResult, opts, maskset, strict, fromCheckval, fromAlternate => return true/false/json
                staticDefinitionSymbol: void 0,
                // specify a definitionSymbol for static content, used to make matches for alternators
                jitMasking: false,
                // just in time masking ~ only mask while typing, can n (number), true or false
                nullable: true,
                // return nothing instead of the buffertemplate when the user hasn't entered anything.
                inputEventOnly: false,
                // dev option - testing inputfallback behavior
                noValuePatching: false,
                // disable value property patching
                positionCaretOnClick: "lvp",
                // none, lvp (based on the last valid position (default), radixFocus (position caret to radixpoint on initial click), select (select the whole input), ignore (ignore the click and continue the mask)
                casing: null,
                // mask-level casing. Options: null, "upper", "lower" or "title" or "follow" or callback args => elem, test, pos, validPositions return charValue
                inputmode: "text",
                // specify the inputmode
                importDataAttributes: true,
                // import data-inputmask attributes
                shiftPositions: true,
                // shift position of the mask entries on entry and deletion.
                usePrototypeDefinitions: true,
                // use the default defined definitions from the prototype
                validationEventTimeOut: 3e3,
                // Time to show validation error on form submit
                substitutes: {}
                // define character substitutes
              };
            }),
            /* 9 */
            /***/
            (function(__unused_webpack_module, exports2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2["default"] = void 0;
              var _default = exports2["default"] = {
                9: {
                  validator: "\\p{N}",
                  definitionSymbol: "*"
                },
                a: {
                  validator: "\\p{L}",
                  definitionSymbol: "*"
                },
                "*": {
                  validator: "[\\p{L}\\p{N}]"
                }
              };
            }),
            /* 10 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2["default"] = void 0;
              var _window = _interopRequireDefault(__webpack_require__2(11));
              var _data = _interopRequireDefault(__webpack_require__2(12));
              var _events = __webpack_require__2(13);
              var _extend = _interopRequireDefault(__webpack_require__2(14));
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const document2 = _window.default.document;
              function DependencyLib(elem) {
                if (elem instanceof DependencyLib) {
                  return elem;
                }
                if (!(this instanceof DependencyLib)) {
                  return new DependencyLib(elem);
                }
                if (elem !== void 0 && elem !== null && elem !== _window.default) {
                  this[0] = elem.nodeName ? elem : elem[0] !== void 0 && elem[0].nodeName ? elem[0] : document2.querySelector(elem);
                  if (this[0] !== void 0 && this[0] !== null) {
                    (0, _data.default)(this[0], "events", (0, _data.default)(this[0], "events") || {});
                  }
                }
              }
              DependencyLib.prototype = {
                on: _events.on,
                off: _events.off,
                trigger: _events.trigger
              };
              DependencyLib.extend = _extend.default;
              DependencyLib.data = _data.default;
              DependencyLib.Event = _events.Event;
              var _default = exports2["default"] = DependencyLib;
            }),
            /* 11 */
            /***/
            (function(__unused_webpack_module, exports2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2["default"] = void 0;
              const canUseDOM = !!(typeof window !== "undefined" && window.document && window.document.createElement);
              var _default = exports2["default"] = canUseDOM ? window : {};
            }),
            /* 12 */
            /***/
            (function(__unused_webpack_module, exports2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2["default"] = _default;
              function _default(owner, key, value) {
                if (value === void 0) {
                  return owner.__data ? owner.__data[key] : null;
                } else {
                  owner.__data = owner.__data || {};
                  owner.__data[key] = value;
                }
              }
            }),
            /* 13 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.Event = void 0;
              exports2.off = off;
              exports2.on = on;
              exports2.trigger = trigger;
              var _window = _interopRequireDefault(__webpack_require__2(11));
              var _data = _interopRequireDefault(__webpack_require__2(12));
              var _extend = _interopRequireDefault(__webpack_require__2(14));
              var _inputmask = _interopRequireDefault(__webpack_require__2(10));
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const document2 = _window.default.document;
              function isValidElement(elem) {
                return elem instanceof Element && (0, _data.default)(elem, "events");
              }
              let Evnt = exports2.Event = void 0;
              if (typeof _window.default.CustomEvent === "function") {
                exports2.Event = Evnt = _window.default.CustomEvent;
              } else if (_window.default.Event && document2 && document2.createEvent) {
                exports2.Event = Evnt = function(event, params) {
                  params = params || {
                    bubbles: false,
                    cancelable: false,
                    composed: true,
                    detail: void 0
                  };
                  const evt = document2.createEvent("CustomEvent");
                  evt.initCustomEvent(event, params.bubbles, params.cancelable, params.detail);
                  return evt;
                };
                Evnt.prototype = _window.default.Event.prototype;
              } else if (typeof Event !== "undefined") {
                exports2.Event = Evnt = Event;
              }
              function on(events, handler) {
                if (!this[0] || !isValidElement(this[0])) {
                  return this;
                }
                const elem = this[0], eventRegistry = (0, _data.default)(elem, "events"), addEvent = (ev, namespace) => {
                  if (elem.addEventListener) {
                    elem.addEventListener(ev, handler, false);
                  } else if (elem.attachEvent) {
                    elem.attachEvent(`on${ev}`, handler);
                  }
                  eventRegistry[ev] = eventRegistry[ev] || {};
                  eventRegistry[ev][namespace] = eventRegistry[ev][namespace] || [];
                  eventRegistry[ev][namespace].push(handler);
                };
                events.split(" ").forEach((event) => {
                  const [ev, namespace = "global"] = event.split(".");
                  addEvent(ev, namespace);
                });
                return this;
              }
              function off(events, handler) {
                let eventRegistry, elem;
                function removeEvent(ev, namespace, handler2) {
                  if (ev in eventRegistry === true) {
                    if (elem.removeEventListener) {
                      elem.removeEventListener(ev, handler2, false);
                    } else if (elem.detachEvent) {
                      elem.detachEvent(`on${ev}`, handler2);
                    }
                    if (namespace === "global") {
                      for (const nmsp in eventRegistry[ev]) {
                        eventRegistry[ev][nmsp].splice(eventRegistry[ev][nmsp].indexOf(handler2), 1);
                      }
                    } else {
                      eventRegistry[ev][namespace].splice(eventRegistry[ev][namespace].indexOf(handler2), 1);
                    }
                  }
                }
                function resolveNamespace(ev, namespace) {
                  const evts = [];
                  let hndx, hndL;
                  if (ev.length > 0) {
                    const namespaces = namespace ? [namespace] : Object.keys(eventRegistry[ev]);
                    for (let nsi = 0; nsi < namespaces.length; nsi++) {
                      namespace = namespaces[nsi];
                      if (handler === void 0) {
                        for (hndx = 0, hndL = eventRegistry[ev][namespace]?.length || 0; hndx < hndL; hndx++) {
                          evts.push({
                            ev,
                            namespace,
                            handler: eventRegistry[ev][namespace][hndx]
                          });
                        }
                      } else {
                        evts.push({
                          ev,
                          namespace,
                          handler
                        });
                      }
                    }
                  } else if (namespace.length > 0) {
                    for (const evNdx in eventRegistry) {
                      if (eventRegistry[evNdx][namespace]) {
                        if (handler === void 0) {
                          for (hndx = 0, hndL = eventRegistry[evNdx][namespace].length; hndx < hndL; hndx++) {
                            evts.push({
                              ev: evNdx,
                              namespace,
                              handler: eventRegistry[evNdx][namespace][hndx]
                            });
                          }
                        } else {
                          evts.push({
                            ev: evNdx,
                            namespace,
                            handler
                          });
                        }
                      }
                    }
                  }
                  return evts;
                }
                if (isValidElement(this[0])) {
                  eventRegistry = (0, _data.default)(this[0], "events");
                  elem = this[0];
                  events = events || Object.keys(eventRegistry).join(" ");
                  if (events !== "") {
                    events.split(" ").forEach((event) => {
                      const [ev, namespace] = event.split(".");
                      resolveNamespace(ev, namespace).forEach(({
                        ev: ev1,
                        handler: handler1,
                        namespace: namespace1
                      }) => {
                        removeEvent(ev1, namespace1, handler1);
                      });
                    });
                  }
                }
                return this;
              }
              function trigger(events) {
                if (isValidElement(this[0])) {
                  const eventRegistry = (0, _data.default)(this[0], "events"), elem = this[0], _events = typeof events === "string" ? events.split(" ") : [events.type];
                  for (let endx = 0; endx < _events.length; endx++) {
                    const nsEvent = _events[endx].split("."), ev = nsEvent[0], namespace = nsEvent[1] || "global";
                    if (document2 !== void 0) {
                      let evnt;
                      const params = {
                        bubbles: true,
                        cancelable: true,
                        composed: true,
                        detail: arguments[1]
                      };
                      if (document2.createEvent) {
                        try {
                          switch (ev) {
                            case "input":
                              params.inputType = "insertText";
                              evnt = new InputEvent(ev, params);
                              break;
                            default:
                              evnt = new CustomEvent(ev, params);
                          }
                        } catch (e) {
                          evnt = document2.createEvent("CustomEvent");
                          evnt.initCustomEvent(ev, params.bubbles, params.cancelable, params.detail);
                        }
                        if (events.type) (0, _extend.default)(evnt, events);
                        elem.dispatchEvent(evnt);
                      } else {
                        evnt = document2.createEventObject();
                        evnt.eventType = ev;
                        evnt.detail = arguments[1];
                        if (events.type) (0, _extend.default)(evnt, events);
                        elem.fireEvent("on" + evnt.eventType, evnt);
                      }
                    } else if (eventRegistry[ev] !== void 0) {
                      arguments[0] = arguments[0].type ? arguments[0] : _inputmask.default.Event(arguments[0]);
                      arguments[0].detail = arguments.slice(1);
                      const registry = eventRegistry[ev], handlers = namespace === "global" ? Object.values(registry).flat() : registry[namespace];
                      handlers.forEach((handler) => handler.apply(elem, arguments));
                    }
                  }
                }
                return this;
              }
            }),
            /* 14 */
            /***/
            (function(__unused_webpack_module, exports2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2["default"] = extend;
              function extend() {
                let options, name, src, copy, copyIsArray, clone, target = arguments[0] || {}, i = 1, length = arguments.length, deep = false;
                if (typeof target === "boolean") {
                  deep = target;
                  target = arguments[i] || {};
                  i++;
                }
                if (typeof target !== "object" && typeof target !== "function") {
                  target = {};
                }
                for (; i < length; i++) {
                  if ((options = arguments[i]) != null) {
                    for (name in options) {
                      src = target[name];
                      copy = options[name];
                      if (target === copy) {
                        continue;
                      }
                      if (deep && copy && (Object.prototype.toString.call(copy) === "[object Object]" || (copyIsArray = Array.isArray(copy)))) {
                        if (copyIsArray) {
                          copyIsArray = false;
                          clone = src && Array.isArray(src) ? src : [];
                        } else {
                          clone = src && Object.prototype.toString.call(src) === "[object Object]" ? src : {};
                        }
                        target[name] = extend(deep, clone, copy);
                      } else if (copy !== void 0) {
                        target[name] = copy;
                      }
                    }
                  }
                }
                return target;
              }
            }),
            /* 15 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.EventRuler = void 0;
              var _inputHandling = __webpack_require__2(16);
              var _inputmask = _interopRequireDefault(__webpack_require__2(7));
              var _keycode = __webpack_require__2(19);
              var _positioning = __webpack_require__2(20);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const EventRuler = exports2.EventRuler = {
                on: function(input, eventName, eventHandler) {
                  const $ = input.inputmask.dependencyLib;
                  let ev = function(e) {
                    if (e.originalEvent) {
                      e = e.originalEvent || e;
                      arguments[0] = e;
                    }
                    const that = this, inputmask = that.inputmask, opts = inputmask ? inputmask.opts : void 0;
                    let args;
                    if (inputmask === void 0 && this.nodeName !== "FORM") {
                      const imOpts = $.data(that, "_inputmask_opts");
                      $(that).off();
                      if (imOpts) {
                        new _inputmask.default(imOpts).mask(that);
                      }
                    } else if (!["submit", "reset", "setvalue"].includes(e.type) && this.nodeName !== "FORM" && (that.disabled || that.readOnly && !(e.type === "keydown" && e.ctrlKey && e.key === _keycode.keys.c || opts.tabThrough === false && e.key === _keycode.keys.Tab))) {
                      e.preventDefault();
                    } else {
                      switch (e.type) {
                        case "input":
                          if (inputmask.skipInputEvent === true) {
                            inputmask.skipInputEvent = false;
                            return e.preventDefault();
                          }
                          inputmask.lastInputEvent = {
                            time: Date.now(),
                            data: e.data
                          };
                          break;
                        case "keydown":
                          if (inputmask.lastInputEvent && Date.now() - inputmask.lastInputEvent.time < 10 && inputmask.lastInputEvent.data === e.key) {
                            return false;
                          }
                          break;
                        case "click":
                        case "focus":
                          if (inputmask.validationEvent) {
                            inputmask.validationEvent = false;
                            input.blur();
                            (0, _inputHandling.HandleNativePlaceholder)(input, (inputmask.isRTL ? _positioning.getBufferTemplate.call(inputmask).slice().reverse() : _positioning.getBufferTemplate.call(inputmask)).join(""));
                            setTimeout(function() {
                              input.focus();
                            }, opts.validationEventTimeOut);
                            return false;
                          }
                          args = arguments;
                          setTimeout(function() {
                            if (!input.inputmask) {
                              return;
                            }
                            eventHandler.apply(that, args);
                          }, 0);
                          return;
                      }
                      const returnVal = eventHandler.apply(that, arguments);
                      if (returnVal === false) {
                        e.preventDefault();
                        e.stopPropagation();
                      }
                      return returnVal;
                    }
                  };
                  eventName = `${eventName}.inputmask`;
                  if (["submit.inputmask", "reset.inputmask"].includes(eventName)) {
                    ev = ev.bind(input);
                    if (input.form !== null) $(input.form).on(eventName, ev);
                  } else {
                    $(input).on(eventName, ev);
                  }
                },
                off: function(input, event) {
                  if (input.inputmask) {
                    const $ = input.inputmask.dependencyLib;
                    $(input).off(event || ".inputmask");
                  }
                }
              };
            }),
            /* 16 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.HandleNativePlaceholder = HandleNativePlaceholder;
              exports2.applyInputValue = applyInputValue;
              exports2.checkVal = checkVal;
              exports2.clearOptionalTail = clearOptionalTail;
              exports2.unmaskedvalue = unmaskedvalue;
              exports2.writeBuffer = writeBuffer;
              var _environment = __webpack_require__2(17);
              var _eventhandlers = __webpack_require__2(18);
              var _inputmask = _interopRequireDefault(__webpack_require__2(7));
              var _keycode = __webpack_require__2(19);
              var _positioning = __webpack_require__2(20);
              var _validation = __webpack_require__2(21);
              var _validationTests = __webpack_require__2(22);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              function applyInputValue(input, value, initialEvent, strict) {
                const inputmask = input ? input.inputmask : this, opts = inputmask.opts;
                input.inputmask.refreshValue = false;
                if (strict !== true && typeof opts.onBeforeMask === "function") value = opts.onBeforeMask.call(inputmask, value, opts) || value;
                value = (value || "").toString().split("");
                checkVal(input, true, false, value, initialEvent);
                inputmask.undoValue = inputmask._valueGet(true);
                if ((opts.clearMaskOnLostFocus || opts.clearIncomplete) && input.inputmask._valueGet() === _positioning.getBufferTemplate.call(inputmask).join("") && _positioning.getLastValidPosition.call(inputmask) === -1) {
                  input.inputmask._valueSet("");
                }
              }
              function clearOptionalTail(buffer) {
                const inputmask = this;
                buffer.length = 0;
                let template = _validationTests.getMaskTemplate.call(inputmask, true, 0, true, void 0, true), lmnt;
                while ((lmnt = template.shift()) !== void 0) buffer.push(lmnt);
                return buffer;
              }
              function checkVal(input, writeOut, strict, nptvl, initiatingEvent) {
                const inputmask = input ? input.inputmask : this, maskset = inputmask.maskset, opts = inputmask.opts, $ = inputmask.dependencyLib;
                let inputValue = nptvl.slice(), charCodes = "", initialNdx = -1, result, skipOptionalPartCharacter = opts.skipOptionalPartCharacter;
                opts.skipOptionalPartCharacter = "";
                function isTemplateMatch(ndx, charCodes2) {
                  let targetTemplate = _validationTests.getMaskTemplate.call(inputmask, true, 0).slice(ndx, _positioning.seekNext.call(inputmask, ndx, false, false)).join("").replace(/'/g, ""), charCodeNdx = targetTemplate.indexOf(charCodes2);
                  while (charCodeNdx > 0 && targetTemplate[charCodeNdx - 1] === " ") charCodeNdx--;
                  const match = charCodeNdx === 0 && !_positioning.isMask.call(inputmask, ndx) && (_validationTests.getTest.call(inputmask, ndx).match.nativeDef === charCodes2.charAt(0) || _validationTests.getTest.call(inputmask, ndx).match.static === true && _validationTests.getTest.call(inputmask, ndx).match.nativeDef === "'" + charCodes2.charAt(0) || _validationTests.getTest.call(inputmask, ndx).match.nativeDef === " " && (_validationTests.getTest.call(inputmask, ndx + 1).match.nativeDef === charCodes2.charAt(0) || _validationTests.getTest.call(inputmask, ndx + 1).match.static === true && _validationTests.getTest.call(inputmask, ndx + 1).match.nativeDef === "'" + charCodes2.charAt(0)));
                  if (!match && charCodeNdx > 0 && !_positioning.isMask.call(inputmask, ndx, false, true)) {
                    const nextPos = _positioning.seekNext.call(inputmask, ndx);
                    if (inputmask.caretPos.begin < nextPos) {
                      inputmask.caretPos = {
                        begin: nextPos
                      };
                    }
                  }
                  return match;
                }
                _positioning.resetMaskSet.call(inputmask, false);
                inputmask.clicked = 0;
                initialNdx = opts.radixPoint ? _positioning.determineNewCaretPosition.call(inputmask, {
                  begin: 0,
                  end: 0
                }, false, opts.__financeInput === false ? "radixFocus" : void 0).begin : 0;
                maskset.p = initialNdx;
                inputmask.caretPos = {
                  begin: initialNdx
                };
                let staticMatches = [], prevCaretPos = inputmask.caretPos;
                inputValue.forEach(function(charCode, ndx) {
                  if (charCode !== void 0) {
                    const keypress = new $.Event("_checkval");
                    keypress.key = charCode;
                    charCodes += charCode;
                    const lvp = _positioning.getLastValidPosition.call(inputmask, void 0, true);
                    if (!isTemplateMatch(initialNdx, charCodes)) {
                      result = _eventhandlers.EventHandlers.keypressEvent.call(inputmask, keypress, true, false, strict, inputmask.caretPos.begin);
                      if (result) {
                        initialNdx = inputmask.caretPos.begin + 1;
                        charCodes = "";
                      }
                    } else {
                      result = _validationTests.getTest.call(inputmask, ndx).match.static === true ? _eventhandlers.EventHandlers.keypressEvent.call(inputmask, keypress, true, false, strict, lvp + 1) : false;
                    }
                    if (result) {
                      if (result.pos !== void 0 && maskset.validPositions[result.pos] && maskset.validPositions[result.pos].match.static === true && maskset.validPositions[result.pos].alternation === void 0) {
                        staticMatches.push(result.pos);
                        if (!inputmask.isRTL) {
                          result.forwardPosition = result.pos + 1;
                        }
                      }
                      writeBuffer.call(inputmask, void 0, _positioning.getBuffer.call(inputmask), result.forwardPosition, keypress, false);
                      inputmask.caretPos = {
                        begin: result.forwardPosition,
                        end: result.forwardPosition
                      };
                      prevCaretPos = inputmask.caretPos;
                    } else {
                      if (maskset.validPositions[ndx] === void 0 && inputValue[ndx] === _validationTests.getPlaceholder.call(inputmask, ndx) && _positioning.isMask.call(inputmask, ndx, true)) {
                        inputmask.caretPos.begin++;
                      } else inputmask.caretPos = prevCaretPos;
                    }
                  }
                });
                if (staticMatches.length > 0) {
                  let sndx, validPos, nextValid = _positioning.seekNext.call(inputmask, -1, void 0, false);
                  if (!_validation.isComplete.call(inputmask, _positioning.getBuffer.call(inputmask)) && staticMatches.length <= nextValid || _validation.isComplete.call(inputmask, _positioning.getBuffer.call(inputmask)) && staticMatches.length > 0 && staticMatches.length !== nextValid && staticMatches[0] === 0) {
                    let nextSndx = nextValid;
                    while ((sndx = staticMatches.shift()) !== void 0) {
                      if (sndx < nextSndx) {
                        const keypress = new $.Event("_checkval");
                        validPos = maskset.validPositions[sndx];
                        validPos.generatedInput = true;
                        keypress.key = validPos.input;
                        result = _eventhandlers.EventHandlers.keypressEvent.call(inputmask, keypress, true, false, strict, nextSndx);
                        if (result && result.pos !== void 0 && result.pos !== sndx && maskset.validPositions[result.pos] && maskset.validPositions[result.pos].match.static === true) {
                          staticMatches.push(result.pos);
                        } else if (!result) break;
                        nextSndx++;
                      }
                    }
                  } else {
                    while (sndx = staticMatches.pop()) {
                      validPos = maskset.validPositions[sndx];
                      if (validPos && maskset.validPositions[sndx + 1] === void 0) {
                        delete maskset.validPositions[sndx];
                      }
                    }
                  }
                }
                if (writeOut) {
                  writeBuffer.call(inputmask, input, _positioning.getBuffer.call(inputmask), result ? result.forwardPosition : inputmask.caretPos.begin, initiatingEvent || new $.Event("checkval"), initiatingEvent && (initiatingEvent.type === "input" && inputmask.undoValue !== _positioning.getBuffer.call(inputmask).join("") || initiatingEvent.type === "paste"));
                }
                opts.skipOptionalPartCharacter = skipOptionalPartCharacter;
              }
              function HandleNativePlaceholder(npt, value) {
                const inputmask = npt ? npt.inputmask : this;
                if (_environment.ie) {
                  if (npt.inputmask._valueGet() !== value && (npt.placeholder !== value || npt.placeholder === "")) {
                    let buffer = _positioning.getBuffer.call(inputmask).slice(), nptValue = npt.inputmask._valueGet();
                    if (nptValue !== value) {
                      const lvp = _positioning.getLastValidPosition.call(inputmask);
                      if (lvp === -1 && nptValue === _positioning.getBufferTemplate.call(inputmask).join("")) {
                        buffer = [];
                      } else if (lvp !== -1) {
                        clearOptionalTail.call(inputmask, buffer);
                      }
                      writeBuffer(npt, buffer);
                    }
                  }
                } else if (npt.placeholder !== value) {
                  npt.placeholder = value;
                  if (npt.placeholder === "") npt.removeAttribute("placeholder");
                }
              }
              function unmaskedvalue(input) {
                const inputmask = input ? input.inputmask : this, opts = inputmask.opts, maskset = inputmask.maskset;
                if (input) {
                  if (input.inputmask === void 0) {
                    return input.value;
                  }
                  if (input.inputmask && input.inputmask.refreshValue) {
                    applyInputValue(input, input.inputmask._valueGet(true));
                  }
                }
                const umValue = [], vps = maskset.validPositions;
                for (let pndx = 0, vpl = vps.length; pndx < vpl; pndx++) {
                  if (vps[pndx] && vps[pndx].match && (vps[pndx].match.static != true || opts.keepStatic !== true && Array.isArray(maskset.metadata) && vps[pndx].generatedInput !== true)) {
                    umValue.push(vps[pndx].input);
                  }
                }
                let unmaskedValue = umValue.length === 0 ? "" : (inputmask.isRTL ? umValue.reverse() : umValue).join("");
                if (typeof opts.onUnMask === "function") {
                  const bufferValue = (inputmask.isRTL ? _positioning.getBuffer.call(inputmask).slice().reverse() : _positioning.getBuffer.call(inputmask)).join("");
                  unmaskedValue = opts.onUnMask.call(inputmask, bufferValue, unmaskedValue, opts);
                }
                if (opts.outputMask && unmaskedValue.length > 0) {
                  return _inputmask.default.format(unmaskedValue, {
                    ...opts,
                    mask: opts.outputMask,
                    alias: null
                  });
                }
                return unmaskedValue;
              }
              function writeBuffer(input, buffer, caretPos, event, triggerEvents) {
                const inputmask = input ? input.inputmask : this, opts = inputmask.opts, $ = inputmask.dependencyLib;
                if (event && typeof opts.onBeforeWrite === "function") {
                  const result = opts.onBeforeWrite.call(inputmask, event, buffer, caretPos, opts);
                  if (result) {
                    if (result.refreshFromBuffer) {
                      const refresh = result.refreshFromBuffer;
                      _validation.refreshFromBuffer.call(inputmask, refresh === true ? refresh : refresh.start, refresh.end, result.buffer || buffer);
                      buffer = _positioning.getBuffer.call(inputmask, true);
                    }
                    if (caretPos !== void 0) caretPos = result.caret !== void 0 ? result.caret : caretPos;
                  }
                }
                if (input !== void 0) {
                  input.inputmask._valueSet(buffer.join(""));
                  if (caretPos !== void 0 && (event === void 0 || event.type !== "blur")) {
                    _positioning.caret.call(inputmask, input, caretPos, void 0, void 0, event !== void 0 && event.type === "keydown" && (event.key === _keycode.keys.Delete || event.key === _keycode.keys.Backspace));
                  }
                  input.inputmask.writeBufferHook === void 0 || input.inputmask.writeBufferHook(caretPos);
                  if (triggerEvents === true) {
                    const $input = $(input), nptVal = input.inputmask._valueGet();
                    input.inputmask.skipInputEvent = true;
                    $input.trigger("input");
                    setTimeout(function() {
                      if (nptVal === _positioning.getBufferTemplate.call(inputmask).join("")) {
                        $input.trigger("cleared");
                      } else if (_validation.isComplete.call(inputmask, buffer) === true) {
                        $input.trigger("complete");
                      }
                    }, 0);
                  }
                }
              }
            }),
            /* 17 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.mobile = exports2.iphone = exports2.ie = void 0;
              var _window = _interopRequireDefault(__webpack_require__2(11));
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const ua = _window.default.navigator && _window.default.navigator.userAgent || "", ie = exports2.ie = ua.indexOf("MSIE ") > 0 || ua.indexOf("Trident/") > 0, mobile = exports2.mobile = !!(navigator.userAgentData?.mobile ?? ((matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints) && innerWidth <= 1024 || /Mobi|Android|iPhone/i.test(ua))), iphone = exports2.iphone = /iphone/i.test(ua);
            }),
            /* 18 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.EventHandlers = void 0;
              var _environment = __webpack_require__2(17);
              var _window = _interopRequireDefault(__webpack_require__2(11));
              var _inputHandling = __webpack_require__2(16);
              var _keycode = __webpack_require__2(19);
              var _positioning = __webpack_require__2(20);
              var _validation = __webpack_require__2(21);
              var _validationTests = __webpack_require__2(22);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const EventHandlers = exports2.EventHandlers = {
                keyEvent: function(e, checkval, writeOut, strict, ndx) {
                  const inputmask = this.inputmask, opts = inputmask.opts, $ = inputmask.dependencyLib, maskset = inputmask.maskset, input = this, $input = $(input), c = e.key, pos = _positioning.caret.call(inputmask, input), kdResult = opts.onKeyDown.call(this, e, _positioning.getBuffer.call(inputmask), pos, opts);
                  if (kdResult !== void 0) return kdResult;
                  if (c === _keycode.keys.Backspace || c === _keycode.keys.Delete || _environment.iphone && c === _keycode.keys.BACKSPACE_SAFARI || e.ctrlKey && c === _keycode.keys.x && !("oncut" in input)) {
                    e.preventDefault();
                    _validation.handleRemove.call(inputmask, input, c, pos);
                    (0, _inputHandling.writeBuffer)(input, _positioning.getBuffer.call(inputmask, true), maskset.p, e, input.inputmask._valueGet() !== _positioning.getBuffer.call(inputmask).join(""));
                  } else if (c === _keycode.keys.End || c === _keycode.keys.PageDown) {
                    e.preventDefault();
                    const caretPos = _positioning.seekNext.call(inputmask, _positioning.getLastValidPosition.call(inputmask));
                    _positioning.caret.call(inputmask, input, e.shiftKey ? pos.begin : caretPos, caretPos, true);
                  } else if (c === _keycode.keys.Home && !e.shiftKey || c === _keycode.keys.PageUp) {
                    e.preventDefault();
                    _positioning.caret.call(inputmask, input, 0, e.shiftKey ? pos.begin : 0, true);
                  } else if ((opts.undoOnEscape && c === _keycode.keys.Escape || // eslint-disable-next-line no-constant-binary-expression -- TODO: revisit, ctrl+z undo branch is disabled via `false &&`, see #762
                  false) && e.altKey !== true) {
                    (0, _inputHandling.checkVal)(input, true, false, inputmask.undoValue.split(""));
                    $input.trigger("click");
                  } else if (c === _keycode.keys.Insert && !(e.shiftKey || e.ctrlKey) && inputmask.userOptions.insertMode === void 0) {
                    if (!_validation.isSelection.call(inputmask, pos)) {
                      opts.insertMode = !opts.insertMode;
                      _positioning.caret.call(inputmask, input, pos.begin, pos.begin);
                    } else opts.insertMode = !opts.insertMode;
                  } else if (opts.tabThrough === true && c === _keycode.keys.Tab) {
                    if (e.shiftKey === true) {
                      pos.end = _positioning.seekPrevious.call(inputmask, pos.end, true);
                      if (_validationTests.getTest.call(inputmask, pos.end - 1).match.static === true) {
                        pos.end--;
                      }
                      pos.begin = _positioning.seekPrevious.call(inputmask, pos.end, true);
                      if (pos.begin >= 0 && pos.end > 0) {
                        e.preventDefault();
                        _positioning.caret.call(inputmask, input, pos.begin, pos.end);
                      }
                    } else {
                      pos.begin = _positioning.seekNext.call(inputmask, pos.begin, true);
                      pos.end = _positioning.seekNext.call(inputmask, pos.begin, true);
                      if (pos.end < maskset.maskLength) pos.end--;
                      if (pos.begin <= maskset.maskLength) {
                        e.preventDefault();
                        _positioning.caret.call(inputmask, input, pos.begin, pos.end);
                      }
                    }
                  } else if (!e.shiftKey) {
                    if (opts.insertModeVisual && opts.insertMode === false) {
                      if (c === _keycode.keys.ArrowRight) {
                        setTimeout(function() {
                          const caretPos = _positioning.caret.call(inputmask, input);
                          _positioning.caret.call(inputmask, input, caretPos.begin);
                        }, 0);
                      } else if (c === _keycode.keys.ArrowLeft) {
                        setTimeout(function() {
                          const caretPos = {
                            begin: _positioning.translatePosition.call(inputmask, input.inputmask.caretPos.begin),
                            end: _positioning.translatePosition.call(inputmask, input.inputmask.caretPos.end)
                          };
                          if (inputmask.isRTL) {
                            _positioning.caret.call(inputmask, input, caretPos.begin + (caretPos.begin === maskset.maskLength ? 0 : 1));
                          } else {
                            _positioning.caret.call(inputmask, input, caretPos.begin - (caretPos.begin === 0 ? 0 : 1));
                          }
                        }, 0);
                      }
                    } else {
                      inputmask.keyEventHook === void 0 || inputmask.keyEventHook(e);
                    }
                  }
                  inputmask.isComposing = c === _keycode.keys.Process || c === _keycode.keys.Unidentified;
                  inputmask.ignorable = c === void 0 || c.length > 1;
                  return EventHandlers.keypressEvent.call(inputmask, e, checkval, writeOut, strict, ndx);
                },
                keypressEvent: function(e, checkval, writeOut, strict, ndx) {
                  const inputmask = this.inputmask || this, opts = inputmask.opts, $ = inputmask.dependencyLib, maskset = inputmask.maskset, input = inputmask.el, $input = $(input);
                  let c = e.key;
                  if (checkval !== true && !(e.ctrlKey && e.altKey && !inputmask.ignorable) && (e.ctrlKey || e.metaKey || inputmask.ignorable)) {
                    if (c === _keycode.keys.Enter) {
                      if (inputmask.undoValue !== inputmask._valueGet(true)) {
                        inputmask.undoValue = inputmask._valueGet(true);
                        setTimeout(function() {
                          $input.trigger("change");
                        }, 0);
                      }
                    }
                  } else if (c) {
                    let pos = checkval ? {
                      begin: ndx,
                      end: ndx
                    } : _positioning.caret.call(inputmask, input), forwardPosition;
                    if (!checkval) c = opts.substitutes[c] || c;
                    maskset.writeOutBuffer = true;
                    const valResult = _validation.isValid.call(inputmask, pos, c, strict, void 0, void 0, void 0, checkval);
                    if (valResult !== false) {
                      _positioning.resetMaskSet.call(inputmask, true);
                      forwardPosition = valResult.caret !== void 0 ? valResult.caret : _positioning.seekNext.call(inputmask, valResult.pos.begin ? valResult.pos.begin : valResult.pos);
                      maskset.p = forwardPosition;
                    }
                    forwardPosition = opts.numericInput && valResult.caret === void 0 ? _positioning.seekPrevious.call(inputmask, forwardPosition) : forwardPosition;
                    if (writeOut !== false) {
                      setTimeout(function() {
                        opts.onKeyValidation.call(input, c, valResult);
                      }, 0);
                      if (maskset.writeOutBuffer && valResult !== false) {
                        const buffer = _positioning.getBuffer.call(inputmask);
                        (0, _inputHandling.writeBuffer)(input, buffer, forwardPosition, e, checkval !== true);
                      }
                    }
                    e.preventDefault();
                    if (checkval) {
                      if (valResult !== false) valResult.forwardPosition = forwardPosition;
                      return valResult;
                    }
                  }
                },
                pasteEvent: async function(e) {
                  function handlePaste(inputmask2, input2, inputValue2, pastedValue2, onBeforePaste) {
                    let caretPos = _positioning.caret.call(inputmask2, input2, void 0, void 0, true), valueBeforeCaret = inputValue2.substr(0, caretPos.begin), valueAfterCaret = inputValue2.substr(caretPos.end, inputValue2.length);
                    if (valueBeforeCaret == (inputmask2.isRTL ? _positioning.getBufferTemplate.call(inputmask2).slice().reverse() : _positioning.getBufferTemplate.call(inputmask2)).slice(0, caretPos.begin).join("")) valueBeforeCaret = "";
                    if (valueAfterCaret == (inputmask2.isRTL ? _positioning.getBufferTemplate.call(inputmask2).slice().reverse() : _positioning.getBufferTemplate.call(inputmask2)).slice(caretPos.end).join("")) valueAfterCaret = "";
                    pastedValue2 = valueBeforeCaret + pastedValue2 + valueAfterCaret;
                    if (inputmask2.isRTL && opts.numericInput !== true) {
                      pastedValue2 = pastedValue2.split("");
                      for (const c of _positioning.getBufferTemplate.call(inputmask2)) {
                        if (pastedValue2[0] === c) pastedValue2.shift();
                      }
                      pastedValue2 = pastedValue2.reverse().join("");
                    }
                    let pasteValue = pastedValue2;
                    if (typeof onBeforePaste === "function") {
                      pasteValue = onBeforePaste.call(inputmask2, pasteValue, opts);
                      if (pasteValue === false) {
                        return false;
                      }
                      if (!pasteValue) {
                        pasteValue = inputValue2;
                      }
                    }
                    (0, _inputHandling.checkVal)(input2, true, false, pasteValue.toString().split(""), e);
                  }
                  const input = this, inputmask = this.inputmask, opts = inputmask.opts;
                  let inputValue = inputmask._valueGet(true), pastedValue;
                  inputmask.skipInputEvent = true;
                  if (e.clipboardData && e.clipboardData.getData) {
                    pastedValue = e.clipboardData.getData("text/plain");
                  } else if (_window.default.clipboardData && _window.default.clipboardData.getData) {
                    pastedValue = _window.default.clipboardData.getData("Text");
                  }
                  handlePaste(inputmask, input, inputValue, pastedValue, opts.onBeforePaste);
                  e.preventDefault();
                },
                inputFallBackEvent: function(e) {
                  const inputmask = this.inputmask, opts = inputmask.opts, $ = inputmask.dependencyLib;
                  function analyseChanges(inputValue2, buffer2, caretPos2) {
                    let frontPart = inputValue2.substr(0, caretPos2.begin).split(""), backPart = inputValue2.substr(caretPos2.begin).split(""), frontBufferPart = buffer2.substr(0, caretPos2.begin).split(""), backBufferPart = buffer2.substr(caretPos2.begin).split(""), fpl = frontPart.length >= frontBufferPart.length ? frontPart.length : frontBufferPart.length, bpl = backPart.length >= backBufferPart.length ? backPart.length : backBufferPart.length, bl, i, action = "", data = [], marker = "~", placeholder;
                    while (frontPart.length < fpl) frontPart.push(marker);
                    while (frontBufferPart.length < fpl) frontBufferPart.push(marker);
                    while (backPart.length < bpl) backPart.unshift(marker);
                    while (backBufferPart.length < bpl) backBufferPart.unshift(marker);
                    const newBuffer = frontPart.concat(backPart), oldBuffer = frontBufferPart.concat(backBufferPart);
                    for (i = 0, bl = newBuffer.length; i < bl; i++) {
                      placeholder = _validationTests.getPlaceholder.call(inputmask, _positioning.translatePosition.call(inputmask, i));
                      switch (action) {
                        case "insertText":
                          if (oldBuffer[i - 1] === newBuffer[i] && caretPos2.begin == newBuffer.length - 1) {
                            data.push(newBuffer[i]);
                          }
                          i = bl;
                          break;
                        case "insertReplacementText":
                          if (newBuffer[i] === marker) {
                            caretPos2.end++;
                          } else {
                            i = bl;
                          }
                          break;
                        case "deleteContentBackward":
                          if (newBuffer[i] === marker) {
                            caretPos2.end++;
                          } else {
                            i = bl;
                          }
                          break;
                        default:
                          if (newBuffer[i] !== oldBuffer[i]) {
                            if ((newBuffer[i + 1] === marker || newBuffer[i + 1] === placeholder || newBuffer[i + 1] === void 0) && (oldBuffer[i] === placeholder && oldBuffer[i + 1] === marker || oldBuffer[i] === marker)) {
                              action = "insertText";
                              data.push(newBuffer[i]);
                              caretPos2.begin--;
                              caretPos2.end--;
                            } else if (oldBuffer[i + 1] === marker && oldBuffer[i] === newBuffer[i + 1]) {
                              action = "insertText";
                              data.push(newBuffer[i]);
                              caretPos2.begin--;
                              caretPos2.end--;
                            } else if (newBuffer[i] !== placeholder && newBuffer[i] !== marker && (newBuffer[i + 1] === marker || oldBuffer[i] !== newBuffer[i] && oldBuffer[i + 1] === newBuffer[i + 1])) {
                              action = "insertReplacementText";
                              data.push(newBuffer[i]);
                              caretPos2.begin--;
                            } else if (newBuffer[i] === marker) {
                              action = "deleteContentBackward";
                              if (_positioning.isMask.call(inputmask, _positioning.translatePosition.call(inputmask, i), true) || oldBuffer[i] === opts.radixPoint) caretPos2.end++;
                            } else {
                              i = bl;
                            }
                          }
                          break;
                      }
                    }
                    return {
                      action,
                      data,
                      caret: caretPos2
                    };
                  }
                  let input = this, inputValue = input.inputmask._valueGet(true), buffer = (inputmask.isRTL ? _positioning.getBuffer.call(inputmask).slice().reverse() : _positioning.getBuffer.call(inputmask)).join(""), caretPos = _positioning.caret.call(inputmask, input, void 0, void 0, true), changes;
                  if (buffer !== inputValue) {
                    changes = analyseChanges(inputValue, buffer, caretPos);
                    if (input.getRootNode().activeElement !== input) {
                      input.focus();
                    }
                    (0, _inputHandling.writeBuffer)(input, _positioning.getBuffer.call(inputmask));
                    _positioning.caret.call(inputmask, input, caretPos.begin, caretPos.end, true);
                    if (!_environment.mobile && inputmask.skipNextInsert && e.inputType === "insertText" && changes.action === "insertText" && inputmask.isComposing) {
                      return false;
                    }
                    if (e.inputType === "insertCompositionText" && changes.action === "insertText" && inputmask.isComposing) {
                      inputmask.skipNextInsert = true;
                    } else {
                      inputmask.skipNextInsert = false;
                    }
                    switch (changes.action) {
                      case "insertText":
                      case "insertReplacementText":
                        changes.data.forEach(function(entry, ndx) {
                          const keypress = new $.Event("keypress");
                          keypress.key = entry;
                          inputmask.ignorable = false;
                          EventHandlers.keypressEvent.call(input, keypress);
                        });
                        setTimeout(function() {
                          inputmask.$el.trigger("keyup");
                        }, 0);
                        break;
                      case "deleteContentBackward":
                        var keydown = new $.Event("keydown");
                        keydown.key = _keycode.keys.Backspace;
                        EventHandlers.keyEvent.call(input, keydown);
                        break;
                      default:
                        (0, _inputHandling.applyInputValue)(input, inputValue, e);
                        _positioning.caret.call(inputmask, input, caretPos.begin, caretPos.end, true);
                        break;
                    }
                    e.preventDefault();
                  }
                },
                setValueEvent: function(e) {
                  const inputmask = this.inputmask, $ = inputmask.dependencyLib;
                  let input = this, value = e && e.detail ? e.detail[0] : arguments[1];
                  if (value === void 0) {
                    value = input.inputmask._valueGet(true);
                  }
                  (0, _inputHandling.applyInputValue)(input, value, new $.Event("input"), (e && e.detail ? e.detail[0] : arguments[1]) !== void 0);
                  if (e.detail && e.detail[1] !== void 0 || arguments[2] !== void 0) {
                    _positioning.caret.call(inputmask, input, e.detail ? e.detail[1] : arguments[2]);
                  }
                },
                focusEvent: function(e) {
                  const inputmask = this.inputmask, opts = inputmask.opts, input = this, nptValue = inputmask && inputmask._valueGet();
                  if (opts.showMaskOnFocus) {
                    if (nptValue !== _positioning.getBuffer.call(inputmask).join("")) {
                      (0, _inputHandling.writeBuffer)(input, _positioning.getBuffer.call(inputmask), _positioning.seekNext.call(inputmask, _positioning.getLastValidPosition.call(inputmask)));
                    }
                  }
                  if (opts.positionCaretOnTab === true && inputmask.mouseEnter === false && (!_validation.isComplete.call(inputmask, _positioning.getBuffer.call(inputmask)) || _positioning.getLastValidPosition.call(inputmask) === -1)) {
                    EventHandlers.clickEvent.apply(input, [e, true]);
                  }
                  inputmask.undoValue = inputmask && inputmask._valueGet(true);
                },
                invalidEvent: function(e) {
                  this.inputmask.validationEvent = true;
                },
                mouseleaveEvent: function() {
                  const inputmask = this.inputmask, opts = inputmask.opts, input = this;
                  inputmask.mouseEnter = false;
                  if (opts.clearMaskOnLostFocus && input.getRootNode().activeElement !== input) {
                    (0, _inputHandling.HandleNativePlaceholder)(input, inputmask.originalPlaceholder);
                  }
                },
                clickEvent: function(e, tabbed) {
                  const inputmask = this.inputmask;
                  inputmask.clicked++;
                  const input = this;
                  if (input.getRootNode().activeElement === input) {
                    const newCaretPosition = _positioning.determineNewCaretPosition.call(inputmask, _positioning.caret.call(inputmask, input), tabbed);
                    if (newCaretPosition !== void 0) {
                      _positioning.caret.call(inputmask, input, newCaretPosition);
                    }
                  }
                },
                cutEvent: function(e) {
                  const inputmask = this.inputmask, maskset = inputmask.maskset, input = this, pos = _positioning.caret.call(inputmask, input), clipData = inputmask.isRTL ? _positioning.getBuffer.call(inputmask).slice(pos.end, pos.begin) : _positioning.getBuffer.call(inputmask).slice(pos.begin, pos.end), clipDataText = inputmask.isRTL ? clipData.reverse().join("") : clipData.join("");
                  if (_window.default.navigator && _window.default.navigator.clipboard) _window.default.navigator.clipboard.writeText(clipDataText);
                  else if (_window.default.clipboardData && _window.default.clipboardData.getData) {
                    _window.default.clipboardData.setData("Text", clipDataText);
                  }
                  _validation.handleRemove.call(inputmask, input, _keycode.keys.Delete, pos);
                  (0, _inputHandling.writeBuffer)(input, _positioning.getBuffer.call(inputmask), maskset.p, e, inputmask.undoValue !== inputmask._valueGet(true));
                },
                blurEvent: function(e) {
                  const inputmask = this.inputmask, opts = inputmask.opts, $ = inputmask.dependencyLib;
                  inputmask.clicked = 0;
                  const $input = $(this), input = this;
                  if (input.inputmask) {
                    (0, _inputHandling.HandleNativePlaceholder)(input, inputmask.originalPlaceholder);
                    let nptValue = input.inputmask._valueGet(), buffer = _positioning.getBuffer.call(inputmask).slice();
                    if (nptValue !== "") {
                      if (opts.clearMaskOnLostFocus) {
                        if (_positioning.getLastValidPosition.call(inputmask) === -1 && nptValue === _positioning.getBufferTemplate.call(inputmask).join("")) {
                          buffer = [];
                        } else {
                          _inputHandling.clearOptionalTail.call(inputmask, buffer);
                        }
                      }
                      if (_validation.isComplete.call(inputmask, buffer) === false) {
                        setTimeout(function() {
                          $input.trigger("incomplete");
                        }, 0);
                        if (opts.clearIncomplete) {
                          _positioning.resetMaskSet.call(inputmask, false);
                          if (opts.clearMaskOnLostFocus) {
                            buffer = [];
                          } else {
                            buffer = _positioning.getBufferTemplate.call(inputmask).slice();
                          }
                        }
                      }
                      (0, _inputHandling.writeBuffer)(input, buffer, void 0, e);
                    }
                    nptValue = inputmask._valueGet(true);
                    if (inputmask.undoValue !== nptValue) {
                      const bufferTemplateStr = (inputmask.isRTL ? _positioning.getBufferTemplate.call(inputmask).slice().reverse() : _positioning.getBufferTemplate.call(inputmask)).join("");
                      if (nptValue !== "" || inputmask.undoValue !== bufferTemplateStr || inputmask.undoValue === bufferTemplateStr && inputmask.maskset.validPositions.length > 0) {
                        inputmask.undoValue = nptValue;
                        $input.trigger("change");
                      }
                    }
                  }
                },
                mouseenterEvent: function() {
                  const inputmask = this.inputmask, {
                    showMaskOnHover
                  } = inputmask.opts, input = this;
                  inputmask.mouseEnter = true;
                  if (input.getRootNode().activeElement !== input) {
                    const bufferTemplate = (inputmask.isRTL ? _positioning.getBufferTemplate.call(inputmask).slice().reverse() : _positioning.getBufferTemplate.call(inputmask)).join("");
                    if (showMaskOnHover) {
                      (0, _inputHandling.HandleNativePlaceholder)(input, bufferTemplate);
                    }
                  }
                },
                submitEvent: function() {
                  const inputmask = this.inputmask, opts = inputmask.opts;
                  if (inputmask.undoValue !== inputmask._valueGet(true)) {
                    inputmask.$el.trigger("change");
                  }
                  if (
                    /* opts.clearMaskOnLostFocus && */
                    _positioning.getLastValidPosition.call(inputmask) === -1 && inputmask._valueGet && inputmask._valueGet() === _positioning.getBufferTemplate.call(inputmask).join("")
                  ) {
                    inputmask._valueSet("");
                  }
                  if (opts.clearIncomplete && _validation.isComplete.call(inputmask, _positioning.getBuffer.call(inputmask)) === false) {
                    inputmask._valueSet("");
                  }
                  if (opts.removeMaskOnSubmit) {
                    inputmask._valueSet(inputmask.unmaskedvalue(), true);
                    setTimeout(function() {
                      (0, _inputHandling.writeBuffer)(inputmask.el, _positioning.getBuffer.call(inputmask));
                    }, 0);
                  }
                },
                resetEvent: function() {
                  const inputmask = this.inputmask;
                  inputmask.refreshValue = true;
                  setTimeout(function() {
                    (0, _inputHandling.applyInputValue)(inputmask.el, inputmask._valueGet(true));
                  }, 0);
                }
              };
            }),
            /* 19 */
            /***/
            (function(__unused_webpack_module, exports2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.keys = exports2.keyCode = void 0;
              exports2.toKey = toKey;
              exports2.toKeyCode = toKeyCode;
              const ignorables = {
                Alt: 18,
                AltGraph: 18,
                ArrowDown: 40,
                ArrowLeft: 37,
                ArrowRight: 39,
                ArrowUp: 38,
                Backspace: 8,
                CapsLock: 20,
                Control: 17,
                ContextMenu: 93,
                Dead: 221,
                Delete: 46,
                End: 35,
                Escape: 27,
                F1: 112,
                F2: 113,
                F3: 114,
                F4: 115,
                F5: 116,
                F6: 117,
                F7: 118,
                F8: 119,
                F9: 120,
                F10: 121,
                F11: 122,
                F12: 123,
                Home: 36,
                Insert: 45,
                NumLock: 144,
                PageDown: 34,
                PageUp: 33,
                Pause: 19,
                PrintScreen: 44,
                Process: 229,
                Shift: 16,
                ScrollLock: 145,
                Tab: 9,
                Unidentified: 229
              }, keyCode = exports2.keyCode = {
                c: 67,
                x: 88,
                z: 90,
                BACKSPACE_SAFARI: 127,
                Enter: 13,
                Meta_LEFT: 91,
                Meta_RIGHT: 92,
                Space: 32,
                ...ignorables
              }, keyCodeRev = Object.entries(keyCode).reduce((acc, [key, value]) => (
                // eslint-disable-next-line no-sequences
                (acc[value] = acc[value] === void 0 ? key : acc[value], acc)
              ), {}), keys = exports2.keys = Object.entries(keyCode).reduce(
                // eslint-disable-next-line no-sequences
                (acc, [key, value]) => (acc[key] = key === "Space" ? " " : key, acc),
                {}
              );
              function toKey(keyCode2, shiftKey) {
                return keyCodeRev[keyCode2] || (shiftKey ? String.fromCharCode(keyCode2) : String.fromCharCode(keyCode2).toLowerCase());
              }
              function toKeyCode(key) {
                return keyCode[key];
              }
            }),
            /* 20 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.caret = caret;
              exports2.determineLastRequiredPosition = determineLastRequiredPosition;
              exports2.determineNewCaretPosition = determineNewCaretPosition;
              exports2.getBuffer = getBuffer;
              exports2.getBufferTemplate = getBufferTemplate;
              exports2.getLastValidPosition = getLastValidPosition;
              exports2.isMask = isMask;
              exports2.resetMaskSet = resetMaskSet;
              exports2.seekNext = seekNext;
              exports2.seekPrevious = seekPrevious;
              exports2.translatePosition = translatePosition;
              var _window = _interopRequireDefault(__webpack_require__2(11));
              var _validation = __webpack_require__2(21);
              var _validationTests = __webpack_require__2(22);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              function caret(input, begin, end, notranslate, isDelete) {
                const inputmask = this, opts = this.opts;
                let range;
                if (begin !== void 0) {
                  if (Array.isArray(begin)) {
                    end = inputmask.isRTL ? begin[0] : begin[1];
                    begin = inputmask.isRTL ? begin[1] : begin[0];
                  }
                  if (begin.begin !== void 0) {
                    end = inputmask.isRTL ? begin.begin : begin.end;
                    begin = inputmask.isRTL ? begin.end : begin.begin;
                  }
                  if (typeof begin === "number") {
                    begin = notranslate ? begin : translatePosition.call(inputmask, begin);
                    end = notranslate ? end : translatePosition.call(inputmask, end);
                    end = typeof end === "number" ? end : begin;
                    const scrollCalc = parseInt(((input.ownerDocument.defaultView || _window.default).getComputedStyle ? (input.ownerDocument.defaultView || _window.default).getComputedStyle(input, null) : input.currentStyle).fontSize) * end;
                    input.scrollLeft = scrollCalc > input.scrollWidth ? scrollCalc : 0;
                    input.inputmask.caretPos = {
                      begin,
                      end
                    };
                    if (opts.insertModeVisual && opts.insertMode === false && begin === end) {
                      if (!isDelete) {
                        end++;
                      }
                    }
                    if (input === input.getRootNode().activeElement) {
                      if ("setSelectionRange" in input) {
                        input.setSelectionRange(begin, end);
                      } else if (_window.default.getSelection) {
                        range = document.createRange();
                        if (input.firstChild === void 0 || input.firstChild === null) {
                          const textNode = document.createTextNode("");
                          input.appendChild(textNode);
                        }
                        range.setStart(input.firstChild, begin < input.inputmask._valueGet().length ? begin : input.inputmask._valueGet().length);
                        range.setEnd(input.firstChild, end < input.inputmask._valueGet().length ? end : input.inputmask._valueGet().length);
                        range.collapse(true);
                        const sel = _window.default.getSelection();
                        sel.removeAllRanges();
                        sel.addRange(range);
                      } else if (input.createTextRange) {
                        range = input.createTextRange();
                        range.collapse(true);
                        range.moveEnd("character", end);
                        range.moveStart("character", begin);
                        range.select();
                      }
                      input.inputmask.caretHook === void 0 || input.inputmask.caretHook.call(inputmask, {
                        begin,
                        end
                      });
                    }
                  }
                } else {
                  if ("selectionStart" in input && "selectionEnd" in input) {
                    begin = input.selectionStart;
                    end = input.selectionEnd;
                  } else if (_window.default.getSelection) {
                    range = _window.default.getSelection().getRangeAt(0);
                    if (range.commonAncestorContainer.parentNode === input || range.commonAncestorContainer === input) {
                      begin = range.startOffset;
                      end = range.endOffset;
                    }
                  } else if (document.selection && document.selection.createRange) {
                    range = document.selection.createRange();
                    begin = 0 - range.duplicate().moveStart("character", -input.inputmask._valueGet().length);
                    end = begin + range.text.length;
                  }
                  return {
                    begin: notranslate ? begin : translatePosition.call(inputmask, begin),
                    end: notranslate ? end : translatePosition.call(inputmask, end)
                  };
                }
              }
              function determineLastRequiredPosition(returnDefinition) {
                const inputmask = this, {
                  maskset,
                  dependencyLib: $
                } = inputmask, lvp = getLastValidPosition.call(inputmask), positions = {}, lvTest = maskset.validPositions[lvp], buffer = _validationTests.getMaskTemplate.call(inputmask, true, getLastValidPosition.call(inputmask), true, true);
                let bl = buffer.length, pos, ndxIntlzr = lvTest !== void 0 ? lvTest.locator.slice() : void 0, testPos;
                for (pos = lvp + 1; pos < buffer.length; pos++) {
                  testPos = _validationTests.getTestTemplate.call(inputmask, pos, ndxIntlzr, pos - 1);
                  ndxIntlzr = testPos.locator.slice();
                  positions[pos] = $.extend(true, {}, testPos);
                }
                const lvTestAlt = lvTest && lvTest.alternation !== void 0 ? lvTest.locator[lvTest.alternation] : void 0;
                for (pos = bl - 1; pos > lvp; pos--) {
                  testPos = positions[pos];
                  if ((testPos.match.optionality || testPos.match.optionalQuantifier && testPos.match.newBlockMarker || lvTestAlt && (lvTestAlt !== positions[pos].locator[lvTest.alternation] && testPos.match.static !== true || testPos.match.static === true && testPos.locator[lvTest.alternation] && _validation.checkAlternationMatch.call(inputmask, testPos.locator[lvTest.alternation].toString().split(","), lvTestAlt.toString().split(",")) && _validationTests.getTests.call(inputmask, pos)[0].def !== "")) && buffer[pos] === _validationTests.getPlaceholder.call(inputmask, pos, testPos.match)) {
                    bl--;
                    if (testPos.match.optionality) {
                      let prevPos = pos;
                      while (prevPos > 0) {
                        const test = _validationTests.getTest.call(inputmask, prevPos);
                        if (test.match.newBlockMarker === "master" || test.match.newBlockMarker === true) {
                          break;
                        }
                        prevPos--;
                      }
                      if (maskset.validPositions[prevPos] !== void 0) {
                        break;
                      }
                    }
                  } else {
                    break;
                  }
                }
                if (pos === lvp) {
                  bl = pos;
                }
                return returnDefinition ? {
                  l: bl,
                  def: positions[bl] ? positions[bl].match : void 0
                } : bl;
              }
              function determineNewCaretPosition(selectedCaret, tabbed, positionCaretOnClick) {
                const inputmask = this, {
                  maskset,
                  opts
                } = inputmask;
                let clickPosition, lvclickPosition, lastPosition;
                function doRadixFocus(clickPos) {
                  if (opts.radixPoint !== "" && opts.digits !== 0) {
                    const vps = maskset.validPositions;
                    if (vps[clickPos] === void 0 || vps[clickPos].input === void 0) {
                      if (clickPos < seekNext.call(inputmask, -1)) return true;
                      const radixPos = getBuffer.call(inputmask).indexOf(opts.radixPoint);
                      if (radixPos !== -1) {
                        for (const vp in vps) {
                          const pos = Number(vp);
                          if (radixPos < pos && vps[vp].input !== _validationTests.getPlaceholder.call(inputmask, pos)) {
                            return false;
                          }
                        }
                        return true;
                      }
                    }
                  }
                  return false;
                }
                if (tabbed) {
                  if (inputmask.isRTL) {
                    selectedCaret.end = selectedCaret.begin;
                  } else {
                    selectedCaret.begin = selectedCaret.end;
                  }
                }
                if (selectedCaret.begin === selectedCaret.end) {
                  positionCaretOnClick = positionCaretOnClick || opts.positionCaretOnClick;
                  switch (positionCaretOnClick) {
                    case "none":
                      break;
                    case "select":
                      selectedCaret = {
                        begin: 0,
                        end: getBuffer.call(inputmask).length
                      };
                      break;
                    case "ignore":
                      selectedCaret.end = selectedCaret.begin = seekNext.call(inputmask, getLastValidPosition.call(inputmask));
                      break;
                    case "radixFocus":
                      if (inputmask.clicked > 1 && maskset.validPositions.length === 0) break;
                      if (doRadixFocus(selectedCaret.begin)) {
                        const radixPos = getBuffer.call(inputmask).join("").indexOf(opts.radixPoint);
                        selectedCaret.end = selectedCaret.begin = opts.numericInput ? seekNext.call(inputmask, radixPos) : radixPos;
                        break;
                      }
                    // fallback to lvp
                    // eslint-disable-next-line no-fallthrough
                    default:
                      clickPosition = selectedCaret.begin;
                      lvclickPosition = getLastValidPosition.call(inputmask, clickPosition, true);
                      lastPosition = seekNext.call(inputmask, lvclickPosition === -1 && !isMask.call(inputmask, 0) ? -1 : lvclickPosition);
                      if (clickPosition <= lastPosition) {
                        selectedCaret.end = selectedCaret.begin = !isMask.call(inputmask, clickPosition, false, true) ? seekNext.call(inputmask, clickPosition) : clickPosition;
                      } else {
                        const lvp = maskset.validPositions[lvclickPosition], tt = _validationTests.getTestTemplate.call(inputmask, lastPosition, lvp ? lvp.match.locator : void 0, lvp), placeholder = _validationTests.getPlaceholder.call(inputmask, lastPosition, tt.match);
                        if (placeholder !== "" && getBuffer.call(inputmask)[lastPosition] !== placeholder && tt.match.optionalQuantifier !== true && tt.match.newBlockMarker !== true || !isMask.call(inputmask, lastPosition, opts.keepStatic, true) && tt.match.def === placeholder) {
                          const newPos = seekNext.call(inputmask, lastPosition);
                          if (clickPosition >= newPos || clickPosition === lastPosition) {
                            lastPosition = newPos;
                          }
                        }
                        selectedCaret.end = selectedCaret.begin = lastPosition;
                      }
                  }
                  return selectedCaret;
                }
              }
              function getBuffer(noCache) {
                const inputmask = this, {
                  maskset
                } = inputmask;
                if (maskset.buffer === void 0 || noCache === true) {
                  maskset.buffer = _validationTests.getMaskTemplate.call(inputmask, true, getLastValidPosition.call(inputmask), true);
                  if (maskset._buffer === void 0) maskset._buffer = maskset.buffer.slice();
                }
                return maskset.buffer;
              }
              function getBufferTemplate() {
                const inputmask = this, maskset = this.maskset;
                if (maskset._buffer === void 0) {
                  maskset._buffer = _validationTests.getMaskTemplate.call(inputmask, false, 1);
                  if (maskset.buffer === void 0) maskset.buffer = maskset._buffer.slice();
                }
                return maskset._buffer;
              }
              function getLastValidPosition(closestTo, strict, validPositions) {
                const maskset = this.maskset;
                let before = -1, after = -1;
                const valids = validPositions || maskset.validPositions;
                if (closestTo === void 0) closestTo = -1;
                for (let psNdx = 0, vpl = valids.length; psNdx < vpl; psNdx++) {
                  if (valids[psNdx] && (strict || valids[psNdx].generatedInput !== true)) {
                    if (psNdx <= closestTo) before = psNdx;
                    if (psNdx >= closestTo) after = psNdx;
                  }
                }
                return before === -1 || before === closestTo ? after : after === -1 ? before : closestTo - before < after - closestTo ? before : after;
              }
              function isMask(pos, strict, fuzzy) {
                const inputmask = this, maskset = this.maskset;
                let test = _validationTests.getTestTemplate.call(inputmask, pos).match;
                if (test.def === "") test = _validationTests.getTest.call(inputmask, pos).match;
                if (test.static !== true) {
                  return test.fn;
                }
                if (fuzzy === true && maskset.validPositions[pos] !== void 0 && maskset.validPositions[pos].generatedInput !== true) {
                  return true;
                }
                if (strict !== true && pos > -1) {
                  if (fuzzy) {
                    const tests = _validationTests.getTests.call(inputmask, pos);
                    return tests.length > 1 + (tests[tests.length - 1].match.def === "" ? 1 : 0);
                  }
                  const testTemplate = _validationTests.determineTestTemplate.call(inputmask, pos, _validationTests.getTests.call(inputmask, pos)), testPlaceHolder = _validationTests.getPlaceholder.call(inputmask, pos, testTemplate.match);
                  return testTemplate.match.def !== testPlaceHolder;
                }
                return false;
              }
              function resetMaskSet(soft) {
                const maskset = this.maskset;
                maskset.buffer = void 0;
                if (soft !== true) {
                  maskset.validPositions = [];
                  maskset.p = 0;
                }
                if (soft === false) {
                  maskset.tests = {};
                  maskset.jitOffset = {};
                }
              }
              function seekNext(pos, newBlock, fuzzy) {
                const inputmask = this;
                if (fuzzy === void 0) fuzzy = true;
                let position = pos + 1;
                while (_validationTests.getTest.call(inputmask, position).match.def !== "" && (newBlock === true && (_validationTests.getTest.call(inputmask, position).match.newBlockMarker !== true || !isMask.call(inputmask, position, void 0, true)) || newBlock !== true && !isMask.call(inputmask, position, void 0, fuzzy))) {
                  position++;
                }
                return position;
              }
              function seekPrevious(pos, newBlock) {
                const inputmask = this;
                let position = pos - 1;
                if (pos <= 0) return 0;
                while (position > 0 && (newBlock === true && (_validationTests.getTest.call(inputmask, position).match.newBlockMarker !== true || !isMask.call(inputmask, position, void 0, true)) || newBlock !== true && !isMask.call(inputmask, position, void 0, true))) {
                  position--;
                }
                return position;
              }
              function translatePosition(pos) {
                const inputmask = this, opts = this.opts, el = this.el;
                if (inputmask.isRTL && typeof pos === "number" && (!opts.greedy || opts.placeholder !== "") && el) {
                  pos = inputmask._valueGet().length - pos;
                  if (pos < 0) pos = 0;
                }
                return pos;
              }
            }),
            /* 21 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.alternate = alternate;
              exports2.casing = casing;
              exports2.checkAlternationMatch = checkAlternationMatch;
              exports2.handleRemove = handleRemove;
              exports2.isComplete = isComplete;
              exports2.isSelection = isSelection;
              exports2.isValid = isValid;
              exports2.refreshFromBuffer = refreshFromBuffer;
              exports2.revalidateMask = revalidateMask;
              var _eventhandlers = __webpack_require__2(18);
              var _keycode = __webpack_require__2(19);
              var _positioning = __webpack_require__2(20);
              var _validationTests = __webpack_require__2(22);
              function alternate(maskPos, c, strict, fromIsValid, rAltPos, selection) {
                const inputmask = this, $ = this.dependencyLib, opts = this.opts, maskset = inputmask.maskset;
                if (!inputmask.hasAlternator) return false;
                const validPsClone = $.extend(true, [], maskset.validPositions), tstClone = $.extend(true, {}, maskset.tests);
                let lastAlt, alternation, isValidRslt = false, returnRslt = false, altPos, prevAltPos, i, validPos, decisionPos, lAltPos = rAltPos !== void 0 ? rAltPos : _positioning.getLastValidPosition.call(inputmask), nextPos, input, begin, end;
                if (selection) {
                  begin = selection.begin;
                  end = selection.end;
                  if (selection.begin > selection.end) {
                    begin = selection.end;
                    end = selection.begin;
                  }
                }
                if (lAltPos === -1 && rAltPos === void 0) {
                  lastAlt = 0;
                  prevAltPos = _validationTests.getTest.call(inputmask, lastAlt);
                  alternation = prevAltPos.alternation;
                } else {
                  for (; lAltPos >= 0; lAltPos--) {
                    altPos = lAltPos === 0 ? _validationTests.getTest.call(inputmask, 0) : maskset.validPositions[lAltPos];
                    if (altPos && altPos.alternation !== void 0) {
                      if (lAltPos <= (maskPos || 0) && prevAltPos && prevAltPos.locator[altPos.alternation] !== altPos.locator[altPos.alternation]) {
                        break;
                      }
                      lastAlt = lAltPos;
                      alternation = altPos.alternation;
                      prevAltPos = altPos;
                    }
                  }
                }
                if (alternation !== void 0) {
                  decisionPos = parseInt(lastAlt);
                  maskset.excludes[decisionPos] = maskset.excludes[decisionPos] || [];
                  if (maskPos !== true) {
                    maskset.excludes[decisionPos].push((0, _validationTests.getDecisionTaker)(prevAltPos) + ":" + prevAltPos.alternation);
                  }
                  const validInputs = [];
                  let resultPos = -1;
                  for (i = decisionPos; decisionPos < _positioning.getLastValidPosition.call(inputmask, void 0, true) + 1; i++) {
                    if (resultPos === -1 && maskPos <= i && c !== void 0) {
                      validInputs.push(c);
                      resultPos = validInputs.length - 1;
                    }
                    validPos = maskset.validPositions[decisionPos];
                    if (validPos && validPos.generatedInput !== true && (decisionPos !== 0 || validPos.input !== opts.skipOptionalPartCharacter) && (selection === void 0 || i < begin || i >= end)) {
                      validInputs.push(validPos.input);
                    }
                    maskset.validPositions.splice(decisionPos, 1);
                  }
                  if (resultPos === -1 && c !== void 0) {
                    validInputs.push(c);
                    resultPos = validInputs.length - 1;
                  }
                  while (maskset.excludes[decisionPos] !== void 0 && maskset.excludes[decisionPos].length < 10) {
                    maskset.tests = {};
                    _positioning.resetMaskSet.call(inputmask, true);
                    isValidRslt = true;
                    nextPos = decisionPos - 1;
                    const targetTemplate = _validationTests.getMaskTemplate.call(inputmask, true, 0);
                    for (i = 0; i < validInputs.length; i++) {
                      input = validInputs[i];
                      if (targetTemplate[nextPos + 1] === input && opts.numericInput !== true) {
                        nextPos++;
                      } else if (i === 0 || returnRslt.caretPos !== void 0 || opts.insertMode === false) {
                        nextPos = _positioning.seekNext.call(inputmask, nextPos);
                      } else {
                        nextPos = _positioning.getLastValidPosition.call(inputmask, nextPos, true) + 1;
                      }
                      if (!(isValidRslt = isValid.call(inputmask, nextPos, input, false, fromIsValid, true))) {
                        break;
                      }
                      if (i === resultPos) {
                        returnRslt = isValidRslt;
                      }
                      if (maskPos === true && isValidRslt) {
                        returnRslt = {
                          caretPos: i
                        };
                      }
                    }
                    if (!isValidRslt) {
                      _positioning.resetMaskSet.call(inputmask);
                      prevAltPos = _validationTests.getTest.call(inputmask, decisionPos);
                      maskset.validPositions = $.extend(true, [], validPsClone);
                      maskset.tests = $.extend(true, {}, tstClone);
                      returnRslt = false;
                      if (maskset.excludes[decisionPos]) {
                        if (prevAltPos.alternation != void 0) {
                          const decisionTaker = (0, _validationTests.getDecisionTaker)(prevAltPos);
                          if (maskset.excludes[decisionPos].indexOf(decisionTaker + ":" + prevAltPos.alternation) !== -1) {
                            returnRslt = alternate.call(inputmask, maskPos, c, strict, fromIsValid, decisionPos - 1, selection);
                            break;
                          }
                          maskset.excludes[decisionPos].push(decisionTaker + ":" + prevAltPos.alternation);
                          for (i = decisionPos; i < _positioning.getLastValidPosition.call(inputmask, void 0, true) + 1; i++) maskset.validPositions.splice(decisionPos);
                        } else delete maskset.excludes[decisionPos];
                      } else {
                        returnRslt = alternate.call(inputmask, maskPos, c, strict, fromIsValid, decisionPos - 1, selection);
                        break;
                      }
                    } else {
                      break;
                    }
                  }
                }
                if (!returnRslt || opts.keepStatic !== false) {
                  delete maskset.excludes[decisionPos];
                }
                if (!returnRslt) {
                  maskset.validPositions = $.extend(true, [], validPsClone);
                  maskset.tests = $.extend(true, {}, tstClone);
                }
                return returnRslt;
              }
              function casing(elem, test, pos) {
                const opts = this.opts, maskset = this.maskset;
                switch (opts.casing || test.casing) {
                  case "upper":
                    elem = elem.toLocaleUpperCase();
                    break;
                  case "lower":
                    elem = elem.toLocaleLowerCase();
                    break;
                  case "title":
                    var posBefore = maskset.validPositions[pos - 1];
                    if (pos === 0 || posBefore && posBefore.input === String.fromCharCode(_keycode.keyCode.Space)) {
                      elem = elem.toLocaleUpperCase();
                    } else {
                      elem = elem.toLocaleLowerCase();
                    }
                    break;
                  case "follow":
                    if (test.def && test.def !== test.def.toLocaleLowerCase()) {
                      elem = elem.toLocaleUpperCase();
                    } else if (test.def && test.def !== test.def.toLocaleUpperCase()) {
                      elem = elem.toLocaleLowerCase();
                    }
                    break;
                  default:
                    if (typeof opts.casing === "function") {
                      const args = Array.prototype.slice.call(arguments);
                      args.push(maskset.validPositions);
                      elem = opts.casing.apply(this, args);
                    }
                }
                return elem;
              }
              function checkAlternationMatch(altArr1, altArr2, na) {
                const opts = this.opts;
                let altArrC = opts.greedy ? altArr2 : altArr2.slice(0, 1), isMatch = false, naArr = na !== void 0 ? na.split(",") : [], naNdx;
                for (let i = 0; i < naArr.length; i++) {
                  if ((naNdx = altArr1.indexOf(naArr[i])) !== -1) {
                    altArr1.splice(naNdx, 1);
                  }
                }
                for (let alndx = 0; alndx < altArr1.length; alndx++) {
                  if (altArrC.includes(altArr1[alndx])) {
                    isMatch = true;
                    break;
                  }
                }
                return isMatch;
              }
              function handleRemove(input, c, pos, strict, fromIsValid) {
                const inputmask = this, maskset = this.maskset, opts = this.opts;
                if (opts.numericInput || inputmask.isRTL) {
                  if (c === _keycode.keys.Backspace) {
                    c = _keycode.keys.Delete;
                  } else if (c === _keycode.keys.Delete) {
                    c = _keycode.keys.Backspace;
                  }
                  if (inputmask.isRTL) {
                    const pend = pos.end;
                    pos.end = pos.begin;
                    pos.begin = pend;
                  }
                }
                const lvp = _positioning.getLastValidPosition.call(inputmask, void 0, true);
                if (pos.end >= _positioning.getBuffer.call(inputmask).length && lvp >= pos.end) {
                  pos.end = lvp + 1;
                }
                if (c === _keycode.keys.Backspace) {
                  if (pos.end - pos.begin < 1) {
                    pos.begin = _positioning.seekPrevious.call(inputmask, pos.begin);
                  }
                } else if (c === _keycode.keys.Delete) {
                  if (pos.begin === pos.end) {
                    pos.end = _positioning.isMask.call(inputmask, pos.end, true, true) ? pos.end + 1 : _positioning.seekNext.call(inputmask, pos.end) + 1;
                  }
                }
                let offset;
                if ((offset = revalidateMask.call(inputmask, pos)) !== false) {
                  if (strict !== true && opts.keepStatic !== false || opts.regex !== null && _validationTests.getTest.call(inputmask, pos.begin).match.def.indexOf("|") !== -1) {
                    alternate.call(inputmask, true);
                  }
                  if (strict !== true) {
                    maskset.p = c === _keycode.keys.Delete ? pos.begin + offset : pos.begin;
                    maskset.p = _positioning.determineNewCaretPosition.call(inputmask, {
                      begin: maskset.p,
                      end: maskset.p
                    }, false, opts.insertMode === false && c === _keycode.keys.Backspace ? "none" : void 0).begin;
                  }
                }
              }
              function isComplete(buffer) {
                const inputmask = this, opts = this.opts, maskset = this.maskset;
                if (typeof opts.isComplete === "function") return opts.isComplete(buffer, opts);
                if (opts.repeat === "*") return void 0;
                let complete = false, lrp = _positioning.determineLastRequiredPosition.call(inputmask, true), aml = lrp.l;
                if (lrp.def === void 0 || lrp.def.newBlockMarker || lrp.def.optionality || lrp.def.optionalQuantifier) {
                  complete = true;
                  for (let i = 0; i <= aml; i++) {
                    const test = _validationTests.getTestTemplate.call(inputmask, i).match;
                    if (test.static !== true && maskset.validPositions[i] === void 0 && (test.optionality === false || test.optionality === void 0 || test.optionality && test.newBlockMarker == false) && (test.optionalQuantifier === false || test.optionalQuantifier === void 0) || test.static === true && test.def != "" && buffer[i] !== _validationTests.getPlaceholder.call(inputmask, i, test)) {
                      complete = false;
                      break;
                    }
                  }
                }
                return complete;
              }
              function isSelection(posObj) {
                const inputmask = this, opts = this.opts, insertModeOffset = opts.insertMode ? 0 : 1;
                return inputmask.isRTL ? posObj.begin - posObj.end > insertModeOffset : posObj.end - posObj.begin > insertModeOffset;
              }
              function isValid(pos, c, strict, fromIsValid, fromAlternate, validateOnly, fromCheckval) {
                const inputmask = this, $ = this.dependencyLib, opts = this.opts, maskset = inputmask.maskset;
                strict = strict === true;
                let maskPos = pos;
                if (pos.begin !== void 0) {
                  maskPos = inputmask.isRTL ? pos.end : pos.begin;
                }
                function processCommandObject(commandObj) {
                  if (commandObj !== void 0) {
                    if (commandObj.remove !== void 0) {
                      if (!Array.isArray(commandObj.remove)) commandObj.remove = [commandObj.remove];
                      commandObj.remove.sort(function(a, b) {
                        return inputmask.isRTL ? a.pos - b.pos : b.pos - a.pos;
                      }).forEach(function(lmnt) {
                        revalidateMask.call(inputmask, {
                          begin: lmnt,
                          end: lmnt + 1
                        });
                      });
                      commandObj.remove = void 0;
                    }
                    if (commandObj.insert !== void 0) {
                      if (!Array.isArray(commandObj.insert)) commandObj.insert = [commandObj.insert];
                      commandObj.insert.sort(function(a, b) {
                        return inputmask.isRTL ? b.pos - a.pos : a.pos - b.pos;
                      }).forEach(function(lmnt) {
                        if (lmnt.c !== "") {
                          isValid.call(inputmask, lmnt.pos, lmnt.c, lmnt.strict !== void 0 ? lmnt.strict : true, lmnt.fromIsValid !== void 0 ? lmnt.fromIsValid : fromIsValid);
                        }
                      });
                      commandObj.insert = void 0;
                    }
                    if (commandObj.refreshFromBuffer && commandObj.buffer) {
                      const refresh = commandObj.refreshFromBuffer;
                      refreshFromBuffer.call(inputmask, refresh === true ? refresh : refresh.start, refresh.end, commandObj.buffer);
                      commandObj.refreshFromBuffer = void 0;
                    }
                    if (commandObj.rewritePosition !== void 0) {
                      maskPos = commandObj.rewritePosition;
                      commandObj = true;
                    }
                  }
                  return commandObj;
                }
                function _isValid(position, c2, strict2) {
                  let rslt = false;
                  _validationTests.getTests.call(inputmask, position).every(function(tst, ndx) {
                    const test = tst.match;
                    _positioning.getBuffer.call(inputmask, true);
                    if (test.jit && maskset.validPositions[_positioning.seekPrevious.call(inputmask, position)] === void 0) {
                      rslt = false;
                    } else {
                      rslt = test.fn != null ? test.fn.test(c2, maskset, position, strict2, opts, isSelection.call(inputmask, pos)) : (c2 === test.def || c2 === opts.skipOptionalPartCharacter) && test.def !== "" ? {
                        c: _validationTests.getPlaceholder.call(inputmask, position, test, true) || test.def,
                        pos: position
                      } : false;
                    }
                    if (rslt !== false) {
                      let elem = rslt.c !== void 0 ? rslt.c : c2, validatedPos = position;
                      elem = elem === opts.skipOptionalPartCharacter && test.static === true ? _validationTests.getPlaceholder.call(inputmask, position, test, true) || test.def : elem;
                      rslt = processCommandObject(rslt);
                      if (rslt !== true && rslt.pos !== void 0 && rslt.pos !== position) {
                        validatedPos = rslt.pos;
                      }
                      if (rslt !== true && rslt.pos === void 0 && rslt.c === void 0) {
                        return false;
                      }
                      if (revalidateMask.call(inputmask, pos, $.extend({}, tst, {
                        input: casing.call(inputmask, elem, test, validatedPos)
                      }), fromIsValid, validatedPos) === false) {
                        rslt = false;
                      }
                      return false;
                    }
                    return true;
                  });
                  return rslt;
                }
                let result = true, positionsClone = $.extend(true, [], maskset.validPositions);
                if (opts.keepStatic === false && maskset.excludes[maskPos] !== void 0 && fromAlternate !== true && fromIsValid !== true) {
                  for (let i = maskPos; i < (inputmask.isRTL ? pos.begin : pos.end); i++) {
                    if (maskset.excludes[i] !== void 0) {
                      maskset.excludes[i] = void 0;
                      delete maskset.tests[i];
                    }
                  }
                }
                if (typeof opts.preValidation === "function" && fromIsValid !== true && validateOnly !== true) {
                  result = opts.preValidation.call(inputmask, _positioning.getBuffer.call(inputmask), maskPos, c, isSelection.call(inputmask, pos), opts, maskset, pos, strict || fromAlternate);
                  result = processCommandObject(result);
                }
                if (result === true) {
                  result = _isValid(maskPos, c, strict);
                  if ((!strict || fromIsValid === true) && result === false && validateOnly !== true) {
                    const currentPosValid = maskset.validPositions[maskPos];
                    if (currentPosValid && currentPosValid.match.static === true && (currentPosValid.match.def === c || c === opts.skipOptionalPartCharacter)) {
                      result = {
                        caret: _positioning.seekNext.call(inputmask, maskPos)
                      };
                    } else {
                      if (opts.insertMode || maskset.validPositions[_positioning.seekNext.call(inputmask, maskPos)] === void 0 || pos.end > maskPos) {
                        let skip = false;
                        if (maskset.jitOffset[maskPos] && maskset.validPositions[_positioning.seekNext.call(inputmask, maskPos)] === void 0) {
                          result = isValid.call(inputmask, maskPos + maskset.jitOffset[maskPos], c, true, true);
                          if (result !== false) {
                            if (fromAlternate !== true) result.caret = maskPos;
                            skip = true;
                          }
                        }
                        if (pos.end > maskPos) {
                          maskset.validPositions[maskPos] = void 0;
                        }
                        if (!skip && !_positioning.isMask.call(inputmask, maskPos, opts.keepStatic && maskPos === 0)) {
                          for (let nPos = maskPos + 1, snPos = _positioning.seekNext.call(inputmask, maskPos, false, maskPos !== 0); nPos <= snPos; nPos++) {
                            result = _isValid(nPos, c, strict);
                            if (result !== false) {
                              result = trackbackPositions.call(inputmask, maskPos, result.pos !== void 0 ? result.pos : nPos) || result;
                              maskPos = nPos;
                              break;
                            }
                          }
                        }
                      }
                    }
                  }
                  if (inputmask.hasAlternator && fromAlternate !== true && !strict) {
                    fromAlternate = true;
                    if (result === false) {
                      if (opts.keepStatic === true || isFinite(parseInt(opts.keepStatic)) && maskPos >= opts.keepStatic) {
                        result = alternate.call(inputmask, maskPos, c, strict, fromIsValid, void 0, pos);
                      }
                    } else if (result === true) {
                      if (isSelection.call(inputmask, pos) && maskset.tests[maskPos] && maskset.tests[maskPos].length > 1 && opts.keepStatic) {
                        result = alternate.call(inputmask, true) || result;
                      } else if (opts.numericInput !== true && maskset.tests[maskPos] && maskset.tests[maskPos].length > 1 && _positioning.getLastValidPosition.call(inputmask, void 0, true) > maskPos) {
                        result = alternate.call(inputmask, true) || result;
                      }
                    }
                  }
                  if (result === true) {
                    result = {
                      pos: maskPos
                    };
                  }
                  if (typeof opts.postValidation === "function" && fromIsValid !== true && validateOnly !== true) {
                    const postResult = opts.postValidation.call(inputmask, _positioning.getBuffer.call(inputmask, true), pos.begin !== void 0 ? inputmask.isRTL ? pos.end : pos.begin : pos, c, result, opts, maskset, strict, fromCheckval, fromAlternate);
                    if (postResult !== void 0) {
                      result = postResult === true ? result : postResult;
                    }
                  }
                }
                if (result && result.pos === void 0) {
                  result.pos = maskPos;
                }
                if (result === false || validateOnly === true) {
                  _positioning.resetMaskSet.call(inputmask, true);
                  maskset.validPositions = $.extend(true, [], positionsClone);
                } else {
                  trackbackPositions.call(inputmask, void 0, maskPos, true);
                }
                let endResult = processCommandObject(result);
                if (inputmask.maxLength !== void 0) {
                  const buffer = _positioning.getBuffer.call(inputmask);
                  if (buffer.length > inputmask.maxLength && !fromIsValid) {
                    _positioning.resetMaskSet.call(inputmask, true);
                    maskset.validPositions = $.extend(true, [], positionsClone);
                    endResult = false;
                  }
                }
                return endResult;
              }
              function positionCanMatchDefinition(pos, testDefinition, opts) {
                const inputmask = this, maskset = this.maskset;
                let valid = false, tests = _validationTests.getTests.call(inputmask, pos);
                for (let tndx = 0; tndx < tests.length; tndx++) {
                  if (tests[tndx].match && (tests[tndx].match.nativeDef === testDefinition.match[opts.shiftPositions ? "def" : "nativeDef"] && (!opts.shiftPositions || !testDefinition.match.static) || tests[tndx].match.nativeDef === testDefinition.match.nativeDef || opts.regex && !tests[tndx].match.static && tests[tndx].match.fn.test(testDefinition.input, maskset, pos, false, opts))) {
                    valid = true;
                    break;
                  } else if (tests[tndx].match && tests[tndx].match.def === testDefinition.match.nativeDef) {
                    valid = void 0;
                    break;
                  }
                }
                if (valid === false) {
                  if (maskset.jitOffset[pos] !== void 0) {
                    valid = positionCanMatchDefinition.call(inputmask, pos + maskset.jitOffset[pos], testDefinition, opts);
                  }
                }
                return valid;
              }
              function refreshFromBuffer(start, end, buffer) {
                const inputmask = this, maskset = this.maskset, opts = this.opts, $ = this.dependencyLib;
                let i, p, skipOptionalPartCharacter = opts.skipOptionalPartCharacter, bffr = inputmask.isRTL ? buffer.slice().reverse() : buffer;
                opts.skipOptionalPartCharacter = "";
                if (start === true) {
                  _positioning.resetMaskSet.call(inputmask, false);
                  start = 0;
                  end = buffer.length;
                  p = _positioning.determineNewCaretPosition.call(inputmask, {
                    begin: 0,
                    end: 0
                  }, false).begin;
                } else {
                  for (i = start; i < end; i++) {
                    delete maskset.validPositions[i];
                  }
                  p = start;
                }
                const keypress = new $.Event("keypress");
                for (i = start; i < end; i++) {
                  keypress.key = bffr[i].toString();
                  inputmask.ignorable = false;
                  const valResult = _eventhandlers.EventHandlers.keypressEvent.call(inputmask, keypress, true, false, false, p);
                  if (valResult !== false && valResult !== void 0) {
                    p = valResult.forwardPosition;
                  }
                }
                opts.skipOptionalPartCharacter = skipOptionalPartCharacter;
              }
              function trackbackPositions(originalPos, newPos, fillOnly) {
                const inputmask = this, maskset = this.maskset, $ = this.dependencyLib;
                if (originalPos === void 0) {
                  for (originalPos = newPos - 1; originalPos > 0; originalPos--) {
                    if (maskset.validPositions[originalPos]) break;
                  }
                }
                for (let ps = originalPos; ps < newPos; ps++) {
                  if (maskset.validPositions[ps] === void 0 && !_positioning.isMask.call(inputmask, ps, false)) {
                    const vp = ps == 0 ? _validationTests.getTest.call(inputmask, ps) : maskset.validPositions[ps - 1];
                    if (vp) {
                      const tests = _validationTests.getTests.call(inputmask, ps).slice();
                      if (tests[tests.length - 1].match.def === "") tests.pop();
                      var bestMatch = _validationTests.determineTestTemplate.call(inputmask, ps, tests), np;
                      if (bestMatch && (bestMatch.match.jit !== true || bestMatch.match.newBlockMarker === "master" && (np = maskset.validPositions[ps + 1]) && np.match.optionalQuantifier === true)) {
                        bestMatch = $.extend({}, bestMatch, {
                          input: _validationTests.getPlaceholder.call(inputmask, ps, bestMatch.match, true) || bestMatch.match.def
                        });
                        bestMatch.generatedInput = true;
                        revalidateMask.call(inputmask, ps, bestMatch, true);
                        if (fillOnly !== true) {
                          const cvpInput = maskset.validPositions[newPos].input;
                          maskset.validPositions[newPos] = void 0;
                          return isValid.call(inputmask, newPos, cvpInput, true, true);
                        }
                      }
                    }
                  }
                }
              }
              function revalidateMask(pos, validTest, fromIsValid, validatedPos) {
                const inputmask = this, maskset = this.maskset, opts = this.opts, $ = this.dependencyLib;
                function IsEnclosedStatic(pos2, valids, selection) {
                  const posMatch = valids[pos2];
                  if (posMatch !== void 0 && posMatch.match.static === true && posMatch.match.optionality !== true && (valids[0] === void 0 || valids[0].alternation === void 0)) {
                    const prevMatch = selection.begin <= pos2 - 1 ? valids[pos2 - 1] && valids[pos2 - 1].match.static === true && valids[pos2 - 1] : valids[pos2 - 1], nextMatch = selection.end > pos2 + 1 ? valids[pos2 + 1] && valids[pos2 + 1].match.static === true && valids[pos2 + 1] : valids[pos2 + 1];
                    return prevMatch && nextMatch;
                  }
                  return false;
                }
                let offset = 0, begin = pos.begin !== void 0 ? pos.begin : pos, end = pos.end !== void 0 ? pos.end : pos, valid = true;
                if (pos.begin > pos.end) {
                  begin = pos.end;
                  end = pos.begin;
                }
                validatedPos = validatedPos !== void 0 ? validatedPos : begin;
                if (fromIsValid === void 0 && (begin !== end || opts.insertMode && maskset.validPositions[validatedPos] !== void 0 || validTest === void 0 || validTest.match.optionalQuantifier || validTest.match.optionality)) {
                  let positionsClone = $.extend(true, [], maskset.validPositions), lvp = _positioning.getLastValidPosition.call(inputmask, void 0, true), i;
                  maskset.p = begin;
                  const clearpos = isSelection.call(inputmask, pos) ? begin : validatedPos;
                  for (i = lvp; i >= clearpos; i--) {
                    maskset.validPositions.splice(i, 1);
                    if (validTest === void 0) delete maskset.tests[i + 1];
                  }
                  let j = validatedPos, posMatch = j, t, canMatch, test;
                  if (validTest) {
                    maskset.validPositions[validatedPos] = $.extend(true, {}, validTest);
                    posMatch++;
                    j++;
                  }
                  if (positionsClone[end] == void 0 && maskset.jitOffset[end]) {
                    end += maskset.jitOffset[end] + (validTest ? 1 : 0);
                  }
                  for (i = validTest ? end : end - 1; i <= lvp; i++) {
                    if ((t = positionsClone[i]) !== void 0 && (opts.shiftPositions !== true || t.generatedInput !== true) && (i >= end || i >= begin && IsEnclosedStatic(i, positionsClone, {
                      begin,
                      end
                    }))) {
                      while (test = _validationTests.getTest.call(inputmask, posMatch), test.match.def !== "") {
                        if ((canMatch = positionCanMatchDefinition.call(inputmask, posMatch, t, opts)) !== false || t.match.def === "+") {
                          if (t.match.def === "+") _positioning.getBuffer.call(inputmask, true);
                          const result = isValid.call(
                            inputmask,
                            posMatch,
                            t.input,
                            t.match.def !== "+",
                            /* t.match.def !== "+" */
                            true
                          );
                          valid = result !== false;
                          j = (result.pos || posMatch) + 1;
                          if (!valid && canMatch) break;
                        } else {
                          valid = false;
                        }
                        if (valid) {
                          if (validTest === void 0 && t.match.static && i === pos.begin) offset++;
                          break;
                        }
                        if (!valid && _positioning.getBuffer.call(inputmask), posMatch > maskset.maskLength) {
                          break;
                        }
                        posMatch++;
                      }
                      if (_validationTests.getTest.call(inputmask, posMatch).match.def == "") {
                        valid = false;
                      }
                      posMatch = j;
                    }
                    if (!valid) break;
                  }
                  if (!valid) {
                    maskset.validPositions = $.extend(true, [], positionsClone);
                    _positioning.resetMaskSet.call(inputmask, true);
                    return false;
                  }
                } else if (validTest && _validationTests.getTest.call(inputmask, validatedPos).match.cd === validTest.match.cd) {
                  maskset.validPositions[validatedPos] = $.extend(true, {}, validTest);
                }
                _positioning.resetMaskSet.call(inputmask, true);
                return offset;
              }
            }),
            /* 22 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.determineTestTemplate = determineTestTemplate;
              exports2.getDecisionTaker = getDecisionTaker;
              exports2.getMaskTemplate = getMaskTemplate;
              exports2.getPlaceholder = getPlaceholder;
              exports2.getTest = getTest;
              exports2.getTestTemplate = getTestTemplate;
              exports2.getTests = getTests;
              exports2.isSubsetOf = isSubsetOf;
              var _inputmask = _interopRequireDefault(__webpack_require__2(7));
              var _positioning = __webpack_require__2(20);
              var _validation = __webpack_require__2(21);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              function getLocator(tst, align) {
                let locator = (tst.alternation != void 0 ? tst.mloc[`${getDecisionTaker(tst)}:${tst.alternation}`] || tst.locator : tst.locator).join("");
                if (locator !== "") {
                  locator = locator.split(":")[0];
                  while (locator.length < align) locator += "0";
                }
                return locator;
              }
              function getDecisionTaker(tst) {
                let decisionTaker = tst.locator[tst.alternation];
                if (typeof decisionTaker === "string" && decisionTaker.length > 0) {
                  decisionTaker = decisionTaker.split(",").sort((a, b) => a - b)[0];
                }
                return decisionTaker !== void 0 ? decisionTaker.toString() : "";
              }
              function getPlaceholder(pos, test, returnPL) {
                const inputmask = this, opts = this.opts, maskset = this.maskset;
                test = test || getTest.call(inputmask, pos).match;
                if (test.placeholder !== void 0 || returnPL === true) {
                  if (test.placeholder !== "" && test.static === true && test.generated !== true) {
                    const lvp = _positioning.getLastValidPosition.call(inputmask, pos), nextPos = _positioning.seekNext.call(inputmask, lvp);
                    return (returnPL ? pos <= nextPos : pos < nextPos) ? _validation.casing.call(inputmask, opts.staticDefinitionSymbol && test.static ? test.nativeDef : test.def, test, pos) : typeof test.placeholder === "function" ? test.placeholder(opts) : test.placeholder;
                  } else {
                    return typeof test.placeholder === "function" ? test.placeholder(opts) : test.placeholder;
                  }
                } else if (test.static === true) {
                  if (pos > -1 && maskset.validPositions[pos] === void 0) {
                    let tests = getTests.call(inputmask, pos), staticAlternations = [], prevTest;
                    if (typeof opts.placeholder === "string" && tests.length > 1 + (tests[tests.length - 1].match.def === "" ? 1 : 0)) {
                      for (let i = 0; i < tests.length; i++) {
                        if (tests[i].match.def !== "" && tests[i].match.optionality !== true && tests[i].match.optionalQuantifier !== true && (tests[i].match.static === true || prevTest === void 0 || tests[i].match.fn.test(prevTest.match.def, maskset, pos, true, opts) !== false)) {
                          staticAlternations.push(tests[i]);
                          if (tests[i].match.static === true) prevTest = tests[i];
                          if (staticAlternations.length > 1) {
                            if (/[0-9a-zA-Z]/.test(staticAlternations[0].match.def)) {
                              return opts.placeholder.charAt(pos % opts.placeholder.length);
                            }
                          }
                        }
                      }
                    }
                  }
                  return test.def;
                }
                return typeof opts.placeholder === "object" ? test.def : opts.placeholder.charAt(pos % opts.placeholder.length);
              }
              function getMaskTemplate(baseOnInput, minimalPos, includeMode, noJit, clearOptionalTail) {
                const inputmask = this, opts = this.opts, maskset = this.maskset, greedy = opts.greedy, maskTemplate = [];
                if (clearOptionalTail && opts.greedy) {
                  opts.greedy = false;
                  inputmask.maskset.tests = {};
                }
                minimalPos = minimalPos || 0;
                let ndxIntlzr, pos = 0, test, testPos, jitRenderStatic;
                do {
                  if (baseOnInput === true && maskset.validPositions[pos]) {
                    testPos = clearOptionalTail && maskset.validPositions[pos].match.optionality && maskset.validPositions[pos + 1] === void 0 && (maskset.validPositions[pos].generatedInput === true || maskset.validPositions[pos].input == opts.skipOptionalPartCharacter && pos > 0) ? determineTestTemplate.call(inputmask, pos, getTests.call(inputmask, pos, ndxIntlzr, pos - 1)) : maskset.validPositions[pos];
                    test = testPos.match;
                    ndxIntlzr = testPos.locator.slice();
                    maskTemplate.push(includeMode === true ? testPos.input : includeMode === false ? test.nativeDef : getPlaceholder.call(inputmask, pos, test));
                  } else {
                    testPos = getTestTemplate.call(inputmask, pos, ndxIntlzr, pos - 1);
                    test = testPos.match;
                    ndxIntlzr = testPos.locator.slice();
                    const jitMasking = noJit === true ? false : opts.jitMasking !== false ? opts.jitMasking : test.jit;
                    jitRenderStatic = (jitRenderStatic || maskset.validPositions[pos - 1]) && test.static && test.def !== opts.groupSeparator && test.fn === null;
                    if (jitRenderStatic || jitMasking === false || jitMasking === void 0 || typeof jitMasking === "number" && isFinite(jitMasking) && jitMasking > pos) {
                      maskTemplate.push(includeMode === false ? test.nativeDef : getPlaceholder.call(inputmask, maskTemplate.length, test));
                    } else {
                      jitRenderStatic = false;
                    }
                  }
                  pos++;
                } while (test.static !== true || test.def !== "" || minimalPos > pos);
                if (maskTemplate[maskTemplate.length - 1] === "") {
                  maskTemplate.pop();
                }
                if (includeMode !== false || // do not alter the masklength when just retrieving the maskdefinition
                maskset.maskLength === void 0) {
                  maskset.maskLength = pos - 1;
                }
                opts.greedy = greedy;
                return maskTemplate;
              }
              function getTestTemplate(pos, ndxIntlzr, tstPs) {
                const inputmask = this, maskset = this.maskset;
                return maskset.validPositions[pos] || determineTestTemplate.call(inputmask, pos, getTests.call(inputmask, pos, ndxIntlzr ? ndxIntlzr.slice() : ndxIntlzr, tstPs));
              }
              function determineTestTemplate(pos, tests) {
                const inputmask = this, opts = inputmask.opts, optionalityLevel = determineOptionalityLevel(pos, tests);
                pos = pos > 0 ? pos - 1 : 0;
                const longestLocator = Math.max(...tests.map((tst) => tst.locator === void 0 ? 0 : tst.locator.length)), prevTest = getTest.call(inputmask, pos), prevLocator = getLocator(prevTest, longestLocator);
                let lenghtOffset = 0, tstLocator, closest, bestMatch;
                if (opts.greedy && tests.length > 1 && tests[tests.length - 1].match.def === "") lenghtOffset = 1;
                for (let ndx = 0; ndx < tests.length - lenghtOffset; ndx++) {
                  const tst = tests[ndx];
                  tstLocator = getLocator(tst, longestLocator);
                  const distance = Number(tstLocator) - Number(prevLocator);
                  if (tst.unMatchedAlternationStopped !== true || tests.filter((tst2) => tst2.unMatchedAlternationStopped !== true).length <= 1) {
                    if (closest === void 0 || tstLocator !== "" && distance < closest || bestMatch && !opts.greedy && bestMatch.match.optionality && bestMatch.match.optionality - optionalityLevel > 0 && bestMatch.match.newBlockMarker === "master" && (!tst.match.optionality || tst.match.optionality - optionalityLevel < 1 || !tst.match.newBlockMarker) || bestMatch && !opts.greedy && bestMatch.match.optionalQuantifier && !tst.match.optionalQuantifier) {
                      closest = distance;
                      bestMatch = tst;
                    }
                  }
                }
                return bestMatch;
              }
              function determineOptionalityLevel(pos, tests) {
                let optionalityLevel = 0, differentOptionalLevels = false;
                tests.forEach((test) => {
                  if (test.match.optionality) {
                    if (optionalityLevel !== 0 && optionalityLevel !== test.match.optionality) differentOptionalLevels = true;
                    if (optionalityLevel === 0 || optionalityLevel > test.match.optionality) {
                      optionalityLevel = test.match.optionality;
                    }
                  }
                });
                if (optionalityLevel) {
                  if (pos == 0) optionalityLevel = 0;
                  else if (tests.length == 1) optionalityLevel = 0;
                  else if (!differentOptionalLevels) optionalityLevel = 0;
                }
                return optionalityLevel;
              }
              function getTest(pos, tests) {
                const inputmask = this, maskset = this.maskset;
                if (maskset.validPositions[pos]) {
                  return maskset.validPositions[pos];
                }
                return (tests || getTests.call(inputmask, pos))[0];
              }
              function isSubsetOf(source, target, opts) {
                function expand(pattern) {
                  let expanded = [], start = -1, end;
                  for (let i = 0, l = pattern.length; i < l; i++) {
                    if (pattern.charAt(i) === "-") {
                      end = pattern.charCodeAt(i + 1);
                      while (++start < end) expanded.push(String.fromCharCode(start));
                    } else {
                      start = pattern.charCodeAt(i);
                      expanded.push(pattern.charAt(i));
                    }
                  }
                  return expanded.join("");
                }
                if (source.match.def === target.match.nativeDef) return true;
                if ((opts.regex || source.match.fn instanceof RegExp && target.match.fn instanceof RegExp) && source.match.static !== true && target.match.static !== true) {
                  if (target.match.fn.source === ".") return true;
                  return expand(target.match.fn.source.replace(/[[\]/]/g, "")).indexOf(expand(source.match.fn.source.replace(/[[\]/]/g, ""))) !== -1;
                }
                return false;
              }
              function getTests(pos, ndxIntlzr, tstPs) {
                let inputmask = this, $ = this.dependencyLib, maskset = this.maskset, opts = this.opts, el = this.el, maskTokens = maskset.maskToken, testPos = ndxIntlzr ? tstPs : 0, ndxInitializer = ndxIntlzr ? ndxIntlzr.slice() : [0], matches = [], insertStop = false, insertStopFromAlternation = false, latestMatch, cacheDependency = ndxIntlzr ? ndxIntlzr.join("") : "", unMatchedAlternation = false;
                function resolveTestFromToken(maskToken, ndxInitializer2, loopNdx, quantifierRecurse) {
                  function handleMatch(match, loopNdx2, quantifierRecurse2) {
                    function isFirstMatch(latestMatch2, tokenGroup) {
                      let firstMatch = tokenGroup.matches.indexOf(latestMatch2) === 0;
                      if (!firstMatch) {
                        tokenGroup.matches.every(function(match2, ndx) {
                          if (match2.isQuantifier === true) {
                            firstMatch = isFirstMatch(latestMatch2, tokenGroup.matches[ndx - 1]);
                          } else if (Object.prototype.hasOwnProperty.call(match2, "matches")) {
                            firstMatch = isFirstMatch(latestMatch2, match2);
                          }
                          if (firstMatch) {
                            if (tokenGroup.matches[ndx + 1] && tokenGroup.matches[ndx + 1].isQuantifier) {
                              firstMatch = ndx === 0;
                            }
                            return false;
                          }
                          return true;
                        });
                      }
                      return firstMatch;
                    }
                    function resolveNdxInitializer(pos2, alternateNdx, targetAlternation) {
                      let bestMatch, distance, locator, newAlternateMloc, alternateMloc = `${alternateNdx}:${targetAlternation}`;
                      if (maskset.tests[pos2] || maskset.validPositions[pos2]) {
                        (maskset.validPositions[pos2] ? [maskset.validPositions[pos2]] : maskset.tests[pos2]).every(function(lmnt, ndx) {
                          if (lmnt.mloc[alternateMloc]) {
                            bestMatch = lmnt;
                            return false;
                          }
                          const mlocMatches = Object.values(lmnt.mloc).filter(
                            // eslint-disable-next-line eqeqeq
                            (m) => m[targetAlternation] == alternateNdx
                          );
                          mlocMatches.every((mlocMatch) => {
                            let mlocMatchL = mlocMatch.join("").split(":")[0];
                            locator = locator || mlocMatchL;
                            while (mlocMatchL.length < locator.length) mlocMatchL += "0";
                            const mlocDistance = Number(mlocMatchL);
                            if (bestMatch === void 0 || mlocDistance < distance) {
                              distance = mlocDistance;
                              bestMatch = lmnt;
                              newAlternateMloc = Object.entries(lmnt.mloc).find((entry) => entry[1].toString() === mlocMatch.toString())[0];
                            }
                            return true;
                          });
                          return true;
                        });
                      }
                      if (bestMatch) {
                        if (targetAlternation === void 0) {
                          alternateMloc = `${alternateNdx}:${bestMatch.alternation}`;
                        }
                        const bestMatchAltIndex = `${bestMatch.locator[bestMatch.alternation]}:${bestMatch.alternation}`, slocator = bestMatch.mloc[newAlternateMloc || alternateMloc] || bestMatch.mloc[bestMatchAltIndex] || bestMatch.locator;
                        if (slocator[slocator.length - 1].toString().indexOf(":") !== -1) {
                          const alternation = slocator.pop();
                        }
                        const sliceStart = parseInt(
                          // newAlternateMloc
                          //   ? newAlternateMloc.split(":")[1]
                          //   : targetAlternation ||
                          bestMatch.alternation
                        ) + 1;
                        return slocator.slice(sliceStart);
                      } else {
                        return targetAlternation !== void 0 ? resolveNdxInitializer(pos2, alternateNdx) : void 0;
                      }
                    }
                    function staticCanMatchDefinition(source, target) {
                      return source.match.static === true && target.match.static !== true ? target.match.fn.test(source.match.def, maskset, pos, false, opts, false) : false;
                    }
                    function setMergeLocators(targetMatch, altMatch) {
                      function mergeLoc(altNdx) {
                        targetMatch.mloc = targetMatch.mloc || {};
                        let locNdx = targetMatch.locator[altNdx];
                        if (locNdx === void 0) {
                          targetMatch.alternation = void 0;
                        } else {
                          if (altMatch === void 0) {
                            if (typeof locNdx === "string") locNdx = locNdx.split(",")[0];
                            locNdx = `${locNdx}:${altNdx}`;
                            if (targetMatch.mloc[locNdx] === void 0) {
                              targetMatch.mloc[locNdx] = targetMatch.locator.slice();
                              targetMatch.mloc[locNdx].push(`:${altNdx}`);
                            }
                          } else {
                            let offset = 0;
                            for (const ndx in altMatch.mloc) {
                              if (targetMatch.mloc[ndx] === void 0) {
                                targetMatch.mloc[ndx] = altMatch.mloc[ndx];
                              } else {
                                do {
                                  if (targetMatch.mloc[ndx + offset] === void 0) {
                                    targetMatch.mloc[ndx + offset] = altMatch.mloc[ndx];
                                    break;
                                  }
                                } while (targetMatch.mloc[ndx + offset++] !== void 0);
                              }
                            }
                            targetMatch.locator = mergeLocators(testPos, [targetMatch, altMatch]);
                          }
                          if (targetMatch.alternation > altNdx) {
                            targetMatch.alternation = altNdx;
                          }
                          return true;
                        }
                        return false;
                      }
                      let alternationNdx = targetMatch.alternation, shouldMerge = altMatch === void 0 || alternationNdx <= altMatch.alternation && targetMatch.locator[alternationNdx].toString().indexOf(altMatch.locator[alternationNdx]) === -1;
                      if (!shouldMerge && alternationNdx > altMatch.alternation) {
                        for (let i = 0; i < alternationNdx; i++) {
                          if (targetMatch.locator[i] !== altMatch.locator[i]) {
                            alternationNdx = i;
                            shouldMerge = true;
                            break;
                          }
                        }
                      }
                      if (shouldMerge) {
                        return mergeLoc(alternationNdx);
                      }
                      return false;
                    }
                    function handleGroup() {
                      match = handleMatch(maskToken.matches[maskToken.matches.indexOf(match) + 1], loopNdx2, quantifierRecurse2);
                      if (match) return true;
                    }
                    function handleOptional() {
                      const optionalToken = match, mtchsNdx = matches.length;
                      match = resolveTestFromToken(match, ndxInitializer2, loopNdx2, quantifierRecurse2);
                      if (matches.length > 0) {
                        matches.forEach(function(mtch, ndx) {
                          if (ndx >= mtchsNdx) {
                            mtch.match.optionality = mtch.match.optionality ? mtch.match.optionality + 1 : 1;
                          }
                        });
                        latestMatch = matches[matches.length - 1].match;
                        if (quantifierRecurse2 === void 0 && isFirstMatch(latestMatch, optionalToken)) {
                          insertStop = true;
                          testPos = pos;
                        } else {
                          return match;
                        }
                      }
                    }
                    function handleAlternator() {
                      function calculateMatchesLength(matches2) {
                        let matchesLength = 0;
                        for (let ndx = 0; ndx < matches2.length; ndx++) {
                          const match2 = matches2[ndx];
                          if (match2.isQuantifier && !isNaN(match2.quantifier.max)) {
                            matchesLength += match2.quantifier.max;
                          } else {
                            matchesLength++;
                          }
                        }
                        return matchesLength;
                      }
                      function isUnmatchedAlternation(alternateToken2) {
                        const matchesLength = alternateToken2.matches[0].matches ? calculateMatchesLength(alternateToken2.matches[0].matches) : 1;
                        let matchesNewLength;
                        for (let alndx = 0; alndx < alternateToken2.matches.length; alndx++) {
                          matchesNewLength = alternateToken2.matches[alndx].matches ? calculateMatchesLength(alternateToken2.matches[alndx].matches) : 1;
                          if (matchesLength !== matchesNewLength) {
                            break;
                          }
                        }
                        return matchesLength !== matchesNewLength;
                      }
                      inputmask.hasAlternator = true;
                      const alternateToken = match, malternateMatches = [], currentMatches = matches.slice(), loopNdxCnt = loopNdx2.length, altIndex = ndxInitializer2.length > 0 ? ndxInitializer2.shift() : -1;
                      let maltMatches;
                      if (altIndex === -1 || typeof altIndex === "string") {
                        const currentPos = testPos, ndxInitializerClone = ndxInitializer2.slice();
                        let altIndexArr = [], amndx;
                        if (typeof altIndex === "string") {
                          altIndexArr = altIndex.split(",");
                        } else {
                          for (amndx = 0; amndx < alternateToken.matches.length; amndx++) {
                            altIndexArr.push(amndx.toString());
                          }
                        }
                        if (maskset.excludes[pos] !== void 0) {
                          const altIndexArrClone = altIndexArr.slice();
                          for (let i = 0, exl = maskset.excludes[pos].length; i < exl; i++) {
                            const excludeSet = maskset.excludes[pos][i].toString().split(":");
                            if (loopNdx2.length == excludeSet[1]) {
                              altIndexArr.splice(altIndexArr.indexOf(excludeSet[0]), 1);
                            }
                          }
                          if (altIndexArr.length === 0) {
                            delete maskset.excludes[pos];
                            altIndexArr = altIndexArrClone;
                          }
                        }
                        if (opts.keepStatic === true || isFinite(parseInt(opts.keepStatic)) && currentPos >= opts.keepStatic) altIndexArr = altIndexArr.slice(0, 1);
                        for (let ndx = 0; ndx < altIndexArr.length; ndx++) {
                          amndx = parseInt(altIndexArr[ndx]);
                          matches = [];
                          ndxInitializer2 = typeof altIndex === "string" ? resolveNdxInitializer(testPos, amndx, loopNdxCnt) || ndxInitializerClone.slice() : ndxInitializerClone.slice();
                          const tokenMatch = alternateToken.matches[amndx];
                          if (tokenMatch && handleMatch(tokenMatch, [amndx].concat(loopNdx2), quantifierRecurse2)) {
                            match = true;
                          } else {
                            unMatchedAlternation = isUnmatchedAlternation(alternateToken);
                            if (tokenMatch && tokenMatch.matches && tokenMatch.matches.length > alternateToken.matches[0].matches.length) {
                              break;
                            }
                          }
                          maltMatches = matches.slice();
                          testPos = currentPos;
                          matches = [];
                          for (let ndx1 = 0; ndx1 < maltMatches.length; ndx1++) {
                            let altMatch = maltMatches[ndx1], dropMatch = false;
                            altMatch.alternation = altMatch.alternation || loopNdxCnt;
                            setMergeLocators(altMatch);
                            for (let ndx2 = 0; ndx2 < malternateMatches.length; ndx2++) {
                              const altMatch2 = malternateMatches[ndx2];
                              if (typeof altIndex !== "string" || altMatch.alternation !== void 0 && altIndex.indexOf(altMatch.locator[altMatch.alternation].toString()) !== -1) {
                                if (altMatch.match.nativeDef === altMatch2.match.nativeDef) {
                                  dropMatch = true;
                                  setMergeLocators(altMatch2, altMatch);
                                  break;
                                } else if (isSubsetOf(altMatch, altMatch2, opts)) {
                                  if (setMergeLocators(altMatch, altMatch2)) {
                                    dropMatch = true;
                                    malternateMatches.splice(malternateMatches.indexOf(altMatch2), 0, altMatch);
                                  }
                                  break;
                                } else if (isSubsetOf(altMatch2, altMatch, opts)) {
                                  setMergeLocators(altMatch2, altMatch);
                                  break;
                                } else if (staticCanMatchDefinition(altMatch, altMatch2)) {
                                  if (setMergeLocators(altMatch, altMatch2)) {
                                    dropMatch = true;
                                    malternateMatches.splice(malternateMatches.indexOf(altMatch2), 0, altMatch);
                                  }
                                  break;
                                } else if (staticCanMatchDefinition(altMatch2, altMatch)) {
                                  setMergeLocators(altMatch2, altMatch);
                                  if (altMatch2.match.optionality && el.inputmask.userOptions.keepStatic === void 0) {
                                    opts.keepStatic = currentPos;
                                  }
                                  break;
                                }
                              }
                            }
                            if (!dropMatch) {
                              malternateMatches.push(altMatch);
                            }
                          }
                        }
                        matches = currentMatches.concat(malternateMatches);
                        testPos = pos;
                        insertStop = insertStop || matches.length > 0 && unMatchedAlternation;
                        if (!unMatchedAlternation && insertStop) insertStopFromAlternation = true;
                        match = malternateMatches.length > 0 && !unMatchedAlternation;
                        if (unMatchedAlternation && insertStop && !match) {
                          matches.forEach(function(mtch, ndx) {
                            mtch.unMatchedAlternationStopped = true;
                          });
                        }
                        ndxInitializer2 = ndxInitializerClone.slice();
                      } else {
                        match = handleMatch(alternateToken.matches[altIndex] || maskToken.matches[altIndex], [altIndex].concat(loopNdx2), quantifierRecurse2);
                      }
                      if (match) {
                        return true;
                      }
                    }
                    function handleQuantifier() {
                      const qt = match;
                      let breakloop = false;
                      for (let qndx = ndxInitializer2.length > 0 ? ndxInitializer2.shift() : 0; qndx < (isNaN(qt.quantifier.max) ? qndx + 1 : qt.quantifier.max) && testPos <= pos; qndx++) {
                        const tokenGroup = maskToken.matches[maskToken.matches.indexOf(qt) - 1];
                        match = handleMatch(tokenGroup, [qndx].concat(loopNdx2), tokenGroup);
                        if (match) {
                          matches.forEach(function(mtch, ndx) {
                            if (IsMatchOf(tokenGroup, mtch.match)) latestMatch = mtch.match;
                            else latestMatch = matches[matches.length - 1].match;
                            latestMatch.optionalQuantifier = qndx >= qt.quantifier.min;
                            latestMatch.jit = (qndx + 1) * (tokenGroup.matches.indexOf(latestMatch) + 1) > qt.quantifier.jit;
                            if ((latestMatch.optionalQuantifier || latestMatch.optionality) && isFirstMatch(latestMatch, tokenGroup)) {
                              insertStop = true;
                              testPos = pos;
                              if (opts.greedy && maskset.validPositions[pos - 1] == void 0 && qndx > qt.quantifier.min && ["*", "+"].indexOf(qt.quantifier.max) != -1) {
                                matches.pop();
                                cacheDependency = void 0;
                              }
                              breakloop = true;
                              match = false;
                            }
                            if (!breakloop && latestMatch.jit) {
                              maskset.jitOffset[pos] = tokenGroup.matches.length - tokenGroup.matches.indexOf(latestMatch);
                            }
                          });
                          if (breakloop) break;
                          return true;
                        }
                      }
                    }
                    if (testPos > pos + opts._maxTestPos) {
                      throw new Error(`Inputmask: There is probably an error in your mask definition or in the code. Create an issue on github with an example of the mask you are using. ${maskset.mask}`);
                    }
                    if (testPos === pos && match.matches === void 0) {
                      matches.push({
                        match,
                        locator: loopNdx2.reverse(),
                        cd: cacheDependency,
                        mloc: {}
                      });
                      if (match.optionality && quantifierRecurse2 === void 0 && (opts.definitions && opts.definitions[match.nativeDef] && opts.definitions[match.nativeDef].optional || _inputmask.default.prototype.definitions[match.nativeDef] && _inputmask.default.prototype.definitions[match.nativeDef].optional)) {
                        insertStop = true;
                        testPos = pos;
                      } else {
                        return true;
                      }
                    } else if (match.matches !== void 0) {
                      if (match.isGroup && quantifierRecurse2 !== match) {
                        return handleGroup();
                      } else if (match.isOptional) {
                        return handleOptional();
                      } else if (match.isAlternator) {
                        return handleAlternator();
                      } else if (match.isQuantifier && quantifierRecurse2 !== maskToken.matches[maskToken.matches.indexOf(match) - 1]) {
                        return handleQuantifier();
                      } else {
                        match = resolveTestFromToken(match, ndxInitializer2, loopNdx2, quantifierRecurse2);
                        if (match) return true;
                      }
                    } else {
                      testPos++;
                    }
                  }
                  for (let tndx = ndxInitializer2.length > 0 ? ndxInitializer2.shift() : 0; tndx < maskToken.matches.length; tndx++) {
                    if (maskToken.matches[tndx].isQuantifier !== true) {
                      const match = handleMatch(maskToken.matches[tndx], [tndx].concat(loopNdx), quantifierRecurse);
                      if (match && testPos === pos) {
                        return match;
                      } else if (testPos > pos) {
                        break;
                      }
                    }
                  }
                }
                function IsMatchOf(tokenGroup, match) {
                  let isMatch = tokenGroup.matches.indexOf(match) != -1;
                  if (!isMatch) {
                    tokenGroup.matches.forEach((mtch, ndx) => {
                      if (mtch.matches !== void 0 && !isMatch) {
                        isMatch = IsMatchOf(mtch, match);
                      }
                    });
                  }
                  return isMatch;
                }
                function mergeLocators(pos2, tests) {
                  let locator = [];
                  if (!Array.isArray(tests)) tests = [tests];
                  if (tests.length > 0) {
                    if (tests[0].alternation === void 0 || opts.keepStatic === true || isFinite(parseInt(opts.keepStatic)) && pos2 >= opts.keepStatic) {
                      locator = determineTestTemplate.call(inputmask, pos2, tests.slice()).locator.slice();
                      if (locator.length === 0) locator = tests[0].locator.slice();
                    } else {
                      tests.forEach((mtch) => {
                        Object.values(mtch.mloc).forEach((mloc) => {
                          mloc.forEach((loc, locNdx) => {
                            const mergedPos = locator[locNdx];
                            if (loc.toString().includes(":") || mergedPos && mergedPos.toString().includes(":")) return;
                            if (mergedPos === void 0) {
                              locator[locNdx] = loc;
                            } else if (!mergedPos.toString().includes(loc)) {
                              locator[locNdx] = locator[locNdx] + "," + loc;
                            }
                          });
                        });
                      });
                    }
                  }
                  return locator;
                }
                if (pos > -1) {
                  if (ndxIntlzr === void 0) {
                    let previousPos = pos - 1, test;
                    while ((test = maskset.validPositions[previousPos] || maskset.tests[previousPos]) === void 0 && previousPos > -1) {
                      previousPos--;
                    }
                    if (test !== void 0 && previousPos > -1) {
                      ndxInitializer = mergeLocators(previousPos, test);
                      cacheDependency = ndxInitializer.join("");
                      testPos = previousPos;
                    }
                  }
                  if (maskset.tests[pos] && maskset.tests[pos][0].cd === cacheDependency) {
                    return maskset.tests[pos];
                  }
                  for (let mtndx = ndxInitializer.shift(); mtndx < maskTokens.length; mtndx++) {
                    const match = resolveTestFromToken(maskTokens[mtndx], ndxInitializer, [mtndx]);
                    if (match && testPos === pos || testPos > pos) {
                      break;
                    }
                  }
                }
                if (matches.length === 0 || insertStop) {
                  matches.push({
                    match: {
                      fn: null,
                      static: true,
                      optionality: false,
                      casing: null,
                      def: "",
                      placeholder: ""
                    },
                    // mark when there are unmatched alternations  ex: mask: "(a|aa)"
                    // this will result in the least distance to select the correct test result in determineTestTemplate
                    locator: unMatchedAlternation && matches.filter((tst) => tst.unMatchedAlternationStopped !== true).length === 0 ? [0] : insertStopFromAlternation && matches.length > 0 && matches.filter((tst) => !tst.match.static).every((tst) => tst.match.optionalQuantifier) ? [0] : [],
                    mloc: {},
                    cd: cacheDependency
                  });
                }
                let result;
                if (ndxIntlzr !== void 0 && maskset.tests[pos]) {
                  result = $.extend(true, [], matches);
                } else {
                  maskset.tests[pos] = $.extend(true, [], matches);
                  result = maskset.tests[pos];
                }
                matches.forEach((t) => {
                  t.match.optionality = t.match.defOptionality || false;
                });
                return result;
              }
            }),
            /* 23 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.mask = mask;
              var _environment = __webpack_require__2(17);
              var _eventhandlers = __webpack_require__2(18);
              var _eventruler = __webpack_require__2(15);
              var _inputHandling = __webpack_require__2(16);
              var _positioning = __webpack_require__2(20);
              var _validation = __webpack_require__2(21);
              function mask() {
                const inputmask = this, opts = this.opts, el = this.el, $ = this.dependencyLib;
                function isElementTypeSupported(input, opts2) {
                  function patchValueProperty(npt) {
                    let valueGet, valueSet;
                    function patchValhook(type) {
                      if ($.valHooks && ($.valHooks[type] === void 0 || $.valHooks[type].inputmaskpatch !== true)) {
                        const valhookGet = $.valHooks[type] && $.valHooks[type].get ? $.valHooks[type].get : function(elem) {
                          return elem.value;
                        }, valhookSet = $.valHooks[type] && $.valHooks[type].set ? $.valHooks[type].set : function(elem, value) {
                          elem.value = value;
                          return elem;
                        };
                        $.valHooks[type] = {
                          get: function(elem) {
                            if (elem.inputmask) {
                              if (elem.inputmask.opts.autoUnmask) {
                                return elem.inputmask.unmaskedvalue();
                              } else {
                                const result = valhookGet(elem);
                                return _positioning.getLastValidPosition.call(inputmask, void 0, void 0, elem.inputmask.maskset.validPositions) !== -1 || opts2.nullable !== true ? result : "";
                              }
                            } else {
                              return valhookGet(elem);
                            }
                          },
                          set: function(elem, value) {
                            const result = valhookSet(elem, value);
                            if (elem.inputmask) {
                              (0, _inputHandling.applyInputValue)(elem, value);
                            }
                            return result;
                          },
                          inputmaskpatch: true
                        };
                      }
                    }
                    function getter() {
                      if (this.inputmask) {
                        return this.inputmask.opts.autoUnmask ? this.inputmask.unmaskedvalue() : _positioning.getLastValidPosition.call(inputmask) !== -1 || opts2.nullable !== true ? this.getRootNode().activeElement === this && opts2.clearMaskOnLostFocus ? (inputmask.isRTL ? _inputHandling.clearOptionalTail.call(inputmask, _positioning.getBuffer.call(inputmask).slice()).reverse() : _inputHandling.clearOptionalTail.call(inputmask, _positioning.getBuffer.call(inputmask).slice())).join("") : valueGet.call(this) : "";
                      } else {
                        return valueGet.call(this);
                      }
                    }
                    function setter(value) {
                      valueSet.call(this, value);
                      if (this.inputmask) {
                        (0, _inputHandling.applyInputValue)(this, value);
                      }
                    }
                    function installNativeValueSetFallback(npt2) {
                      _eventruler.EventRuler.on(npt2, "mouseenter", function() {
                        const input2 = this, value = input2.inputmask._valueGet(true), bufferValue = (input2.inputmask.isRTL ? _positioning.getBuffer.call(input2.inputmask).slice().reverse() : _positioning.getBuffer.call(input2.inputmask)).join("");
                        if (value != bufferValue) {
                          (0, _inputHandling.applyInputValue)(input2, value);
                        }
                      });
                    }
                    if (!npt.inputmask.__valueGet) {
                      if (opts2.noValuePatching !== true) {
                        if (Object.getOwnPropertyDescriptor) {
                          const valueProperty = Object.getPrototypeOf ? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(npt), "value") : void 0;
                          if (valueProperty && valueProperty.get && valueProperty.set) {
                            valueGet = valueProperty.get;
                            valueSet = valueProperty.set;
                            Object.defineProperty(npt, "value", {
                              get: getter,
                              set: setter,
                              configurable: true
                            });
                          } else if (npt.tagName.toLowerCase() !== "input") {
                            valueGet = function() {
                              return this.textContent;
                            };
                            valueSet = function(value) {
                              this.textContent = value;
                            };
                            Object.defineProperty(npt, "value", {
                              get: getter,
                              set: setter,
                              configurable: true
                            });
                          }
                        } else if (document.__lookupGetter__ && npt.__lookupGetter__("value")) {
                          valueGet = npt.__lookupGetter__("value");
                          valueSet = npt.__lookupSetter__("value");
                          npt.__defineGetter__("value", getter);
                          npt.__defineSetter__("value", setter);
                        }
                        npt.inputmask.__valueGet = valueGet;
                        npt.inputmask.__valueSet = valueSet;
                      }
                      npt.inputmask._valueGet = function(overruleRTL) {
                        return inputmask.isRTL && overruleRTL !== true ? valueGet.call(this.el).split("").reverse().join("") : valueGet.call(this.el);
                      };
                      npt.inputmask._valueSet = function(value, overruleRTL) {
                        valueSet.call(this.el, value === null || value === void 0 ? "" : overruleRTL !== true && inputmask.isRTL ? value.split("").reverse().join("") : value);
                      };
                      if (valueGet === void 0) {
                        valueGet = function() {
                          return this.value;
                        };
                        valueSet = function(value) {
                          this.value = value;
                        };
                        patchValhook(npt.type);
                        installNativeValueSetFallback(npt);
                      }
                    }
                  }
                  const elementType = input.getAttribute("type");
                  let isSupported2 = input.tagName.toLowerCase() === "input" && opts2.supportsInputType.includes(elementType) || input.isContentEditable || input.tagName.toLowerCase() === "textarea";
                  if (!isSupported2) {
                    if (input.tagName.toLowerCase() === "input") {
                      let el2 = document.createElement("input");
                      el2.setAttribute("type", elementType);
                      isSupported2 = el2.type === "text";
                      el2 = null;
                    } else {
                      isSupported2 = "partial";
                    }
                  }
                  if (isSupported2 !== false) {
                    patchValueProperty(input);
                  } else {
                    input.inputmask = void 0;
                  }
                  return isSupported2;
                }
                _eventruler.EventRuler.off(el);
                const isSupported = isElementTypeSupported(el, opts);
                if (isSupported !== false) {
                  inputmask.originalPlaceholder = el.placeholder;
                  inputmask.maxLength = el !== void 0 ? el.maxLength : void 0;
                  if (inputmask.maxLength === -1) inputmask.maxLength = void 0;
                  if ("inputMode" in el && el.getAttribute("inputmode") === null) {
                    el.inputMode = opts.inputmode;
                    el.setAttribute("inputmode", opts.inputmode);
                  }
                  if (isSupported === true) {
                    opts.showMaskOnFocus = opts.showMaskOnFocus && ["cc-number", "cc-exp"].indexOf(el.autocomplete) === -1;
                    if (_environment.iphone) {
                      opts.insertModeVisual = false;
                      el.setAttribute("autocorrect", "off");
                    }
                    _eventruler.EventRuler.on(el, "submit", _eventhandlers.EventHandlers.submitEvent);
                    _eventruler.EventRuler.on(el, "reset", _eventhandlers.EventHandlers.resetEvent);
                    _eventruler.EventRuler.on(el, "blur", _eventhandlers.EventHandlers.blurEvent);
                    _eventruler.EventRuler.on(el, "focus", _eventhandlers.EventHandlers.focusEvent);
                    _eventruler.EventRuler.on(el, "invalid", _eventhandlers.EventHandlers.invalidEvent);
                    _eventruler.EventRuler.on(el, "click", _eventhandlers.EventHandlers.clickEvent);
                    _eventruler.EventRuler.on(el, "mouseleave", _eventhandlers.EventHandlers.mouseleaveEvent);
                    _eventruler.EventRuler.on(el, "mouseenter", _eventhandlers.EventHandlers.mouseenterEvent);
                    _eventruler.EventRuler.on(el, "paste", _eventhandlers.EventHandlers.pasteEvent);
                    _eventruler.EventRuler.on(el, "cut", _eventhandlers.EventHandlers.cutEvent);
                    _eventruler.EventRuler.on(el, "complete", opts.oncomplete);
                    _eventruler.EventRuler.on(el, "incomplete", opts.onincomplete);
                    _eventruler.EventRuler.on(el, "cleared", opts.oncleared);
                    if (opts.inputEventOnly !== true) {
                      _eventruler.EventRuler.on(el, "keydown", _eventhandlers.EventHandlers.keyEvent);
                    }
                    if (_environment.mobile || opts.inputEventOnly) {
                      el.removeAttribute("maxLength");
                    }
                    _eventruler.EventRuler.on(el, "input", _eventhandlers.EventHandlers.inputFallBackEvent);
                  }
                  _eventruler.EventRuler.on(el, "setvalue", _eventhandlers.EventHandlers.setValueEvent);
                  inputmask.applyMaskHook === void 0 || inputmask.applyMaskHook();
                  _positioning.getBufferTemplate.call(inputmask).join("");
                  inputmask.undoValue = inputmask._valueGet(true);
                  const activeElement = el.getRootNode().activeElement;
                  if (el.inputmask._valueGet(true) !== "" || opts.clearMaskOnLostFocus === false || activeElement === el) {
                    (0, _inputHandling.applyInputValue)(el, el.inputmask._valueGet(true));
                    let buffer = _positioning.getBuffer.call(inputmask).slice();
                    if (_validation.isComplete.call(inputmask, buffer) === false) {
                      if (opts.clearIncomplete) {
                        _positioning.resetMaskSet.call(inputmask, false);
                      }
                    }
                    if (opts.clearMaskOnLostFocus && activeElement !== el) {
                      if (_positioning.getLastValidPosition.call(inputmask) === -1) {
                        buffer = [];
                      } else {
                        _inputHandling.clearOptionalTail.call(inputmask, buffer);
                      }
                    }
                    if (opts.clearMaskOnLostFocus === false || opts.showMaskOnFocus && activeElement === el || el.inputmask._valueGet(true) !== "") {
                      (0, _inputHandling.writeBuffer)(el, buffer);
                    }
                    if (activeElement === el) {
                      _positioning.caret.call(inputmask, el, _positioning.seekNext.call(inputmask, _positioning.getLastValidPosition.call(inputmask)));
                    } else {
                      _positioning.caret.call(inputmask, el, 0);
                    }
                  }
                }
              }
            }),
            /* 24 */
            /***/
            (function(__unused_webpack_module, exports2, __webpack_require__2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.analyseMask = analyseMask;
              exports2.generateMaskSet = generateMaskSet;
              var _inputmask = _interopRequireDefault(__webpack_require__2(10));
              var _escapeRegex = __webpack_require__2(25);
              var _inputmask2 = _interopRequireDefault(__webpack_require__2(7));
              var _masktoken = _interopRequireDefault(__webpack_require__2(26));
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              function generateMaskSet(opts, nocache) {
                let ms;
                function preProcessMask(mask, {
                  repeat,
                  groupmarker,
                  quantifiermarker,
                  keepStatic
                }) {
                  if (repeat > 0 || repeat === "*" || repeat === "+") {
                    const repeatStart = repeat === "*" ? 0 : repeat === "+" ? 1 : repeat;
                    if (repeatStart !== repeat) {
                      mask = groupmarker[0] + mask + groupmarker[1] + quantifiermarker[0] + repeatStart + "," + repeat + quantifiermarker[1];
                    } else {
                      const msk = mask;
                      for (let i = 1; i < repeatStart; i++) {
                        mask += msk;
                      }
                    }
                  }
                  if (keepStatic === true) {
                    const optionalRegex = "(.)\\[([^\\]]*)\\]", maskMatches = mask.match(new RegExp(optionalRegex, "g"));
                    maskMatches && maskMatches.forEach((m, i) => {
                      let [p1, p2] = m.split("[");
                      p2 = p2.replace("]", "");
                      mask = mask.replace(new RegExp(`${(0, _escapeRegex.escapeRegex)(p1)}\\[${(0, _escapeRegex.escapeRegex)(p2)}\\]`), p1.charAt(0) === p2.charAt(0) ? `(${p1}|${p1}${p2})` : `${p1}[${p2}]`);
                    });
                  }
                  return mask;
                }
                function generateMask(mask, metadata, opts2) {
                  let regexMask = false;
                  if (mask === null || mask === "") {
                    regexMask = opts2.regex !== null;
                    if (regexMask) {
                      mask = opts2.regex;
                      mask = mask.replace(/^(\^)(.*)(\$)$/, "$2");
                    } else {
                      regexMask = true;
                      mask = ".*";
                    }
                  }
                  if (mask.length === 1 && opts2.greedy === false && opts2.repeat !== 0) {
                    opts2.placeholder = "";
                  }
                  mask = preProcessMask(mask, opts2);
                  let masksetDefinition, maskdefKey;
                  maskdefKey = regexMask ? "regex_" + opts2.regex : opts2.numericInput ? mask.split("").reverse().join("") : mask;
                  if (opts2.keepStatic !== null) {
                    maskdefKey = "ks_" + opts2.keepStatic + maskdefKey;
                  }
                  if (typeof opts2.placeholder === "object") {
                    maskdefKey = "ph_" + JSON.stringify(opts2.placeholder) + maskdefKey;
                  }
                  if (_inputmask2.default.prototype.masksCache[maskdefKey] === void 0 || nocache === true) {
                    masksetDefinition = {
                      mask,
                      maskToken: _inputmask2.default.prototype.analyseMask(mask, regexMask, opts2),
                      validPositions: [],
                      _buffer: void 0,
                      buffer: void 0,
                      tests: {},
                      excludes: {},
                      // excluded alternations
                      metadata,
                      maskLength: void 0,
                      jitOffset: {}
                    };
                    if (nocache !== true) {
                      _inputmask2.default.prototype.masksCache[maskdefKey] = masksetDefinition;
                      masksetDefinition = _inputmask.default.extend(true, {}, _inputmask2.default.prototype.masksCache[maskdefKey]);
                    }
                  } else {
                    masksetDefinition = _inputmask.default.extend(true, {}, _inputmask2.default.prototype.masksCache[maskdefKey]);
                  }
                  return masksetDefinition;
                }
                if (typeof opts.mask === "function") {
                  opts.mask = opts.mask(opts);
                }
                if (Array.isArray(opts.mask)) {
                  if (opts.mask.length > 1) {
                    if (opts.keepStatic === null) {
                      opts.keepStatic = true;
                    }
                    let altMask = opts.groupmarker[0];
                    (opts.isRTL ? opts.mask.reverse() : opts.mask).forEach(function(msk) {
                      if (altMask.length > 1) {
                        altMask += opts.alternatormarker;
                      }
                      if (msk.mask !== void 0 && typeof msk.mask !== "function") {
                        altMask += msk.mask;
                      } else {
                        altMask += msk;
                      }
                    });
                    altMask += opts.groupmarker[1];
                    return generateMask(altMask, opts.mask, opts);
                  } else {
                    opts.mask = opts.mask.pop();
                  }
                }
                if (opts.mask && opts.mask.mask !== void 0 && typeof opts.mask.mask !== "function") {
                  ms = generateMask(opts.mask.mask, opts.mask, opts);
                } else {
                  ms = generateMask(opts.mask, opts.mask, opts);
                }
                if (opts.keepStatic === null) {
                  opts.keepStatic = false;
                }
                return ms;
              }
              function analyseMask(mask, regexMask, opts) {
                const tokenizer = /(?:[?*+]|\{[0-9+*]+(?:,[0-9+*]*)?(?:\|[0-9+*]*)?\})|[^.?*+^${[]()|\\]+|./g, regexTokenizer = /\[\^?]?(?:[^\\\]]+|\\[\S\s]?)*]?|\\(?:0(?:[0-3][0-7]{0,2}|[4-7][0-7]?)?|[1-9][0-9]*|x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}|c[A-Za-z]|[\S\s]?)|\((?:\?[:=!]?)?|(?:[?*+]|\{[0-9]+(?:,[0-9]*)?\})\??|[^.?*+^${[()|\\]+|./g, currentToken = new _masktoken.default(), openenings = [], maskTokens = [];
                let escaped = false, match, m, openingToken, currentOpeningToken, alternator, lastMatch, closeRegexGroup = false;
                function insertTestDefinition(mtoken, element, position) {
                  position = position !== void 0 ? position : mtoken.matches.length;
                  let prevMatch = mtoken.matches[position - 1], flag = opts.casing ? "i" : "";
                  if (regexMask) {
                    if (element.indexOf("[") === 0 || escaped && /\\d|\\s|\\w|\\p/i.test(element) || element === ".") {
                      if (/\\p\{.*}/i.test(element)) flag += "u";
                      mtoken.matches.splice(position++, 0, {
                        fn: new RegExp(element, flag),
                        static: false,
                        optionality: false,
                        newBlockMarker: prevMatch === void 0 ? "master" : prevMatch.def !== element,
                        casing: null,
                        def: element,
                        placeholder: typeof opts.placeholder === "object" ? opts.placeholder[currentToken.matches.length] : void 0,
                        nativeDef: element
                      });
                    } else {
                      if (escaped) element = element[element.length - 1];
                      element.split("").forEach(function(lmnt, ndx) {
                        prevMatch = mtoken.matches[position - 1];
                        mtoken.matches.splice(position++, 0, {
                          fn: /[a-z]/i.test(opts.staticDefinitionSymbol || lmnt) ? new RegExp("[" + (opts.staticDefinitionSymbol || lmnt) + "]", flag) : null,
                          static: true,
                          optionality: false,
                          newBlockMarker: prevMatch === void 0 ? "master" : prevMatch.def !== lmnt && prevMatch.static !== true,
                          casing: null,
                          def: opts.staticDefinitionSymbol || lmnt,
                          placeholder: opts.staticDefinitionSymbol !== void 0 ? lmnt : typeof opts.placeholder === "object" ? opts.placeholder[currentToken.matches.length] : void 0,
                          nativeDef: (escaped ? "'" : "") + lmnt
                        });
                      });
                    }
                    escaped = false;
                  } else {
                    const maskdef = opts.definitions && opts.definitions[element] || opts.usePrototypeDefinitions && _inputmask2.default.prototype.definitions[element];
                    if (maskdef && !escaped) {
                      if (typeof maskdef.validator === "string" && /\\p\{.*}/i.test(maskdef.validator)) flag += "u";
                      mtoken.matches.splice(position++, 0, {
                        fn: maskdef.validator ? typeof maskdef.validator === "string" ? new RegExp(maskdef.validator, flag) : new function() {
                          this.test = maskdef.validator;
                        }() : /./,
                        static: maskdef.static || false,
                        optionality: maskdef.optional || false,
                        defOptionality: maskdef.optional || false,
                        // indicator for an optional from the definition
                        newBlockMarker: prevMatch === void 0 || maskdef.optional ? "master" : prevMatch.def !== (maskdef.definitionSymbol || element),
                        casing: maskdef.casing,
                        def: maskdef.definitionSymbol || element,
                        placeholder: maskdef.placeholder,
                        nativeDef: element,
                        generated: maskdef.generated
                      });
                    } else {
                      mtoken.matches.splice(position++, 0, {
                        fn: /[a-z]/i.test(opts.staticDefinitionSymbol || element) ? new RegExp("[" + (opts.staticDefinitionSymbol || element) + "]", flag) : null,
                        static: true,
                        optionality: false,
                        newBlockMarker: prevMatch === void 0 ? "master" : prevMatch.def !== element && prevMatch.static !== true,
                        casing: null,
                        def: opts.staticDefinitionSymbol || element,
                        placeholder: opts.staticDefinitionSymbol !== void 0 ? element : void 0,
                        nativeDef: (escaped ? "'" : "") + element
                      });
                      escaped = false;
                    }
                  }
                }
                function verifyGroupMarker(maskToken) {
                  if (maskToken && maskToken.matches) {
                    maskToken.matches.forEach(function(token, ndx) {
                      const nextToken = maskToken.matches[ndx + 1];
                      if ((nextToken === void 0 || nextToken.matches === void 0 || nextToken.isQuantifier === false) && token && token.isGroup) {
                        token.isGroup = false;
                        if (!regexMask) {
                          insertTestDefinition(token, opts.groupmarker[0], 0);
                          if (token.openGroup !== true) {
                            insertTestDefinition(token, opts.groupmarker[1]);
                          }
                        }
                      }
                      verifyGroupMarker(token);
                    });
                  }
                }
                function defaultCase() {
                  if (openenings.length > 0) {
                    currentOpeningToken = openenings[openenings.length - 1];
                    insertTestDefinition(currentOpeningToken, m);
                    if (currentOpeningToken.isAlternator) {
                      alternator = openenings.pop();
                      for (let mndx = 0; mndx < alternator.matches.length; mndx++) {
                        if (alternator.matches[mndx].isGroup) alternator.matches[mndx].isGroup = false;
                      }
                      if (openenings.length > 0) {
                        currentOpeningToken = openenings[openenings.length - 1];
                        currentOpeningToken.matches.push(alternator);
                      } else {
                        currentToken.matches.push(alternator);
                      }
                    }
                  } else {
                    insertTestDefinition(currentToken, m);
                  }
                }
                function reverseTokens(maskToken) {
                  function reverseStatic(st) {
                    if (st === opts.optionalmarker[0]) {
                      st = opts.optionalmarker[1];
                    } else if (st === opts.optionalmarker[1]) {
                      st = opts.optionalmarker[0];
                    } else if (st === opts.groupmarker[0]) {
                      st = opts.groupmarker[1];
                    } else if (st === opts.groupmarker[1]) st = opts.groupmarker[0];
                    return st;
                  }
                  maskToken.matches = maskToken.matches.reverse();
                  for (const match2 in maskToken.matches) {
                    if (Object.prototype.hasOwnProperty.call(maskToken.matches, match2)) {
                      const intMatch = parseInt(match2);
                      if (maskToken.matches[match2].isQuantifier && maskToken.matches[intMatch + 1] && maskToken.matches[intMatch + 1].isGroup) {
                        const qt = maskToken.matches[match2];
                        maskToken.matches.splice(match2, 1);
                        maskToken.matches.splice(intMatch + 1, 0, qt);
                      }
                      if (maskToken.matches[match2].matches !== void 0) {
                        maskToken.matches[match2] = reverseTokens(maskToken.matches[match2]);
                      } else {
                        maskToken.matches[match2] = reverseStatic(maskToken.matches[match2]);
                      }
                    }
                  }
                  return maskToken;
                }
                function groupify(matches) {
                  const groupToken = new _masktoken.default(true);
                  groupToken.openGroup = false;
                  groupToken.matches = matches;
                  return groupToken;
                }
                function closeGroup() {
                  openingToken = openenings.pop();
                  openingToken.openGroup = false;
                  if (openingToken !== void 0) {
                    if (openenings.length > 0) {
                      currentOpeningToken = openenings[openenings.length - 1];
                      currentOpeningToken.matches.push(openingToken);
                      if (currentOpeningToken.isAlternator) {
                        alternator = openenings.pop();
                        for (let mndx = 0; mndx < alternator.matches.length; mndx++) {
                          alternator.matches[mndx].isGroup = false;
                          alternator.matches[mndx].alternatorGroup = false;
                        }
                        if (openenings.length > 0) {
                          currentOpeningToken = openenings[openenings.length - 1];
                          currentOpeningToken.matches.push(alternator);
                        } else {
                          currentToken.matches.push(alternator);
                        }
                      }
                    } else {
                      currentToken.matches.push(openingToken);
                    }
                  } else {
                    defaultCase();
                  }
                }
                function groupQuantifier(matches) {
                  let lastMatch2 = matches.pop();
                  if (lastMatch2.isQuantifier) {
                    lastMatch2 = groupify([matches.pop(), lastMatch2]);
                  }
                  return lastMatch2;
                }
                if (regexMask) {
                  opts.optionalmarker[0] = void 0;
                  opts.optionalmarker[1] = void 0;
                }
                while (match = regexMask ? regexTokenizer.exec(mask) : tokenizer.exec(mask)) {
                  m = match[0];
                  if (regexMask) {
                    switch (m.charAt(0)) {
                      // Quantifier
                      case "?":
                        m = "{0,1}";
                        break;
                      case "+":
                      case "*":
                        m = "{" + m + "}";
                        break;
                      case "|":
                        if (openenings.length === 0) {
                          const altRegexGroup = groupify(currentToken.matches);
                          altRegexGroup.openGroup = true;
                          openenings.push(altRegexGroup);
                          currentToken.matches = [];
                          closeRegexGroup = true;
                        }
                        break;
                    }
                    switch (m) {
                      case "\\d":
                        m = "[0-9]";
                        break;
                      case "\\p":
                        m += regexTokenizer.exec(mask)[0];
                        m += regexTokenizer.exec(mask)[0];
                        break;
                      case "(?:":
                      // non capturing group
                      case "(?=":
                      // lookahead
                      case "(?!":
                      // negative lookahead
                      case "(?<=":
                      // lookbehind
                      case "(?<!":
                        break;
                    }
                  }
                  if (escaped) {
                    defaultCase();
                    continue;
                  }
                  switch (m.charAt(0)) {
                    case "$":
                    case "^":
                      if (!regexMask) {
                        defaultCase();
                      }
                      break;
                    case opts.escapeChar:
                      escaped = true;
                      if (regexMask) defaultCase();
                      break;
                    // optional closing
                    case opts.optionalmarker[1]:
                    case opts.groupmarker[1]:
                      closeGroup();
                      break;
                    case opts.optionalmarker[0]:
                      openenings.push(new _masktoken.default(false, true));
                      break;
                    case opts.groupmarker[0]:
                      openenings.push(new _masktoken.default(true));
                      break;
                    case opts.quantifiermarker[0]:
                      {
                        const quantifier = new _masktoken.default(false, false, true);
                        m = m.replace(/[{}?]/g, "");
                        const mqj = m.split("|"), mq = mqj[0].split(",");
                        let mq0 = isNaN(mq[0]) ? mq[0] : parseInt(mq[0]);
                        const mq1 = mq.length === 1 ? mq0 : isNaN(mq[1]) ? mq[1] : parseInt(mq[1]), mqJit = isNaN(mqj[1]) ? mqj[1] : parseInt(mqj[1]);
                        if (mq0 === "*" || mq0 === "+") {
                          mq0 = mq1 === "*" ? 0 : 1;
                        }
                        quantifier.quantifier = {
                          min: mq0,
                          max: mq1,
                          jit: mqJit
                        };
                        const matches = openenings.length > 0 ? openenings[openenings.length - 1].matches : currentToken.matches;
                        match = matches.pop();
                        if (!match.isGroup) {
                          match = groupify([match]);
                        }
                        matches.push(match);
                        matches.push(quantifier);
                      }
                      break;
                    case opts.alternatormarker:
                      if (openenings.length > 0) {
                        currentOpeningToken = openenings[openenings.length - 1];
                        const subToken = currentOpeningToken.matches[currentOpeningToken.matches.length - 1];
                        if (currentOpeningToken.openGroup && // regexp alt syntax
                        (subToken.matches === void 0 || subToken.isGroup === false && subToken.isAlternator === false)) {
                          lastMatch = openenings.pop();
                        } else {
                          lastMatch = groupQuantifier(currentOpeningToken.matches);
                        }
                      } else {
                        lastMatch = groupQuantifier(currentToken.matches);
                      }
                      if (lastMatch.isAlternator) {
                        openenings.push(lastMatch);
                      } else {
                        if (lastMatch.alternatorGroup) {
                          alternator = openenings.pop();
                          lastMatch.alternatorGroup = false;
                        } else {
                          alternator = new _masktoken.default(false, false, false, true);
                        }
                        alternator.matches.push(lastMatch);
                        openenings.push(alternator);
                        if (lastMatch.openGroup) {
                          lastMatch.openGroup = false;
                          const alternatorGroup = new _masktoken.default(true);
                          alternatorGroup.alternatorGroup = true;
                          openenings.push(alternatorGroup);
                        }
                      }
                      break;
                    default:
                      defaultCase();
                  }
                }
                if (closeRegexGroup) closeGroup();
                while (openenings.length > 0) {
                  openingToken = openenings.pop();
                  currentToken.matches.push(openingToken);
                }
                if (currentToken.matches.length > 0) {
                  verifyGroupMarker(currentToken);
                  maskTokens.push(currentToken);
                }
                if (opts.numericInput || opts.isRTL) {
                  reverseTokens(maskTokens[0]);
                }
                return maskTokens;
              }
            }),
            /* 25 */
            /***/
            (function(__unused_webpack_module, exports2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2.escapeRegex = escapeRegex;
              const escapeRegexRegex = new RegExp("(\\" + ["/", ".", "*", "+", "?", "|", "(", ")", "[", "]", "{", "}", "\\", "$", "^"].join("|\\") + ")", "gim");
              function escapeRegex(str) {
                return str.replace(escapeRegexRegex, "\\$1");
              }
            }),
            /* 26 */
            /***/
            (function(__unused_webpack_module, exports2) {
              Object.defineProperty(exports2, "__esModule", {
                value: true
              });
              exports2["default"] = _default;
              function _default(isGroup, isOptional, isQuantifier, isAlternator) {
                this.matches = [];
                this.openGroup = isGroup || false;
                this.alternatorGroup = false;
                this.isGroup = isGroup || false;
                this.isOptional = isOptional || false;
                this.isQuantifier = isQuantifier || false;
                this.isAlternator = isAlternator || false;
                this.quantifier = {
                  min: 1,
                  max: 1
                };
              }
            }),
            /* 27 */
            /***/
            (function(__unused_webpack_module, __unused_webpack_exports, __webpack_require__2) {
              var _escapeRegex = __webpack_require__2(25);
              var _inputmask = _interopRequireDefault(__webpack_require__2(7));
              var _keycode = __webpack_require__2(19);
              var _positioning = __webpack_require__2(20);
              var _validationTests = __webpack_require__2(22);
              __webpack_require__2(28);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const $ = _inputmask.default.dependencyLib;
              class DateObject {
                constructor(mask, format, opts, inputmask) {
                  this.mask = mask;
                  this.format = format;
                  this.opts = opts;
                  this.inputmask = inputmask;
                  this._date = new Date(1, 0, 1);
                  this.initDateObject(mask, this.opts, this.inputmask);
                }
                get date() {
                  if (this._date === void 0) {
                    this._date = new Date(1, 0, 1);
                    this.initDateObject(void 0, this.opts, this.inputmask);
                  }
                  return this._date;
                }
                initDateObject(mask, opts, inputmask) {
                  let match, lastNdx = -1;
                  getTokenizer(opts).lastIndex = 0;
                  while (match = getTokenizer(opts).exec(this.format)) {
                    if (match.index >= lastNdx) {
                      let dynMatches = /\d+$/.exec(match[0]), fcode = dynMatches ? match[0][0] + "x" : match[0], value;
                      if (mask !== void 0) {
                        if (dynMatches) {
                          const lastIndex = getTokenizer(opts).lastIndex, tokenMatch = getTokenMatch.call(inputmask, match.index, opts, inputmask && inputmask.maskset);
                          getTokenizer(opts).lastIndex = lastIndex;
                          value = mask.slice(0, mask.indexOf(tokenMatch.nextMatch[0]));
                        } else {
                          let targetSymbol = match[0][0], ndx = match.index;
                          while (inputmask && (opts.placeholder[`${match.index}'${_validationTests.getTest.call(inputmask, ndx).match.placeholder}`] || _validationTests.getTest.call(inputmask, ndx).match.placeholder) === targetSymbol) {
                            ndx++;
                          }
                          lastNdx = ndx;
                          const targetMatchLength = ndx - match.index;
                          value = mask.slice(0, targetMatchLength || formatcode(fcode) && formatcode(fcode)[4] || fcode.length);
                        }
                        mask = mask.slice(value.length);
                      }
                      if (Object.prototype.hasOwnProperty.call(formatCode, fcode)) {
                        this.setValue(this, value, fcode, formatcode(fcode)[2], formatcode(fcode)[1]);
                      }
                    }
                  }
                }
                setValue(dateObj, value, fcode, targetProp, dateOperation) {
                  if (value !== void 0) {
                    switch (targetProp) {
                      case "ampm":
                        dateObj[targetProp] = value;
                        dateObj["raw" + targetProp] = value.replace(/\s/g, "_");
                        break;
                      case "month":
                        if (fcode === "MMM" || fcode === "MMMM") {
                          fcode === "MMM" ? dateObj[targetProp] = pad(i18n.monthNames.slice(0, 12).findIndex((item) => value.toLowerCase() === item.toLowerCase()) + 1, 2) : dateObj[targetProp] = pad(i18n.monthNames.slice(12, 24).findIndex((item) => value.toLowerCase() === item.toLowerCase()) + 1, 2);
                          dateObj[targetProp] = dateObj[targetProp] === "00" ? "" : dateObj[targetProp].toString();
                          dateObj["raw" + targetProp] = dateObj[targetProp];
                          break;
                        }
                      // eslint-disable-next-line no-fallthrough
                      default:
                        dateObj[targetProp] = value.replace(/[^0-9]/g, "0");
                        dateObj["raw" + targetProp] = value.replace(/\s/g, "_");
                    }
                  }
                  if (dateOperation !== void 0) {
                    let datavalue = dateObj[targetProp];
                    if (targetProp === "day" && parseInt(datavalue) === 29 || targetProp === "month" && parseInt(datavalue) === 2) {
                      if (parseInt(dateObj.day) === 29 && parseInt(dateObj.month) === 2 && (dateObj.year === "" || dateObj.year === void 0)) {
                        dateObj._date.setFullYear(2012, 1, 29);
                      }
                    }
                    if (targetProp === "day") {
                      useDateObject = true;
                      if (parseInt(datavalue) === 0) datavalue = 1;
                    }
                    if (targetProp === "month") useDateObject = true;
                    if (targetProp === "year") {
                      useDateObject = true;
                      if (datavalue.length < formatcode(fcode)[4]) datavalue = pad(datavalue, formatcode(fcode)[4], true);
                    }
                    if (datavalue !== "" && !isNaN(datavalue) || targetProp === "ampm") dateOperation.call(dateObj._date, datavalue);
                  }
                }
                reset() {
                  this._date = new Date(1, 0, 1);
                }
                reInit() {
                  this._date = void 0;
                  this.date;
                }
              }
              let useDateObject = false;
              const currentYear = (/* @__PURE__ */ new Date()).getFullYear(), i18n = _inputmask.default.prototype.i18n, formatCode = {
                // regex, valueSetter, type, displayformatter, #entries (optional)
                d: ["[1-9]|[12][0-9]|3[01]", Date.prototype.setDate, "day", Date.prototype.getDate],
                // Day of the month as digits; no leading zero for single-digit days.
                dd: ["0[1-9]|[12][0-9]|3[01]", Date.prototype.setDate, "day", function() {
                  return pad(Date.prototype.getDate.call(this), 2);
                }],
                // Day of the month as digits; leading zero for single-digit days.
                ddd: [""],
                // Day of the week as a three-letter abbreviation.
                dddd: [""],
                // Day of the week as its full name.
                M: ["[1-9]|1[012]", function(val) {
                  let mval = val ? parseInt(val) : 0;
                  if (mval > 0) mval--;
                  return Date.prototype.setMonth.call(this, mval);
                }, "month", function() {
                  return Date.prototype.getMonth.call(this) + 1;
                }],
                // Month as digits; no leading zero for single-digit months.
                MM: ["0[1-9]|1[012]", function(val) {
                  let mval = val ? parseInt(val) : 0;
                  if (mval > 0) mval--;
                  return Date.prototype.setMonth.call(this, mval);
                }, "month", function() {
                  return pad(Date.prototype.getMonth.call(this) + 1, 2);
                }],
                // Month as digits; leading zero for single-digit months.
                MMM: [i18n.monthNames.slice(0, 12).join("|"), function(val) {
                  const mval = i18n.monthNames.slice(0, 12).findIndex((item) => val.toLowerCase() === item.toLowerCase());
                  return mval !== -1 ? Date.prototype.setMonth.call(this, mval) : false;
                }, "month", function() {
                  return i18n.monthNames.slice(0, 12)[Date.prototype.getMonth.call(this)];
                }],
                // Month as a three-letter abbreviation.
                MMMM: [i18n.monthNames.slice(12, 24).join("|"), function(val) {
                  const mval = i18n.monthNames.slice(12, 24).findIndex((item) => val.toLowerCase() === item.toLowerCase());
                  return mval !== -1 ? Date.prototype.setMonth.call(this, mval) : false;
                }, "month", function() {
                  return i18n.monthNames.slice(12, 24)[Date.prototype.getMonth.call(this)];
                }],
                // Month as its full name.
                yy: ["[0-9]{2}", function(val) {
                  const centuryPart = (/* @__PURE__ */ new Date()).getFullYear().toString().slice(0, 2);
                  Date.prototype.setFullYear.call(this, `${centuryPart}${val}`);
                }, "year", function() {
                  return pad(Date.prototype.getFullYear.call(this), 2);
                }, 2],
                // Year as last two digits; leading zero for years less than 10.
                yyyy: ["[0-9]{4}", Date.prototype.setFullYear, "year", function() {
                  return pad(Date.prototype.getFullYear.call(this), 4);
                }, 4],
                h: ["[1-9]|1[0-2]", Date.prototype.setHours, "hours", Date.prototype.getHours],
                // Hours; no leading zero for single-digit hours (12-hour clock).
                hh: ["0[1-9]|1[0-2]", Date.prototype.setHours, "hours", function() {
                  return pad(Date.prototype.getHours.call(this), 2);
                }],
                // Hours; leading zero for single-digit hours (12-hour clock).
                hx: [function(x) {
                  return `[0-9]{${x}}`;
                }, Date.prototype.setHours, "hours", function(x) {
                  return Date.prototype.getHours;
                }],
                // Hours; no limit; set maximum digits
                H: ["1?[0-9]|2[0-3]", Date.prototype.setHours, "hours", Date.prototype.getHours],
                // Hours; no leading zero for single-digit hours (24-hour clock).
                HH: ["0[0-9]|1[0-9]|2[0-3]", Date.prototype.setHours, "hours", function() {
                  return pad(Date.prototype.getHours.call(this), 2);
                }],
                // Hours; leading zero for single-digit hours (24-hour clock).
                Hx: [function(x) {
                  return `[0-9]{${x}}`;
                }, Date.prototype.setHours, "hours", function(x) {
                  return function() {
                    return pad(Date.prototype.getHours.call(this), x);
                  };
                }],
                // Hours; no limit; set maximum digits
                m: ["[1-5]?[0-9]", Date.prototype.setMinutes, "minutes", Date.prototype.getMinutes],
                // Minutes; no leading zero for single-digit minutes. Uppercase M unlike CF timeFormat's m to avoid conflict with months.
                mm: ["0[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]", Date.prototype.setMinutes, "minutes", function() {
                  return pad(Date.prototype.getMinutes.call(this), 2);
                }],
                // Minutes; leading zero for single-digit minutes. Uppercase MM unlike CF timeFormat's mm to avoid conflict with months.
                s: ["[1-5]?[0-9]", Date.prototype.setSeconds, "seconds", Date.prototype.getSeconds],
                // Seconds; no leading zero for single-digit seconds.
                ss: ["0[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]", Date.prototype.setSeconds, "seconds", function() {
                  return pad(Date.prototype.getSeconds.call(this), 2);
                }],
                // Seconds; leading zero for single-digit seconds.
                l: ["[0-9]{3}", Date.prototype.setMilliseconds, "milliseconds", function() {
                  return pad(Date.prototype.getMilliseconds.call(this), 3);
                }, 3],
                // Milliseconds. 3 digits.
                L: ["[0-9]{2}", Date.prototype.setMilliseconds, "milliseconds", function() {
                  return pad(Date.prototype.getMilliseconds.call(this), 2);
                }, 2],
                // Milliseconds. 2 digits.
                t: ["[ap]", setAMPM, "ampm", getAMPM, 1],
                // Lowercase, single-character time marker string: a or p.
                tt: ["[ap]m", setAMPM, "ampm", getAMPM, 2],
                // two-character time marker string: am or pm.
                T: ["[AP]", setAMPM, "ampm", getAMPM, 1],
                // single-character time marker string: A or P.
                TT: ["[AP]M", setAMPM, "ampm", getAMPM, 2],
                // two-character time marker string: AM or PM.
                Z: [".*", void 0, "Z", getTimeZoneAbbreviated],
                // US timezone abbreviation, e.g. EST or MDT. With non-US timezones or in the Opera browser, the GMT/UTC offset is returned, e.g. GMT-0500
                o: [""],
                // GMT/UTC timezone offset, e.g. -0500 or +0230.
                S: [""]
                // The date's ordinal suffix (st, nd, rd, or th).
              }, formatCodeAlias = {
                D: "d",
                DD: "dd",
                DDD: "ddd",
                DDDD: "dddd",
                mmm: "MMM",
                mmmm: "MMMM",
                YY: "yy",
                YYYY: "yyyy",
                sss: "L"
              }, formatAlias = {
                isoDate: "yyyy-MM-dd",
                // 2007-06-09
                isoTime: "HH:mm:ss",
                // 17:46:21
                isoDateTime: "yyyy-MM-dd\\THH:mm:ss",
                // 2007-06-09T17:46:21
                isoUtcDateTime: "UTC:yyyy-MM-dd\\THH:mm:ss\\Z"
                // 2007-06-09T22:46:21Z
              };
              function setAMPM(value) {
                const hours = this.getHours();
                if (value.toLowerCase().includes("p")) {
                  this.setHours(hours + 12);
                } else if (value.toLowerCase().includes("a") && hours >= 12) {
                  this.setHours(hours - 12);
                }
              }
              function getAMPM() {
                let date = this, hours = date.getHours();
                hours = hours || 12;
                return hours >= 12 ? "PM" : "AM";
              }
              function getTimeZoneAbbreviated() {
                let date = this, {
                  1: tz
                } = date.toString().match(/\((.+)\)/);
                if (tz.includes(" ")) {
                  tz = tz.replace("-", " ").toUpperCase();
                  tz = tz.split(" ").map(([first]) => first).join("");
                }
                return tz;
              }
              function formatcode(match) {
                const fcMatch = formatCodeAlias[match] || match, dynMatches = /\d+$/.exec(fcMatch);
                if (dynMatches && dynMatches[0] !== void 0) {
                  const fcode = formatCode[fcMatch[0] + "x"].slice("");
                  fcode[0] = fcode[0](dynMatches[0]);
                  fcode[3] = fcode[3](dynMatches[0]);
                  return fcode;
                } else if (formatCode[fcMatch]) {
                  return formatCode[fcMatch];
                }
                return void 0;
              }
              function getTokenizer(opts) {
                if (!opts.tokenizer) {
                  const tokens = [], dyntokens = [], formatCodeKeys = Object.keys(formatCode).concat(Object.keys(formatCodeAlias));
                  for (const ndx of formatCodeKeys) {
                    if (/\.*x$/.test(ndx)) {
                      const dynToken = ndx[0] + "\\d+";
                      if (dyntokens.indexOf(dynToken) === -1) {
                        dyntokens.push(dynToken);
                      }
                    } else if (tokens.indexOf(ndx[0]) === -1) {
                      tokens.push(ndx[0]);
                    }
                  }
                  opts.tokenizer = "(" + (dyntokens.length > 0 ? dyntokens.join("|") + "|" : "") + tokens.join("+|") + "+)+?|.";
                  opts.tokenizer = new RegExp(opts.tokenizer, "g");
                }
                return opts.tokenizer;
              }
              function prefillYear(dateParts, currentResult, opts) {
                if (dateParts.year !== dateParts.rawyear) {
                  const crrntyear = currentYear.toString(), enteredPart = dateParts.rawyear.replace(/[^0-9]/g, ""), currentYearPart = crrntyear.slice(0, enteredPart.length), currentYearNextPart = crrntyear.slice(enteredPart.length);
                  if (enteredPart.length === 2 && enteredPart === currentYearPart) {
                    const entryCurrentYear = new Date(currentYear, dateParts.month - 1, dateParts.day);
                    if (dateParts.day == entryCurrentYear.getDate() && (!opts.max || opts.max.date.getTime() >= entryCurrentYear.getTime())) {
                      dateParts.date.setFullYear(currentYear);
                      dateParts.year = crrntyear;
                      currentResult.insert = [{
                        pos: currentResult.pos + 1,
                        c: currentYearNextPart[0]
                      }, {
                        pos: currentResult.pos + 2,
                        c: currentYearNextPart[1]
                      }];
                    }
                  }
                }
                return currentResult;
              }
              function isValidDate(dateParts, currentResult, opts) {
                const inputmask = this;
                if (!useDateObject) return true;
                if (dateParts.rawday === void 0 || !isFinite(dateParts.rawday) && new Date(dateParts.date.getFullYear(), isFinite(dateParts.rawmonth) ? dateParts.month : dateParts.date.getMonth() + 1, 0).getDate() >= dateParts.day || dateParts.day == "29" && (!isFinite(dateParts.rawyear) || dateParts.rawyear === void 0 || dateParts.rawyear === "") || new Date(dateParts.date.getFullYear(), isFinite(dateParts.rawmonth) ? dateParts.month : dateParts.date.getMonth() + 1, 0).getDate() >= dateParts.day) {
                  return currentResult;
                } else {
                  if (dateParts.day == "29") {
                    const tokenMatch = getTokenMatch.call(inputmask, currentResult.pos, opts, inputmask.maskset);
                    if (tokenMatch.targetMatch && ["yyyy", "YYYY"].includes(tokenMatch.targetMatch[0]) && currentResult.pos - tokenMatch.targetMatchIndex === 2) {
                      currentResult.remove = currentResult.pos + 1;
                      return currentResult;
                    }
                  } else if (dateParts.date.getMonth() == 2 && dateParts.day == "30" && currentResult.c !== void 0) {
                    dateParts.day = "03";
                    dateParts.date.setDate(3);
                    dateParts.date.setMonth(1);
                    currentResult.insert = [{
                      pos: currentResult.pos,
                      c: "0"
                    }, {
                      pos: currentResult.pos + 1,
                      c: currentResult.c
                    }];
                    currentResult.caret = _positioning.seekNext.call(this, currentResult.pos + 1);
                    return currentResult;
                  }
                  return false;
                }
              }
              function isDateInRange(dateParts, result, opts, maskset, fromCheckval) {
                if (!result) return result;
                if (result && opts.min) {
                  if (
                    /* useDateObject && (dateParts["year"] === undefined || dateParts["yearSet"]) && */
                    !isNaN(opts.min.date.getTime())
                  ) {
                    let match;
                    dateParts.reset();
                    getTokenizer(opts).lastIndex = 0;
                    while (match = getTokenizer(opts).exec(opts.inputFormat)) {
                      var fcode;
                      if (fcode = formatcode(match[0])) {
                        if (fcode[3]) {
                          let setFn = fcode[1], current = dateParts[fcode[2]], minVal = opts.min[fcode[2]], maxVal = opts.max ? opts.max[fcode[2]] : minVal + 1, curVal = [], forceCurrentValue = false;
                          for (let i = 0; i < minVal.length; i++) {
                            if (maskset.validPositions[i + match.index] === void 0 && !forceCurrentValue) {
                              if (i + match.index == 0 && current[i] < minVal[i]) {
                                curVal[i] = current[i];
                                forceCurrentValue = true;
                              } else {
                                curVal[i] = minVal[i];
                              }
                              if (fcode[2] === "year" && current.length - 1 == i && minVal != maxVal) curVal = (parseInt(curVal.join("")) + 1).toString().split("");
                              if (fcode[2] === "ampm" && minVal != maxVal && opts.min.date.getTime() > dateParts.date.getTime()) curVal[i] = maxVal[i];
                            } else {
                              curVal[i] = current[i];
                              forceCurrentValue = forceCurrentValue || current[i] > minVal[i];
                            }
                          }
                          setFn.call(dateParts._date, curVal.join(""));
                        }
                      }
                    }
                    result = opts.min.date.getTime() <= dateParts.date.getTime();
                    dateParts.reInit();
                  }
                }
                if (result && opts.max) {
                  if (!isNaN(opts.max.date.getTime())) {
                    result = opts.max.date.getTime() >= dateParts.date.getTime();
                  }
                }
                return result;
              }
              function parse(format, dateObjValue, opts) {
                let mask = "", match, fcode, ndx = 0, escaped = false;
                const placeHolder = {};
                getTokenizer(opts).lastIndex = 0;
                while (match = getTokenizer(opts).exec(format)) {
                  if (match[0] === opts.escapeChar) {
                    escaped = true;
                  } else {
                    if (dateObjValue === void 0) {
                      if (!escaped && (fcode = formatcode(match[0]))) {
                        mask += "(" + fcode[0] + ")";
                        if (opts.placeholder && opts.placeholder !== "") {
                          placeHolder[ndx] = opts.placeholder[match.index % opts.placeholder.length];
                          placeHolder[`${match.index}'${opts.placeholder[match.index % opts.placeholder.length]}`] = match[0].charAt(0);
                        } else {
                          placeHolder[ndx] = match[0].charAt(0);
                        }
                      } else {
                        switch (match[0]) {
                          case "[":
                            mask += "(";
                            break;
                          case "]":
                            mask += ")?";
                            break;
                          default:
                            mask += (0, _escapeRegex.escapeRegex)(match[0]);
                            placeHolder[ndx] = match[0].charAt(0);
                        }
                      }
                    } else {
                      if (!escaped && (fcode = formatcode(match[0]))) {
                        if (fcode[3]) {
                          const getFn = fcode[3];
                          mask += getFn.call(dateObjValue.date);
                        } else if (fcode[2] && dateObjValue["raw" + fcode[2]] !== void 0) {
                          mask += dateObjValue["raw" + fcode[2]];
                        } else {
                          mask += match[0];
                        }
                      } else {
                        mask += match[0];
                      }
                    }
                    ndx++;
                    escaped = false;
                  }
                }
                if (dateObjValue === void 0) {
                  opts.placeholder = placeHolder;
                }
                return mask;
              }
              function pad(val, len, right) {
                val = String(val);
                len = len || 2;
                while (val.length < len) val = right ? val + "0" : "0" + val;
                return val;
              }
              function analyseMask(mask, format, opts) {
                const inputmask = this;
                if (typeof mask === "string") {
                  return new DateObject(mask, format, opts, inputmask);
                } else if (mask && typeof mask === "object" && Object.prototype.hasOwnProperty.call(mask, "date")) {
                  return mask;
                }
                return void 0;
              }
              function importDate(dateObj, opts) {
                return parse(opts.inputFormat, {
                  date: dateObj
                }, opts);
              }
              function getTokenMatch(pos, opts, maskset) {
                let inputmask = this, calcPos = 0, targetMatch, match, matchLength = 0;
                getTokenizer(opts).lastIndex = 0;
                while (match = getTokenizer(opts).exec(opts.inputFormat)) {
                  const dynMatches = /\d+$/.exec(match[0]);
                  if (dynMatches) {
                    matchLength = parseInt(dynMatches[0]);
                  } else {
                    let targetSymbol = match[0][0], ndx = calcPos;
                    while (inputmask && (opts.placeholder[`${match.index}'${_validationTests.getTest.call(inputmask, ndx).match.placeholder}`] || _validationTests.getTest.call(inputmask, ndx).match.placeholder) === targetSymbol) {
                      ndx++;
                    }
                    matchLength = ndx - calcPos;
                    if (matchLength === 0) matchLength = match[0].length;
                  }
                  calcPos += matchLength;
                  if (calcPos >= pos + 1) {
                    let masksetHint = "";
                    if (maskset && maskset.tests[pos]) {
                      const filteredPlaceholders = Object.keys(opts.placeholder).filter((value) => {
                        for (let i = match.index - 1; i < calcPos; i++) {
                          if (value === `${i}'${maskset.tests[pos][0].match.placeholder}`) {
                            return true;
                          }
                        }
                        return false;
                      });
                      masksetHint = filteredPlaceholders.length > 0 ? opts.placeholder[filteredPlaceholders[0]] : maskset.tests[pos][0].match.placeholder;
                    }
                    if (match[0].indexOf(masksetHint) !== -1) {
                      targetMatch = match;
                      match = getTokenizer(opts).exec(opts.inputFormat);
                      break;
                    } else {
                    }
                  }
                }
                return {
                  targetMatchIndex: calcPos - matchLength,
                  nextMatch: match,
                  targetMatch
                };
              }
              _inputmask.default.extendAliases({
                datetime: {
                  mask: function(opts) {
                    opts.numericInput = false;
                    formatCode.S = i18n.ordinalSuffix.join("|");
                    opts.inputFormat = formatAlias[opts.inputFormat] || opts.inputFormat;
                    if (opts.repeat) {
                      opts.repeat = parseInt(opts.repeat.toString());
                      if (opts.repeat > 0) {
                        let inputFormat = "";
                        for (let i = 0; i < opts.repeat; i++) {
                          inputFormat = inputFormat + opts.inputFormat;
                        }
                        opts.inputFormat = inputFormat;
                        opts.repeat = 0;
                      }
                    }
                    opts.displayFormat = formatAlias[opts.displayFormat] || opts.displayFormat || opts.inputFormat;
                    opts.outputFormat = formatAlias[opts.outputFormat] || opts.outputFormat || opts.inputFormat;
                    opts.regex = parse(opts.inputFormat, void 0, opts);
                    opts.min = analyseMask(opts.min, opts.inputFormat, opts);
                    opts.max = analyseMask(opts.max, opts.inputFormat, opts);
                    return null;
                  },
                  placeholder: "",
                  // set default as none (~ auto); when a custom placeholder is passed it will be used
                  inputFormat: "isoDateTime",
                  // format used to input the date
                  displayFormat: null,
                  // visual format when the input looses focus
                  outputFormat: null,
                  // unmasking format
                  min: null,
                  // needs to be in the same format as the inputfornat
                  max: null,
                  // needs to be in the same format as the inputfornat,
                  skipOptionalPartCharacter: "",
                  preValidation: function(buffer, pos, c, isSelection, opts, maskset, caretPos, strict) {
                    const inputmask = this;
                    if (strict) return true;
                    if (isNaN(c) && buffer[pos] !== c) {
                      const tokenMatch = getTokenMatch.call(inputmask, pos, opts, maskset);
                      if (tokenMatch.nextMatch && tokenMatch.nextMatch[0] === c && tokenMatch.targetMatch[0].length > 1) {
                        const validator = formatcode(tokenMatch.targetMatch[0])[0];
                        if (new RegExp(validator).test("0" + buffer[pos - 1])) {
                          buffer[pos] = buffer[pos - 1];
                          buffer[pos - 1] = "0";
                          return {
                            fuzzy: true,
                            buffer,
                            refreshFromBuffer: {
                              start: pos - 1,
                              end: pos + 1
                            },
                            pos: pos + 1
                          };
                        }
                      }
                    }
                    return true;
                  },
                  postValidation: function(buffer, pos, c, currentResult, opts, maskset, strict, fromCheckval) {
                    const inputmask = this;
                    if (strict) return true;
                    let tokenMatch, validator;
                    if (currentResult === false) {
                      tokenMatch = getTokenMatch.call(inputmask, pos + 1, opts, maskset);
                      if (tokenMatch.targetMatch && tokenMatch.targetMatchIndex === pos && tokenMatch.targetMatch[0].length > 1 && formatcode(tokenMatch.targetMatch[0]) !== void 0) {
                        validator = formatcode(tokenMatch.targetMatch[0])[0];
                      } else {
                        tokenMatch = getTokenMatch.call(inputmask, pos + 2, opts, maskset);
                        if (tokenMatch.targetMatch && tokenMatch.targetMatchIndex === pos + 1 && tokenMatch.targetMatch[0].length > 1 && formatcode(tokenMatch.targetMatch[0]) !== void 0) {
                          validator = formatcode(tokenMatch.targetMatch[0]);
                        }
                      }
                      if (validator !== void 0) {
                        pos = tokenMatch.targetMatchIndex;
                        if (maskset.validPositions[pos + 1] !== void 0 && new RegExp(validator).test(c + "0")) {
                          buffer[pos] = c;
                          buffer[pos + 1] = "0";
                          currentResult = {
                            // insert: [{pos: pos, c: "0"}, {pos: pos + 1, c: c}],
                            pos: pos + 2,
                            // this will triggeer a refreshfrombuffer
                            caret: pos + 1
                          };
                        } else if (new RegExp(validator).test("0" + c)) {
                          buffer[pos] = "0";
                          buffer[pos + 1] = c;
                          currentResult = {
                            // insert: [{pos: pos, c: "0"}, {pos: pos + 1, c: c}],
                            pos: pos + 2
                            // this will triggeer a refreshfrombuffer
                          };
                        }
                      }
                      if (currentResult === false) return currentResult;
                    }
                    if (currentResult.fuzzy) {
                      buffer = currentResult.buffer;
                      pos = currentResult.pos;
                    }
                    tokenMatch = getTokenMatch.call(inputmask, pos, opts, maskset);
                    if (tokenMatch.targetMatch && tokenMatch.targetMatch[0] && formatcode(tokenMatch.targetMatch[0]) !== void 0) {
                      const fcode = formatcode(tokenMatch.targetMatch[0]);
                      validator = fcode[0];
                      const part = buffer.slice(tokenMatch.targetMatchIndex, tokenMatch.targetMatchIndex + tokenMatch.targetMatch[0].length);
                      if (new RegExp(validator).test(part.join("")) === false && tokenMatch.targetMatch[0].length === 2 && maskset.validPositions[tokenMatch.targetMatchIndex] && maskset.validPositions[tokenMatch.targetMatchIndex + 1]) {
                        maskset.validPositions[tokenMatch.targetMatchIndex + 1].input = "0";
                      }
                      if (fcode[2] == "year") {
                        const _buffer = _validationTests.getMaskTemplate.call(inputmask, false, 1, void 0, true);
                        for (let i = pos + 1; i < buffer.length; i++) {
                          buffer[i] = _buffer[i];
                          maskset.validPositions.splice(pos + 1, 1);
                        }
                      }
                    }
                    let result = currentResult, dateParts = analyseMask.call(inputmask, buffer.join(""), opts.inputFormat, opts);
                    if (result && !isNaN(dateParts.date.getTime())) {
                      if (opts.prefillYear) result = prefillYear(dateParts, result, opts);
                      result = isValidDate.call(inputmask, dateParts, result, opts);
                      result = isDateInRange(dateParts, result, opts, maskset, fromCheckval);
                    }
                    if (pos !== void 0 && result && currentResult.pos !== pos) {
                      return {
                        buffer: parse(opts.inputFormat, dateParts, opts).split(""),
                        refreshFromBuffer: {
                          start: pos,
                          end: currentResult.pos
                        },
                        pos: currentResult.caret !== void 0 ? currentResult.caret : currentResult.pos
                        // correct caret position
                      };
                    }
                    return result;
                  },
                  onKeyDown: function(e, buffer, caretPos, opts) {
                    const input = this;
                    if (e.ctrlKey && e.key === _keycode.keys.ArrowRight) {
                      input.inputmask._valueSet(importDate(/* @__PURE__ */ new Date(), opts));
                      $(input).trigger("setvalue");
                    }
                  },
                  onUnMask: function(maskedValue, unmaskedValue, opts) {
                    const inputmask = this;
                    return unmaskedValue ? parse(opts.outputFormat, analyseMask.call(inputmask, maskedValue, opts.inputFormat, opts), opts) : unmaskedValue;
                  },
                  casing: "follow",
                  onBeforeMask: function(initialValue, opts) {
                    if (Object.prototype.toString.call(initialValue) === "[object Date]") {
                      initialValue = importDate(initialValue, opts);
                    }
                    return initialValue;
                  },
                  insertMode: false,
                  insertModeVisual: false,
                  shiftPositions: false,
                  keepStatic: false,
                  inputmode: "numeric",
                  prefillYear: true
                  // Allows to disable prefill for datetime year.
                }
              });
            }),
            /* 28 */
            /***/
            (function(__unused_webpack_module, __unused_webpack_exports, __webpack_require__2) {
              var _inputmask = _interopRequireDefault(__webpack_require__2(7));
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const $ = _inputmask.default.dependencyLib;
              $.extend(true, _inputmask.default.prototype.i18n, {
                dayNames: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                monthNames: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
                ordinalSuffix: ["st", "nd", "rd", "th"]
              });
            }),
            /* 29 */
            /***/
            (function(__unused_webpack_module, __unused_webpack_exports, __webpack_require__2) {
              var _escapeRegex = __webpack_require__2(25);
              var _inputmask = _interopRequireDefault(__webpack_require__2(7));
              var _keycode = __webpack_require__2(19);
              var _positioning = __webpack_require__2(20);
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const $ = _inputmask.default.dependencyLib;
              function autoEscape(txt, opts) {
                let escapedTxt = "";
                for (let i = 0; i < txt.length; i++) {
                  if (_inputmask.default.prototype.definitions[txt.charAt(i)] || opts.definitions[txt.charAt(i)] || opts.optionalmarker[0] === txt.charAt(i) || opts.optionalmarker[1] === txt.charAt(i) || opts.quantifiermarker[0] === txt.charAt(i) || opts.quantifiermarker[1] === txt.charAt(i) || opts.groupmarker[0] === txt.charAt(i) || opts.groupmarker[1] === txt.charAt(i) || opts.alternatormarker === txt.charAt(i)) {
                    escapedTxt += "\\" + txt.charAt(i);
                  } else {
                    escapedTxt += txt.charAt(i);
                  }
                }
                return escapedTxt;
              }
              function alignDigits(buffer, digits, opts, force) {
                if (buffer.length > 0 && digits > 0 && (!opts.digitsOptional || force)) {
                  var radixPosition = buffer.indexOf(opts.radixPoint), negationBack = false;
                  if (opts.negationSymbol.back === buffer[buffer.length - 1]) {
                    negationBack = true;
                    buffer.length--;
                  }
                  if (radixPosition === -1) {
                    buffer.push(opts.radixPoint);
                    radixPosition = buffer.length - 1;
                  }
                  for (let i = 1; i <= digits; i++) {
                    if (!isFinite(buffer[radixPosition + i])) {
                      buffer[radixPosition + i] = "0";
                    }
                  }
                }
                if (negationBack) buffer.push(opts.negationSymbol.back);
                return buffer;
              }
              function findValidator(symbol, maskset) {
                let posNdx = 0;
                if (symbol === "+") {
                  posNdx = _positioning.seekNext.call(this, maskset.validPositions.length - 1);
                }
                for (let tstNdx in maskset.tests) {
                  tstNdx = parseInt(tstNdx);
                  if (tstNdx >= posNdx) {
                    for (let ndx = 0, ndxl = maskset.tests[tstNdx].length; ndx < ndxl; ndx++) {
                      if ((maskset.validPositions[tstNdx] === void 0 || symbol === "-") && maskset.tests[tstNdx][ndx].match.def === symbol) {
                        return tstNdx + (maskset.validPositions[tstNdx] !== void 0 && symbol !== "-" ? 1 : 0);
                      }
                    }
                  }
                }
                return posNdx;
              }
              function findValid(symbol, maskset) {
                let ret = -1;
                for (let ndx = 0, vpl = maskset.validPositions.length; ndx < vpl; ndx++) {
                  const tst = maskset.validPositions[ndx];
                  if (tst && tst.match.def === symbol) {
                    ret = ndx;
                    break;
                  }
                }
                return ret;
              }
              function parseMinMaxOptions(opts) {
                if (opts.parseMinMaxOptions === void 0) {
                  if (opts.min !== null) {
                    opts.min = opts.min.toString().replace(new RegExp((0, _escapeRegex.escapeRegex)(opts.groupSeparator), "g"), "");
                    if (opts.radixPoint === ",") opts.min = opts.min.replace(opts.radixPoint, ".");
                    opts.min = isFinite(opts.min) ? parseFloat(opts.min) : NaN;
                    if (isNaN(opts.min)) opts.min = Number.MIN_VALUE;
                  }
                  if (opts.max !== null) {
                    opts.max = opts.max.toString().replace(new RegExp((0, _escapeRegex.escapeRegex)(opts.groupSeparator), "g"), "");
                    if (opts.radixPoint === ",") opts.max = opts.max.replace(opts.radixPoint, ".");
                    opts.max = isFinite(opts.max) ? parseFloat(opts.max) : NaN;
                    if (isNaN(opts.max)) opts.max = Number.MAX_VALUE;
                  }
                  opts.parseMinMaxOptions = "done";
                }
              }
              function genMask(opts) {
                opts.repeat = 0;
                if (opts.groupSeparator === opts.radixPoint && opts.digits && opts.digits !== "0") {
                  if (opts.radixPoint === ".") {
                    opts.groupSeparator = ",";
                  } else if (opts.radixPoint === ",") {
                    opts.groupSeparator = ".";
                  } else {
                    opts.groupSeparator = "";
                  }
                }
                if (opts.groupSeparator === " ") {
                  opts.skipOptionalPartCharacter = void 0;
                }
                if (opts.placeholder.length > 1) {
                  opts.placeholder = opts.placeholder.charAt(0);
                }
                if (opts.positionCaretOnClick === "radixFocus" && opts.placeholder === "") {
                  opts.positionCaretOnClick = "lvp";
                }
                let decimalDef = "0", radixPointDef = opts.radixPoint;
                if (opts.numericInput === true && opts.__financeInput === void 0) {
                  decimalDef = "1";
                  opts.positionCaretOnClick = opts.positionCaretOnClick === "radixFocus" ? "lvp" : opts.positionCaretOnClick;
                  opts.digitsOptional = false;
                  if (isNaN(opts.digits)) opts.digits = opts.digits.indexOf(",") !== -1 ? opts.digits.split(",")[0] : 2;
                  opts._radixDance = false;
                  radixPointDef = opts.radixPoint === "," ? "?" : "!";
                  if (opts.radixPoint !== "" && opts.definitions[radixPointDef] === void 0) {
                    opts.definitions[radixPointDef] = {};
                    opts.definitions[radixPointDef].validator = "[" + opts.radixPoint + "]";
                    opts.definitions[radixPointDef].placeholder = opts.radixPoint;
                    opts.definitions[radixPointDef].static = true;
                    opts.definitions[radixPointDef].generated = true;
                  }
                } else {
                  opts.__financeInput = false;
                  opts.numericInput = true;
                }
                let mask = "[+]", altMask;
                mask += autoEscape(opts.prefix, opts);
                if (opts.groupSeparator !== "") {
                  if (opts.definitions[opts.groupSeparator] === void 0) {
                    opts.definitions[opts.groupSeparator] = {};
                    opts.definitions[opts.groupSeparator].validator = "[" + opts.groupSeparator + "]";
                    opts.definitions[opts.groupSeparator].placeholder = opts.groupSeparator;
                    opts.definitions[opts.groupSeparator].static = true;
                    opts.definitions[opts.groupSeparator].generated = true;
                  }
                  mask += opts._mask(opts);
                } else {
                  mask += "9{+}";
                }
                if (opts.digits !== void 0 && opts.digits !== 0) {
                  const dq = opts.digits.toString().split(",");
                  if (isFinite(dq[0]) && dq[1] && isFinite(dq[1])) {
                    mask += radixPointDef + decimalDef + "{" + opts.digits + "}";
                  } else if (isNaN(opts.digits) || parseInt(opts.digits) > 0) {
                    if (opts.digitsOptional || opts.jitMasking) {
                      altMask = mask + radixPointDef + decimalDef + "{0," + opts.digits + "}";
                      opts.keepStatic = true;
                    } else {
                      mask += radixPointDef + decimalDef + "{" + opts.digits + "}";
                    }
                  }
                } else {
                  opts.inputmode = "numeric";
                }
                mask += autoEscape(opts.suffix, opts);
                mask += "[-]";
                if (altMask) {
                  mask = [altMask + autoEscape(opts.suffix, opts) + "[-]", mask];
                }
                opts.greedy = false;
                parseMinMaxOptions(opts);
                if (opts.radixPoint !== "" && opts.substituteRadixPoint) opts.substitutes[opts.radixPoint == "." ? "," : "."] = opts.radixPoint;
                return mask;
              }
              function handleRadixDance(pos, c, radixPos, maskset, opts) {
                if (opts._radixDance && opts.numericInput && c !== opts.negationSymbol.back) {
                  if (pos <= radixPos && (radixPos > 0 || c == opts.radixPoint) && (maskset.validPositions[pos - 1] === void 0 || maskset.validPositions[pos - 1].input !== opts.negationSymbol.back)) {
                    pos -= 1;
                  }
                }
                return pos;
              }
              function decimalValidator(chrs, maskset, pos, strict, opts) {
                const radixPos = maskset.buffer ? maskset.buffer.indexOf(opts.radixPoint) : -1, result = (radixPos !== -1 || strict && opts.jitMasking) && new RegExp(opts.definitions["9"].validator).test(chrs);
                if (!strict && opts._radixDance && radixPos !== -1 && result && maskset.validPositions[radixPos] == void 0) {
                  return {
                    insert: {
                      pos: radixPos === pos ? radixPos + 1 : radixPos,
                      c: opts.radixPoint
                    },
                    pos
                  };
                }
                return result;
              }
              function checkForLeadingZeroes(buffer, opts) {
                let numberMatches = new RegExp("(^" + (opts.negationSymbol.front !== "" ? (0, _escapeRegex.escapeRegex)(opts.negationSymbol.front) + "?" : "") + (0, _escapeRegex.escapeRegex)(opts.prefix) + ")(.*)(" + (0, _escapeRegex.escapeRegex)(opts.suffix) + (opts.negationSymbol.back != "" ? (0, _escapeRegex.escapeRegex)(opts.negationSymbol.back) + "?" : "") + "$)").exec(buffer.slice().reverse().join("")), number = numberMatches ? numberMatches[2] : "", leadingzeroes = false;
                if (number) {
                  number = number.split(opts.radixPoint.charAt(0))[0];
                  leadingzeroes = new RegExp("^[0" + opts.groupSeparator + "]*").exec(number);
                }
                return leadingzeroes && (leadingzeroes[0].length > 1 || leadingzeroes[0].length > 0 && leadingzeroes[0].length < number.length) ? leadingzeroes : false;
              }
              _inputmask.default.extendAliases({
                numeric: {
                  mask: genMask,
                  _mask: function(opts) {
                    return "(" + opts.groupSeparator + "999){+|1}";
                  },
                  digits: "*",
                  // number of fractionalDigits
                  digitsOptional: true,
                  enforceDigitsOnBlur: false,
                  radixPoint: ".",
                  positionCaretOnClick: "radixFocus",
                  _radixDance: true,
                  groupSeparator: "",
                  allowMinus: true,
                  negationSymbol: {
                    front: "-",
                    // "("
                    back: ""
                    // ")"
                  },
                  prefix: "",
                  suffix: "",
                  min: null,
                  // minimum value
                  max: null,
                  // maximum value
                  SetMaxOnOverflow: false,
                  step: 1,
                  inputType: "text",
                  // number ~ specify that values which are set are in textform (radix point  is same as in the options) or in numberform (radixpoint = .)
                  unmaskAsNumber: false,
                  roundingFN: Math.round,
                  // Math.floor ,  fn(x)
                  inputmode: "decimal",
                  shortcuts: {
                    k: "1000",
                    m: "1000000"
                  },
                  // global options
                  placeholder: "0",
                  greedy: false,
                  rightAlign: true,
                  insertMode: true,
                  autoUnmask: false,
                  skipOptionalPartCharacter: "",
                  usePrototypeDefinitions: false,
                  stripLeadingZeroes: true,
                  substituteRadixPoint: true,
                  definitions: {
                    0: {
                      validator: decimalValidator
                    },
                    1: {
                      validator: decimalValidator,
                      definitionSymbol: "9"
                    },
                    9: {
                      // \uFF11-\uFF19 #1606
                      validator: "[0-9\uFF10-\uFF19\u0660-\u0669\u06F0-\u06F9]",
                      definitionSymbol: "*"
                    },
                    "+": {
                      validator: function(chrs, maskset, pos, strict, opts) {
                        return opts.allowMinus && (chrs === "-" || chrs === opts.negationSymbol.front);
                      }
                    },
                    "-": {
                      validator: function(chrs, maskset, pos, strict, opts) {
                        return opts.allowMinus && chrs === opts.negationSymbol.back;
                      }
                    }
                  },
                  preValidation: function(buffer, pos, c, isSelection, opts, maskset, caretPos, strict) {
                    const inputmask = this;
                    if (opts.__financeInput !== false && c === opts.radixPoint) return false;
                    const radixPos = buffer.indexOf(opts.radixPoint), initPos = pos;
                    pos = handleRadixDance(pos, c, radixPos, maskset, opts);
                    if (c === "-" || c === opts.negationSymbol.front) {
                      if (opts.allowMinus !== true) return false;
                      let isNegative = false, front = findValid("+", maskset), back = findValid("-", maskset);
                      if (front !== -1) {
                        isNegative = [front];
                        if (back !== -1) isNegative.push(back);
                      }
                      return isNegative !== false ? {
                        remove: isNegative,
                        caret: initPos - opts.negationSymbol.back.length
                      } : {
                        insert: [{
                          pos: findValidator.call(inputmask, "+", maskset),
                          c: opts.negationSymbol.front,
                          fromIsValid: true
                        }, {
                          pos: findValidator.call(inputmask, "-", maskset),
                          c: opts.negationSymbol.back,
                          fromIsValid: void 0
                        }],
                        caret: initPos + opts.negationSymbol.back.length
                      };
                    }
                    if (c === opts.groupSeparator) {
                      return {
                        caret: initPos
                      };
                    }
                    if (strict) return true;
                    if (radixPos !== -1 && opts._radixDance === true && isSelection === false && c === opts.radixPoint && opts.digits !== void 0 && (isNaN(opts.digits) || parseInt(opts.digits) > 0) && radixPos !== pos) {
                      const radixValidatorPos = findValidator.call(inputmask, opts.radixPoint, maskset);
                      if (maskset.validPositions[radixValidatorPos]) {
                        maskset.validPositions[radixValidatorPos].generatedInput = maskset.validPositions[radixValidatorPos].generated || false;
                      }
                      return {
                        caret: opts._radixDance && pos === radixPos - 1 ? radixPos + 1 : radixPos
                      };
                    }
                    if (opts.__financeInput === false) {
                      if (isSelection) {
                        if (opts.digitsOptional) {
                          return {
                            rewritePosition: caretPos.end
                          };
                        } else if (!opts.digitsOptional) {
                          if (caretPos.begin > radixPos && caretPos.end <= radixPos) {
                            if (c === opts.radixPoint) {
                              return {
                                insert: {
                                  pos: radixPos + 1,
                                  c: "0",
                                  fromIsValid: true
                                },
                                rewritePosition: radixPos
                              };
                            } else {
                              return {
                                rewritePosition: radixPos + 1
                              };
                            }
                          } else if (caretPos.begin < radixPos) {
                            return {
                              rewritePosition: caretPos.begin - 1
                            };
                          }
                        }
                      } else {
                        if (!opts.showMaskOnHover && !opts.showMaskOnFocus && !opts.digitsOptional && opts.digits > 0 && this.__valueGet.call(this.el) === "") {
                          return {
                            rewritePosition: radixPos
                          };
                        }
                        if (pos >= buffer.length - opts.prefix.length && opts.radixPoint !== "") {
                          const digitTest = new RegExp(opts.definitions["9"].validator);
                          if (!maskset.validPositions.some((vp) => vp && !vp.generatedInput && digitTest.test(vp.input))) {
                            return {
                              rewritePosition: radixPos !== -1 ? radixPos : 0
                            };
                          }
                        }
                      }
                    }
                    return {
                      rewritePosition: pos
                    };
                  },
                  postValidation: function(buffer, pos, c, currentResult, opts, maskset, strict, fromCheckval, fromAlternate) {
                    if (currentResult === false) return currentResult;
                    if (strict) return true;
                    if (opts.min !== null || opts.max !== null) {
                      const unmasked = opts.onUnMask(buffer.slice().reverse().join(""), void 0, $.extend({}, opts, {
                        unmaskAsNumber: true
                      }));
                      if (opts.min !== null && unmasked < opts.min && fromAlternate !== true && (unmasked.toString().length > opts.min.toString().length || // > instead of >= because we want to allow to type a bigger number
                      buffer[0] === opts.radixPoint || // disallow radixpoint when value is smaller than min
                      unmasked < 0)) {
                        return false;
                      }
                      if (opts.max !== null && opts.max >= 0 && unmasked > opts.max) {
                        return opts.SetMaxOnOverflow ? {
                          refreshFromBuffer: true,
                          buffer: alignDigits(opts.max.toString().replace(".", opts.radixPoint).split(""), opts.digits, opts).reverse()
                        } : false;
                      }
                    }
                    return currentResult;
                  },
                  onUnMask: function(maskedValue, unmaskedValue, opts) {
                    if (unmaskedValue === "" && opts.nullable === true) {
                      return unmaskedValue;
                    }
                    let processValue = maskedValue.replace(opts.prefix, "");
                    processValue = processValue.replace(opts.suffix, "");
                    processValue = processValue.replace(new RegExp((0, _escapeRegex.escapeRegex)(opts.groupSeparator), "g"), "");
                    if (opts.placeholder.charAt(0) !== "") {
                      processValue = processValue.replace(new RegExp(opts.placeholder.charAt(0), "g"), "0");
                    }
                    if (opts.unmaskAsNumber) {
                      if (opts.radixPoint !== "" && processValue.indexOf(opts.radixPoint) !== -1) processValue = processValue.replace(_escapeRegex.escapeRegex.call(this, opts.radixPoint), ".");
                      processValue = processValue.replace(new RegExp("^" + (0, _escapeRegex.escapeRegex)(opts.negationSymbol.front)), "-");
                      processValue = processValue.replace(new RegExp((0, _escapeRegex.escapeRegex)(opts.negationSymbol.back) + "$"), "");
                      return Number(processValue);
                    }
                    return processValue;
                  },
                  isComplete: function(buffer, opts) {
                    let maskedValue = (opts.numericInput ? buffer.slice().reverse() : buffer).join("");
                    maskedValue = maskedValue.replace(new RegExp("^" + (0, _escapeRegex.escapeRegex)(opts.negationSymbol.front)), "-");
                    maskedValue = maskedValue.replace(new RegExp((0, _escapeRegex.escapeRegex)(opts.negationSymbol.back) + "$"), "");
                    maskedValue = maskedValue.replace(opts.prefix, "");
                    maskedValue = maskedValue.replace(opts.suffix, "");
                    maskedValue = maskedValue.replace(new RegExp((0, _escapeRegex.escapeRegex)(opts.groupSeparator) + "([0-9]{3})", "g"), "$1");
                    if (opts.radixPoint === ",") maskedValue = maskedValue.replace((0, _escapeRegex.escapeRegex)(opts.radixPoint), ".");
                    return isFinite(maskedValue);
                  },
                  onBeforeMask: function(initialValue, opts) {
                    initialValue = initialValue ?? "";
                    const radixPoint = opts.radixPoint || ",";
                    if (isFinite(opts.digits)) opts.digits = parseInt(opts.digits);
                    if ((typeof initialValue === "number" || opts.inputType === "number") && radixPoint !== "") {
                      initialValue = initialValue.toString().replace(".", radixPoint);
                    }
                    const isNegative = initialValue.charAt(0) === "-" || initialValue.charAt(0) === opts.negationSymbol.front, valueParts = initialValue.split(radixPoint), integerPart = valueParts[0].replace(/[^\-0-9]/g, ""), decimalPart = valueParts.length > 1 ? valueParts[1].replace(/[^0-9]/g, "") : "", forceDigits = valueParts.length > 1;
                    initialValue = integerPart + (decimalPart !== "" ? radixPoint + decimalPart : decimalPart);
                    let digits = 0;
                    if (radixPoint !== "") {
                      digits = !opts.digitsOptional ? opts.digits : opts.digits < decimalPart.length ? opts.digits : decimalPart.length;
                      if (decimalPart !== "" || !opts.digitsOptional) {
                        const digitsFactor = Math.pow(10, digits || 1);
                        initialValue = initialValue.replace((0, _escapeRegex.escapeRegex)(radixPoint), ".");
                        if (!isNaN(parseFloat(initialValue))) {
                          initialValue = (opts.roundingFN(parseFloat(initialValue) * digitsFactor) / digitsFactor).toFixed(digits);
                        }
                        initialValue = initialValue.toString().replace(".", radixPoint);
                      }
                    }
                    if (opts.digits === 0 && initialValue.indexOf(radixPoint) !== -1) {
                      initialValue = initialValue.substring(0, initialValue.indexOf(radixPoint));
                    }
                    if (initialValue !== "" && (opts.min !== null || opts.max !== null)) {
                      const numberValue = initialValue.toString().replace(radixPoint, ".");
                      if (opts.min !== null && numberValue < opts.min) {
                        initialValue = opts.min.toString().replace(".", radixPoint);
                      } else if (opts.max !== null && numberValue > opts.max) {
                        initialValue = opts.max.toString().replace(".", radixPoint);
                      }
                    }
                    if (isNegative && initialValue.charAt(0) !== "-") {
                      initialValue = "-" + initialValue;
                    }
                    return alignDigits(initialValue.toString().split(""), digits, opts, forceDigits).join("");
                  },
                  onBeforeWrite: function(e, buffer, caretPos, opts) {
                    function stripBuffer(buffer2, stripRadix) {
                      if (opts.__financeInput !== false || stripRadix) {
                        var position = buffer2.indexOf(opts.radixPoint);
                        if (position !== -1) {
                          buffer2.splice(position, 1);
                        }
                      }
                      if (opts.groupSeparator !== "") {
                        while ((position = buffer2.indexOf(opts.groupSeparator)) !== -1) {
                          buffer2.splice(position, 1);
                        }
                      }
                      return buffer2;
                    }
                    let result, leadingzeroes;
                    if (opts.stripLeadingZeroes && (leadingzeroes = checkForLeadingZeroes(buffer, opts))) {
                      const caretNdx = buffer.join("").lastIndexOf(leadingzeroes[0].split("").reverse().join("")) - (leadingzeroes[0] == leadingzeroes.input ? 0 : 1), offset = leadingzeroes[0] == leadingzeroes.input ? 1 : 0;
                      for (let i = leadingzeroes[0].length - offset; i > 0; i--) {
                        this.maskset.validPositions.splice(caretNdx + i, 1);
                        delete buffer[caretNdx + i];
                      }
                    }
                    if (e) {
                      switch (e.type) {
                        case "blur":
                        case "checkval":
                          if (opts.min !== null || opts.max !== null) {
                            const unmasked = opts.onUnMask(buffer.slice().reverse().join(""), void 0, $.extend({}, opts, {
                              unmaskAsNumber: true
                            }));
                            if (opts.min !== null && unmasked < opts.min && buffer.join() !== "") {
                              return {
                                refreshFromBuffer: true,
                                buffer: alignDigits(opts.min.toString().replace(".", opts.radixPoint).split(""), opts.digits, opts).reverse()
                              };
                            } else if (opts.max !== null && unmasked > opts.max) {
                              return {
                                refreshFromBuffer: true,
                                buffer: alignDigits(opts.max.toString().replace(".", opts.radixPoint).split(""), opts.digits, opts).reverse()
                              };
                            }
                          }
                          if (buffer[buffer.length - 1] === opts.negationSymbol.front) {
                            const nmbrMtchs = new RegExp("(^" + (opts.negationSymbol.front != "" ? (0, _escapeRegex.escapeRegex)(opts.negationSymbol.front) + "?" : "") + (0, _escapeRegex.escapeRegex)(opts.prefix) + ")(.*)(" + (0, _escapeRegex.escapeRegex)(opts.suffix) + (opts.negationSymbol.back != "" ? (0, _escapeRegex.escapeRegex)(opts.negationSymbol.back) + "?" : "") + "$)").exec(stripBuffer(buffer.slice(), true).reverse().join("")), number = nmbrMtchs ? nmbrMtchs[2] : "";
                            if (number == 0) {
                              result = {
                                refreshFromBuffer: true,
                                buffer: [0]
                              };
                            }
                          } else if (opts.radixPoint !== "") {
                            const radixNDX = buffer.indexOf(opts.radixPoint);
                            if (radixNDX === opts.suffix.length) {
                              if (result && result.buffer) {
                                result.buffer.splice(0, 1 + opts.suffix.length);
                              } else {
                                buffer.splice(0, 1 + opts.suffix.length);
                                result = {
                                  refreshFromBuffer: true,
                                  buffer: stripBuffer(buffer)
                                };
                              }
                            }
                          }
                          if (opts.enforceDigitsOnBlur) {
                            result = result || {};
                            const bffr = (result && result.buffer || buffer).slice().reverse();
                            result.refreshFromBuffer = true;
                            result.buffer = alignDigits(bffr, opts.digits, opts, true).reverse();
                          }
                      }
                    }
                    return result;
                  },
                  onKeyDown: function(e, buffer, caretPos, opts) {
                    let $input = $(this), bffr;
                    if (e.location != 3) {
                      let pattern, c = e.key;
                      if (pattern = opts.shortcuts && opts.shortcuts[c]) {
                        if (pattern.length > 1) {
                          this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) * parseInt(pattern));
                          $input.trigger("setvalue");
                          return false;
                        }
                      }
                    }
                    if (e.ctrlKey) {
                      switch (e.key) {
                        case _keycode.keys.ArrowUp:
                          this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) + parseInt(opts.step));
                          $input.trigger("setvalue");
                          return false;
                        case _keycode.keys.ArrowDown:
                          this.inputmask.__valueSet.call(this, parseFloat(this.inputmask.unmaskedvalue()) - parseInt(opts.step));
                          $input.trigger("setvalue");
                          return false;
                      }
                    }
                    if (!e.shiftKey && (e.key === _keycode.keys.Delete || e.key === _keycode.keys.Backspace || e.key === _keycode.keys.BACKSPACE_SAFARI) && caretPos.begin !== buffer.length) {
                      if (buffer[e.key === _keycode.keys.Delete ? caretPos.begin - 1 : caretPos.end] === opts.negationSymbol.front) {
                        bffr = buffer.slice().reverse();
                        if (opts.negationSymbol.front !== "") bffr.shift();
                        if (opts.negationSymbol.back !== "") bffr.pop();
                        $input.trigger("setvalue", [bffr.join(""), caretPos.begin]);
                        return false;
                      } else if (opts._radixDance === true) {
                        const radixPos = buffer.indexOf(opts.radixPoint);
                        if (!opts.digitsOptional) {
                          if (radixPos !== -1 && (caretPos.begin < radixPos || caretPos.end < radixPos || e.key === _keycode.keys.Delete && (caretPos.begin === radixPos || caretPos.begin - 1 === radixPos))) {
                            let restoreCaretPos;
                            if (caretPos.begin === caretPos.end) {
                              if (e.key === _keycode.keys.Backspace || e.key === _keycode.keys.BACKSPACE_SAFARI) caretPos.begin++;
                              else if (e.key === _keycode.keys.Delete && caretPos.begin - 1 === radixPos) {
                                restoreCaretPos = $.extend({}, caretPos);
                                caretPos.begin--;
                                caretPos.end--;
                              }
                            }
                            bffr = buffer.slice().reverse();
                            bffr.splice(bffr.length - caretPos.begin, caretPos.begin - caretPos.end || 1);
                            if (e.key === _keycode.keys.Backspace || e.key === _keycode.keys.BACKSPACE_SAFARI) bffr.splice(bffr.length - caretPos.end + 1, 0, "0");
                            bffr = alignDigits(bffr, opts.digits, opts).join("");
                            if (restoreCaretPos) {
                              caretPos = restoreCaretPos;
                            }
                            $input.trigger("setvalue", [bffr, caretPos.begin >= bffr.length ? radixPos + 1 : caretPos.begin]);
                            return false;
                          }
                        } else if (radixPos === 0) {
                          bffr = buffer.slice().reverse();
                          bffr.pop();
                          $input.trigger("setvalue", [bffr.join(""), caretPos.begin >= bffr.length ? bffr.length : caretPos.begin]);
                          return false;
                        }
                      }
                    }
                  }
                },
                currency: {
                  prefix: "",
                  // "$ ",
                  groupSeparator: ",",
                  alias: "numeric",
                  digits: 2,
                  digitsOptional: false
                },
                decimal: {
                  alias: "numeric"
                },
                integer: {
                  alias: "numeric",
                  inputmode: "numeric",
                  digits: 0
                },
                percentage: {
                  alias: "numeric",
                  min: 0,
                  max: 100,
                  suffix: " %",
                  digits: 0,
                  allowMinus: false
                },
                indianns: {
                  // indian numbering system
                  alias: "numeric",
                  _mask: function(opts) {
                    return "(" + opts.groupSeparator + "99){*|1}(" + opts.groupSeparator + "999){1|1}";
                  },
                  groupSeparator: ",",
                  radixPoint: ".",
                  placeholder: "0",
                  digits: 2,
                  digitsOptional: false
                }
              });
            }),
            /* 30 */
            /***/
            (function(__unused_webpack_module, __unused_webpack_exports, __webpack_require__2) {
              var _window = _interopRequireDefault(__webpack_require__2(11));
              var _inputmask = _interopRequireDefault(__webpack_require__2(7));
              function _interopRequireDefault(e) {
                return e && e.__esModule ? e : { default: e };
              }
              const document2 = _window.default.document;
              if (document2 && document2.head && document2.head.attachShadow && _window.default.customElements && _window.default.customElements.get("input-mask") === void 0) {
                class InputmaskElement extends HTMLElement {
                  constructor() {
                    super();
                    const attributeNames = this.getAttributeNames(), shadow = this.attachShadow({
                      mode: "closed"
                    });
                    this.input = document2.createElement("input");
                    this.input.type = "text";
                    shadow.appendChild(this.input);
                    for (const attr in attributeNames) {
                      if (Object.prototype.hasOwnProperty.call(attributeNames, attr)) {
                        this.input.setAttribute(attributeNames[attr], this.getAttribute(attributeNames[attr]));
                      }
                    }
                    const im = new _inputmask.default();
                    im.dataAttribute = "";
                    im.mask(this.input);
                  }
                  attributeChangedCallback(attrName, oldVal, newVal) {
                    this.input.setAttribute(attrName, newVal);
                  }
                  // bind value
                  get value() {
                    return this.input.value;
                  }
                  set value(value) {
                    this.input.value = value;
                  }
                }
                _window.default.customElements.define("input-mask", InputmaskElement);
              }
            })
            /******/
          ];
          var __webpack_module_cache__ = {};
          function __webpack_require__(moduleId) {
            var cachedModule = __webpack_module_cache__[moduleId];
            if (cachedModule !== void 0) {
              return cachedModule.exports;
            }
            var module2 = __webpack_module_cache__[moduleId] = {
              /******/
              // no module.id needed
              /******/
              // no module.loaded needed
              /******/
              exports: {}
              /******/
            };
            __webpack_modules__[moduleId](module2, module2.exports, __webpack_require__);
            return module2.exports;
          }
          var __webpack_exports__ = {};
          !(function() {
            var exports2 = __webpack_exports__;
            Object.defineProperty(exports2, "__esModule", {
              value: true
            });
            exports2["default"] = void 0;
            __webpack_require__(1);
            __webpack_require__(2);
            __webpack_require__(3);
            __webpack_require__(4);
            __webpack_require__(5);
            __webpack_require__(6);
            __webpack_require__(27);
            __webpack_require__(29);
            __webpack_require__(30);
            var _inputmask2 = _interopRequireDefault(__webpack_require__(7));
            function _interopRequireDefault(e) {
              return e && e.__esModule ? e : { default: e };
            }
            var _default = exports2["default"] = _inputmask2.default;
          })();
          return __webpack_exports__;
        })()
      );
    });
  }
});

// <stdin>
init_define_aliases();
init_define_animLang();

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/js/app.js
init_define_aliases();
init_define_animLang();

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/js/common/functions.js
init_define_aliases();
init_define_animLang();
function ANIM(text, vars = "") {
  if (false) {
    if (define_animLang_default[text]) {
      if (Array.isArray(vars)) {
        let i = 0;
        text = define_animLang_default[text].replace(/@@/g, () => vars[i++]);
      } else {
        text = text.replace(text, define_animLang_default[text].replace("@@", vars));
      }
    }
    setTimeout(() => {
      if (text.startsWith("(!)")) {
        console.warn(text.replace("(!)", ""));
      } else if (text.startsWith("(!!)")) {
        console.error(text.replace("(!!)", ""));
      } else {
        console.log(text);
      }
    }, 0);
  }
}
var bodyLockStatus = true;
var bodyUnlock = (delay = 500) => {
  if (bodyLockStatus) {
    const lockPaddingElements = document.querySelectorAll("[data-anim-lp]");
    setTimeout(() => {
      lockPaddingElements.forEach((lockPaddingElement) => {
        lockPaddingElement.style.paddingRight = "";
      });
      document.body.style.paddingRight = "";
      document.documentElement.removeAttribute("data-anim-scrolllock");
    }, delay);
    bodyLockStatus = false;
    setTimeout(function() {
      bodyLockStatus = true;
    }, delay);
  }
};
var gotoBlock = (targetBlock, noHeader = false, speed = 500, offsetTop = 0) => {
  const targetBlockElement = document.querySelector(targetBlock);
  if (targetBlockElement) {
    let headerItem = "";
    let headerItemHeight = 0;
    if (noHeader) {
      headerItem = "header.header";
      const headerElement = document.querySelector(headerItem);
      if (!headerElement.classList.contains("--header-scroll")) {
        headerElement.style.cssText = `transition-duration: 0s;`;
        headerElement.classList.add("--header-scroll");
        headerItemHeight = headerElement.offsetHeight;
        headerElement.classList.remove("--header-scroll");
        setTimeout(() => {
          headerElement.style.cssText = ``;
        }, 0);
      } else {
        headerItemHeight = headerElement.offsetHeight;
      }
    }
    if (document.documentElement.hasAttribute("data-anim-menu-open")) {
      bodyUnlock();
      document.documentElement.removeAttribute("data-anim-menu-open");
    }
    let targetBlockElementPosition = targetBlockElement.getBoundingClientRect().top + scrollY;
    targetBlockElementPosition = headerItemHeight ? targetBlockElementPosition - headerItemHeight : targetBlockElementPosition;
    targetBlockElementPosition = offsetTop ? targetBlockElementPosition - offsetTop : targetBlockElementPosition;
    window.scrollTo({
      top: targetBlockElementPosition,
      behavior: "smooth"
    });
    ANIM(`_ANIM_SCROLLTO_GOTO`, targetBlock);
  } else {
    ANIM(`_ANIM_SCROLLTO_WARN`, targetBlock);
  }
};

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/js/common/bounce.js
init_define_aliases();
init_define_animLang();
var BOUNCE_SELECTOR = "[data-anim-bounce]";
var BOUNCE_CLASS = "--bouncing";
function playBounce(element) {
  element.classList.remove(BOUNCE_CLASS);
  void element.offsetWidth;
  element.classList.add(BOUNCE_CLASS);
}
function bounceInit() {
  document.addEventListener("click", (e) => {
    const element = e.target.closest(BOUNCE_SELECTOR);
    element ? playBounce(element) : null;
  });
  document.addEventListener("animationend", (e) => {
    e.target.matches?.(BOUNCE_SELECTOR) ? e.target.classList.remove(BOUNCE_CLASS) : null;
  });
}

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/js/app.js
bounceInit();

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/components/forms/form/form.js
init_define_aliases();
init_define_animLang();

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/components/forms/_functions.js
init_define_aliases();
init_define_animLang();
var formValidate = {
  getErrors(form) {
    ANIM(`_ANIM_FORM_VALIDATE`);
    let error = 0;
    const formRequiredItems = form.querySelectorAll("[required]");
    if (formRequiredItems.length) {
      formRequiredItems.forEach((formRequiredItem) => {
        if ((formRequiredItem.offsetParent !== null || formRequiredItem.tagName === "SELECT") && !formRequiredItem.disabled) {
          error += this.validateInput(formRequiredItem);
        }
      });
    }
    return error;
  },
  validateInput(formRequiredItem) {
    let error = 0;
    if (formRequiredItem.type === "email") {
      formRequiredItem.value = formRequiredItem.value.replace(" ", "");
      if (this.emailTest(formRequiredItem)) {
        this.addError(formRequiredItem);
        this.removeSuccess(formRequiredItem);
        error++;
      } else {
        this.removeError(formRequiredItem);
        this.addSuccess(formRequiredItem);
      }
    } else if (formRequiredItem.type === "checkbox" && !formRequiredItem.checked) {
      this.addError(formRequiredItem);
      this.removeSuccess(formRequiredItem);
      error++;
    } else {
      if (!formRequiredItem.value.trim()) {
        this.addError(formRequiredItem);
        this.removeSuccess(formRequiredItem);
        error++;
      } else {
        this.removeError(formRequiredItem);
        this.addSuccess(formRequiredItem);
      }
    }
    return error;
  },
  addError(formRequiredItem) {
    formRequiredItem.classList.add("--form-error");
    formRequiredItem.parentElement.classList.add("--form-error");
    const inputError = formRequiredItem.parentElement.querySelector(
      "[data-anim-form-error]"
    );
    if (inputError) formRequiredItem.parentElement.removeChild(inputError);
    if (formRequiredItem.dataset.animFormErrtext) {
      formRequiredItem.parentElement.insertAdjacentHTML(
        "beforeend",
        `<div data-anim-form-error>${formRequiredItem.dataset.animFormErrtext}</div>`
      );
    }
  },
  removeError(formRequiredItem) {
    formRequiredItem.classList.remove("--form-error");
    formRequiredItem.parentElement.classList.remove("--form-error");
    const errNode = formRequiredItem.parentElement.querySelector(
      "[data-anim-form-error]"
    );
    if (errNode) formRequiredItem.parentElement.removeChild(errNode);
  },
  addSuccess(formRequiredItem) {
    formRequiredItem.classList.add("--form-success");
    formRequiredItem.parentElement.classList.add("--form-success");
  },
  removeSuccess(formRequiredItem) {
    formRequiredItem.classList.remove("--form-success");
    formRequiredItem.parentElement.classList.remove("--form-success");
  },
  removeFocus(formRequiredItem) {
    formRequiredItem.classList.remove("--form-focus");
    formRequiredItem.parentElement.classList.remove("--form-focus");
  },
  formClean(form) {
    form.reset();
    setTimeout(() => {
      const inputs = form.querySelectorAll("input,textarea");
      for (let index = 0; index < inputs.length; index++) {
        const el = inputs[index];
        formValidate.removeFocus(el);
        formValidate.removeSuccess(el);
        formValidate.removeError(el);
      }
      const checkboxes = form.querySelectorAll('input[type="checkbox"]');
      if (checkboxes.length) {
        checkboxes.forEach((checkbox) => {
          checkbox.checked = false;
        });
      }
      if (window["animSelect"]) {
        const selects = form.querySelectorAll("select[data-anim-select]");
        if (selects.length) {
          selects.forEach((select) => {
            window["animSelect"].selectBuild(select);
          });
        }
      }
    }, 0);
  },
  emailTest(formRequiredItem) {
    return !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,8})+$/.test(
      formRequiredItem.value
    );
  }
};

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/components/forms/form/form.js
function formInit() {
  function formSubmit() {
    const forms = document.forms;
    if (forms.length) {
      for (const form of forms) {
        !form.hasAttribute("data-anim-form-novalidate") ? form.setAttribute("novalidate", true) : null;
        form.addEventListener("submit", function(e) {
          const form2 = e.target;
          formSubmitAction(form2, e);
        });
        form.addEventListener("reset", function(e) {
          const form2 = e.target;
          formValidate.formClean(form2);
        });
      }
    }
    async function formSubmitAction(form, e) {
      const error = formValidate.getErrors(form);
      if (error === 0) {
        if (form.dataset.animForm === "ajax") {
          e.preventDefault();
          const formAction = form.getAttribute("action") ? form.getAttribute("action").trim() : "#";
          const formMethod = form.getAttribute("method") ? form.getAttribute("method").trim() : "GET";
          const formData = new FormData(form);
          form.classList.add("--sending");
          const response = await fetch(formAction, {
            method: formMethod,
            body: formData
          });
          if (response.ok) {
            let responseResult = await response.json();
            form.classList.remove("--sending");
            formSent(form, responseResult);
          } else {
            ANIM("_ANIM_FORM_AJAX_ERR");
            form.classList.remove("--sending");
          }
        } else if (form.dataset.animForm === "dev") {
          e.preventDefault();
          formSent(form);
        }
      } else {
        e.preventDefault();
        if (form.querySelector(".--form-error") && form.hasAttribute("data-anim-form-gotoerr")) {
          const formGoToErrorClass = form.dataset.animFormGotoerr ? form.dataset.animFormGotoerr : ".--form-error";
          gotoBlock(formGoToErrorClass);
        }
      }
    }
    function formSent(form, responseResult = ``) {
      document.dispatchEvent(
        new CustomEvent("formSent", {
          detail: {
            form
          }
        })
      );
      setTimeout(() => {
        if (window.animPopup) {
          const popup = form.dataset.animFormPopup;
          popup ? window.animPopup.open(popup) : null;
        }
      }, 0);
      formValidate.formClean(form);
      ANIM(`_ANIM_FORM_SEND`);
    }
  }
  function formFieldsInit() {
    document.body.addEventListener("focusin", function(e) {
      const targetElement = e.target;
      if (targetElement.tagName === "INPUT" || targetElement.tagName === "TEXTAREA") {
        if (!targetElement.hasAttribute("data-anim-form-nofocus")) {
          targetElement.classList.add("--form-focus");
          targetElement.parentElement.classList.add("--form-focus");
        }
        targetElement.hasAttribute("data-anim-form-validatenow") ? formValidate.removeError(targetElement) : null;
      }
    });
    document.body.addEventListener("focusout", function(e) {
      const targetElement = e.target;
      if (targetElement.tagName === "INPUT" || targetElement.tagName === "TEXTAREA") {
        if (!targetElement.hasAttribute("data-anim-form-nofocus")) {
          targetElement.classList.remove("--form-focus");
          targetElement.parentElement.classList.remove("--form-focus");
        }
        targetElement.hasAttribute("data-anim-form-validatenow") ? formValidate.validateInput(targetElement) : null;
      }
    });
  }
  formSubmit();
  formFieldsInit();
}
document.querySelector("[data-anim-form]") ? window.addEventListener("load", formInit) : null\u044A;

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/components/forms/input/input.js
init_define_aliases();
init_define_animLang();

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/components/forms/input/plugins/autoheight.js
init_define_aliases();
init_define_animLang();
var autoHeight = () => {
  const textareas = document.querySelectorAll(
    "textarea[data-anim-input-autoheight]"
  );
  if (textareas.length) {
    let setHeight = function(textarea, height) {
      textarea.style.height = `${height}px`;
    };
    textareas.forEach((textarea) => {
      const startHeight = textarea.hasAttribute("data-anim-input-autoheight-min") ? Number(textarea.dataset.animInputAutoheightMin) : Number(textarea.offsetHeight);
      const maxHeight = textarea.hasAttribute("data-anim-input-autoheight-max") ? Number(textarea.dataset.animInputAutoheightMax) : Infinity;
      setHeight(textarea, Math.min(startHeight, maxHeight));
      textarea.addEventListener("input", () => {
        if (textarea.scrollHeight > startHeight) {
          textarea.style.height = `auto`;
          setHeight(
            textarea,
            Math.min(Math.max(textarea.scrollHeight, startHeight), maxHeight)
          );
        }
      });
    });
  }
};
document.querySelector("textarea[data-anim-input-autoheight]") ? window.addEventListener("load", autoHeight) : null;

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/components/forms/input/plugins/mask.js
init_define_aliases();
init_define_animLang();
var import_inputmask_min = __toESM(require_inputmask_min(), 1);
function inputMask() {
  const inputMasks = document.querySelectorAll("input[data-anim-input-mask]");
  inputMasks.forEach((inputMask2) => {
    Inputmask({ mask: `${inputMask2.dataset.animInputMask}` }).mask(inputMask2);
  });
}
document.querySelector("input[data-anim-input-mask]") ? window.addEventListener("load", inputMask) : null;

// animation-library/source-references/jagadeeswar-reddy-kannam-main/src/components/forms/input/plugins/viewpass.js
init_define_aliases();
init_define_animLang();
function viewPass() {
  document.addEventListener("click", function(e) {
    let targetElement = e.target;
    if (targetElement.closest("[data-anim-input-viewpass]")) {
      let inputType = targetElement.classList.contains("--viewpass-active") ? "password" : "text";
      targetElement.parentElement.querySelector("input").setAttribute("type", inputType);
      targetElement.classList.toggle("--viewpass-active");
    }
  });
}
document.querySelector("[data-anim-input-viewpass]") ? window.addEventListener("load", viewPass) : null;

// animation-library/node_modules/gsap/index.js
init_define_aliases();
init_define_animLang();

// animation-library/node_modules/gsap/gsap-core.js
init_define_aliases();
init_define_animLang();
function _assertThisInitialized(self2) {
  if (self2 === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return self2;
}
function _inheritsLoose(subClass, superClass) {
  subClass.prototype = Object.create(superClass.prototype);
  subClass.prototype.constructor = subClass;
  subClass.__proto__ = superClass;
}
var _config = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
};
var _defaults = {
  duration: 0.5,
  overwrite: false,
  delay: 0
};
var _suppressOverwrites;
var _reverting;
var _context;
var _bigNum = 1e8;
var _tinyNum = 1 / _bigNum;
var _2PI = Math.PI * 2;
var _HALF_PI = _2PI / 4;
var _gsID = 0;
var _sqrt = Math.sqrt;
var _cos = Math.cos;
var _sin = Math.sin;
var _isString = function _isString2(value) {
  return typeof value === "string";
};
var _isFunction = function _isFunction2(value) {
  return typeof value === "function";
};
var _isNumber = function _isNumber2(value) {
  return typeof value === "number";
};
var _isUndefined = function _isUndefined2(value) {
  return typeof value === "undefined";
};
var _isObject = function _isObject2(value) {
  return typeof value === "object";
};
var _isNotFalse = function _isNotFalse2(value) {
  return value !== false;
};
var _windowExists = function _windowExists2() {
  return typeof window !== "undefined";
};
var _isFuncOrString = function _isFuncOrString2(value) {
  return _isFunction(value) || _isString(value);
};
var _isTypedArray = typeof ArrayBuffer === "function" && ArrayBuffer.isView || function() {
};
var _isArray = Array.isArray;
var _strictNumExp = /(?:-?\.?\d|\.)+/gi;
var _numExp = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g;
var _numWithUnitExp = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g;
var _complexStringNumExp = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi;
var _relExp = /[+-]=-?[.\d]+/;
var _delimitedValueExp = /[^,'"\[\]\s]+/gi;
var _unitExp = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i;
var _globalTimeline;
var _win;
var _coreInitted;
var _doc;
var _globals = {};
var _installScope = {};
var _coreReady;
var _install = function _install2(scope) {
  return (_installScope = _merge(scope, _globals)) && gsap;
};
var _missingPlugin = function _missingPlugin2(property, value) {
  return console.warn("Invalid property", property, "set to", value, "Missing plugin? gsap.registerPlugin()");
};
var _warn = function _warn2(message, suppress) {
  return !suppress && console.warn(message);
};
var _addGlobal = function _addGlobal2(name, obj) {
  return name && (_globals[name] = obj) && _installScope && (_installScope[name] = obj) || _globals;
};
var _emptyFunc = function _emptyFunc2() {
  return 0;
};
var _startAtRevertConfig = {
  suppressEvents: true,
  isStart: true,
  kill: false
};
var _revertConfigNoKill = {
  suppressEvents: true,
  kill: false
};
var _revertConfig = {
  suppressEvents: true
};
var _reservedProps = {};
var _lazyTweens = [];
var _lazyLookup = {};
var _lastRenderedFrame;
var _plugins = {};
var _effects = {};
var _nextGCFrame = 30;
var _harnessPlugins = [];
var _callbackNames = "";
var _harness = function _harness2(targets) {
  var target = targets[0], harnessPlugin, i;
  _isObject(target) || _isFunction(target) || (targets = [targets]);
  if (!(harnessPlugin = (target._gsap || {}).harness)) {
    i = _harnessPlugins.length;
    while (i-- && !_harnessPlugins[i].targetTest(target)) {
    }
    harnessPlugin = _harnessPlugins[i];
  }
  i = targets.length;
  while (i--) {
    targets[i] && (targets[i]._gsap || (targets[i]._gsap = new GSCache(targets[i], harnessPlugin))) || targets.splice(i, 1);
  }
  return targets;
};
var _getCache = function _getCache2(target) {
  return target._gsap || _harness(toArray(target))[0]._gsap;
};
var _getProperty = function _getProperty2(target, property, v) {
  return (v = target[property]) && _isFunction(v) ? target[property]() : _isUndefined(v) && target.getAttribute && target.getAttribute(property) || v;
};
var _forEachName = function _forEachName2(names, func) {
  return (names = names.split(",")).forEach(func) || names;
};
var _round = function _round2(value) {
  return Math.round(value * 1e5) / 1e5 || 0;
};
var _roundPrecise = function _roundPrecise2(value) {
  return Math.round(value * 1e7) / 1e7 || 0;
};
var _parseRelative = function _parseRelative2(start, value) {
  var operator = value.charAt(0), end = parseFloat(value.substr(2));
  start = parseFloat(start);
  return operator === "+" ? start + end : operator === "-" ? start - end : operator === "*" ? start * end : start / end;
};
var _arrayContainsAny = function _arrayContainsAny2(toSearch, toFind) {
  var l = toFind.length, i = 0;
  for (; toSearch.indexOf(toFind[i]) < 0 && ++i < l; ) {
  }
  return i < l;
};
var _lazyRender = function _lazyRender2() {
  var l = _lazyTweens.length, a = _lazyTweens.slice(0), i, tween;
  _lazyLookup = {};
  _lazyTweens.length = 0;
  for (i = 0; i < l; i++) {
    tween = a[i];
    tween && tween._lazy && (tween.render(tween._lazy[0], tween._lazy[1], true)._lazy = 0);
  }
};
var _isRevertWorthy = function _isRevertWorthy2(animation) {
  return !!(animation._initted || animation._startAt || animation.add);
};
var _lazySafeRender = function _lazySafeRender2(animation, time, suppressEvents, force) {
  _lazyTweens.length && !_reverting && _lazyRender();
  animation.render(time, suppressEvents, force || !!(_reverting && time < 0 && _isRevertWorthy(animation)));
  _lazyTweens.length && !_reverting && _lazyRender();
};
var _numericIfPossible = function _numericIfPossible2(value) {
  var n = parseFloat(value);
  return (n || n === 0) && (value + "").match(_delimitedValueExp).length < 2 ? n : _isString(value) ? value.trim() : value;
};
var _passThrough = function _passThrough2(p) {
  return p;
};
var _setDefaults = function _setDefaults2(obj, defaults2) {
  for (var p in defaults2) {
    p in obj || (obj[p] = defaults2[p]);
  }
  return obj;
};
var _setKeyframeDefaults = function _setKeyframeDefaults2(excludeDuration) {
  return function(obj, defaults2) {
    for (var p in defaults2) {
      p in obj || p === "duration" && excludeDuration || p === "ease" || (obj[p] = defaults2[p]);
    }
  };
};
var _merge = function _merge2(base, toMerge) {
  for (var p in toMerge) {
    base[p] = toMerge[p];
  }
  return base;
};
var _mergeDeep = function _mergeDeep2(base, toMerge) {
  for (var p in toMerge) {
    p !== "__proto__" && p !== "constructor" && p !== "prototype" && (base[p] = _isObject(toMerge[p]) ? _mergeDeep2(base[p] || (base[p] = {}), toMerge[p]) : toMerge[p]);
  }
  return base;
};
var _copyExcluding = function _copyExcluding2(obj, excluding) {
  var copy = {}, p;
  for (p in obj) {
    p in excluding || (copy[p] = obj[p]);
  }
  return copy;
};
var _inheritDefaults = function _inheritDefaults2(vars) {
  var parent = vars.parent || _globalTimeline, func = vars.keyframes ? _setKeyframeDefaults(_isArray(vars.keyframes)) : _setDefaults;
  if (_isNotFalse(vars.inherit)) {
    while (parent) {
      func(vars, parent.vars.defaults);
      parent = parent.parent || parent._dp;
    }
  }
  return vars;
};
var _arraysMatch = function _arraysMatch2(a1, a2) {
  var i = a1.length, match = i === a2.length;
  while (match && i-- && a1[i] === a2[i]) {
  }
  return i < 0;
};
var _addLinkedListItem = function _addLinkedListItem2(parent, child, firstProp, lastProp, sortBy) {
  if (firstProp === void 0) {
    firstProp = "_first";
  }
  if (lastProp === void 0) {
    lastProp = "_last";
  }
  var prev = parent[lastProp], t;
  if (sortBy) {
    t = child[sortBy];
    while (prev && prev[sortBy] > t) {
      prev = prev._prev;
    }
  }
  if (prev) {
    child._next = prev._next;
    prev._next = child;
  } else {
    child._next = parent[firstProp];
    parent[firstProp] = child;
  }
  if (child._next) {
    child._next._prev = child;
  } else {
    parent[lastProp] = child;
  }
  child._prev = prev;
  child.parent = child._dp = parent;
  return child;
};
var _removeLinkedListItem = function _removeLinkedListItem2(parent, child, firstProp, lastProp) {
  if (firstProp === void 0) {
    firstProp = "_first";
  }
  if (lastProp === void 0) {
    lastProp = "_last";
  }
  var prev = child._prev, next = child._next;
  if (prev) {
    prev._next = next;
  } else if (parent[firstProp] === child) {
    parent[firstProp] = next;
  }
  if (next) {
    next._prev = prev;
  } else if (parent[lastProp] === child) {
    parent[lastProp] = prev;
  }
  child._next = child._prev = child.parent = null;
};
var _removeFromParent = function _removeFromParent2(child, onlyIfParentHasAutoRemove) {
  child.parent && (!onlyIfParentHasAutoRemove || child.parent.autoRemoveChildren) && child.parent.remove && child.parent.remove(child);
  child._act = 0;
};
var _uncache = function _uncache2(animation, child) {
  if (animation && (!child || child._end > animation._dur || child._start < 0)) {
    var a = animation;
    while (a) {
      a._dirty = 1;
      a = a.parent;
    }
  }
  return animation;
};
var _recacheAncestors = function _recacheAncestors2(animation) {
  var parent = animation.parent;
  while (parent && parent.parent) {
    parent._dirty = 1;
    parent.totalDuration();
    parent = parent.parent;
  }
  return animation;
};
var _rewindStartAt = function _rewindStartAt2(tween, totalTime, suppressEvents, force) {
  return tween._startAt && (_reverting ? tween._startAt.revert(_revertConfigNoKill) : tween.vars.immediateRender && !tween.vars.autoRevert || tween._startAt.render(totalTime, true, force));
};
var _hasNoPausedAncestors = function _hasNoPausedAncestors2(animation) {
  return !animation || animation._ts && _hasNoPausedAncestors2(animation.parent);
};
var _elapsedCycleDuration = function _elapsedCycleDuration2(animation) {
  return animation._repeat ? _animationCycle(animation._tTime, animation = animation.duration() + animation._rDelay) * animation : 0;
};
var _animationCycle = function _animationCycle2(tTime, cycleDuration) {
  var whole = Math.floor(tTime = _roundPrecise(tTime / cycleDuration));
  return tTime && whole === tTime ? whole - 1 : whole;
};
var _parentToChildTotalTime = function _parentToChildTotalTime2(parentTime, child) {
  return (parentTime - child._start) * child._ts + (child._ts >= 0 ? 0 : child._dirty ? child.totalDuration() : child._tDur);
};
var _setEnd = function _setEnd2(animation) {
  return animation._end = _roundPrecise(animation._start + (animation._tDur / Math.abs(animation._ts || animation._rts || _tinyNum) || 0));
};
var _alignPlayhead = function _alignPlayhead2(animation, totalTime) {
  var parent = animation._dp;
  if (parent && parent.smoothChildTiming && animation._ts) {
    animation._start = _roundPrecise(parent._time - (animation._ts > 0 ? totalTime / animation._ts : ((animation._dirty ? animation.totalDuration() : animation._tDur) - totalTime) / -animation._ts));
    _setEnd(animation);
    parent._dirty || _uncache(parent, animation);
  }
  return animation;
};
var _postAddChecks = function _postAddChecks2(timeline2, child) {
  var t;
  if (child._time || !child._dur && child._initted || child._start < timeline2._time && (child._dur || !child.add)) {
    t = _parentToChildTotalTime(timeline2.rawTime(), child);
    if (!child._dur || _clamp(0, child.totalDuration(), t) - child._tTime > _tinyNum) {
      child.render(t, true);
    }
  }
  if (_uncache(timeline2, child)._dp && timeline2._initted && timeline2._time >= timeline2._dur && timeline2._ts) {
    if (timeline2._dur < timeline2.duration()) {
      t = timeline2;
      while (t._dp) {
        t.rawTime() >= 0 && t.totalTime(t._tTime);
        t = t._dp;
      }
    }
    timeline2._zTime = -_tinyNum;
  }
};
var _addToTimeline = function _addToTimeline2(timeline2, child, position, skipChecks) {
  child.parent && _removeFromParent(child);
  child._start = _roundPrecise((_isNumber(position) ? position : position || timeline2 !== _globalTimeline ? _parsePosition(timeline2, position, child) : timeline2._time) + child._delay);
  child._end = _roundPrecise(child._start + (child.totalDuration() / Math.abs(child.timeScale()) || 0));
  _addLinkedListItem(timeline2, child, "_first", "_last", timeline2._sort ? "_start" : 0);
  _isFromOrFromStart(child) || (timeline2._recent = child);
  skipChecks || _postAddChecks(timeline2, child);
  timeline2._ts < 0 && _alignPlayhead(timeline2, timeline2._tTime);
  return timeline2;
};
var _scrollTrigger = function _scrollTrigger2(animation, trigger) {
  return (_globals.ScrollTrigger || _missingPlugin("scrollTrigger", trigger)) && _globals.ScrollTrigger.create(trigger, animation);
};
var _attemptInitTween = function _attemptInitTween2(tween, time, force, suppressEvents, tTime) {
  _initTween(tween, time, tTime);
  if (!tween._initted) {
    return 1;
  }
  if (!force && tween._pt && !_reverting && (tween._dur && tween.vars.lazy !== false || !tween._dur && tween.vars.lazy) && _lastRenderedFrame !== _ticker.frame) {
    _lazyTweens.push(tween);
    tween._lazy = [tTime, suppressEvents];
    return 1;
  }
};
var _parentPlayheadIsBeforeStart = function _parentPlayheadIsBeforeStart2(_ref) {
  var parent = _ref.parent;
  return parent && parent._ts && parent._initted && !parent._lock && (parent.rawTime() < 0 || _parentPlayheadIsBeforeStart2(parent));
};
var _isFromOrFromStart = function _isFromOrFromStart2(_ref2) {
  var data = _ref2.data;
  return data === "isFromStart" || data === "isStart";
};
var _renderZeroDurationTween = function _renderZeroDurationTween2(tween, totalTime, suppressEvents, force) {
  var prevRatio = tween.ratio, ratio = totalTime < 0 || !totalTime && (!tween._start && _parentPlayheadIsBeforeStart(tween) && !(!tween._initted && _isFromOrFromStart(tween)) || (tween._ts < 0 || tween._dp._ts < 0) && !_isFromOrFromStart(tween)) ? 0 : 1, repeatDelay = tween._rDelay, tTime = 0, pt, iteration, prevIteration;
  if (repeatDelay && tween._repeat) {
    tTime = _clamp(0, tween._tDur, totalTime);
    iteration = _animationCycle(tTime, repeatDelay);
    tween._yoyo && iteration & 1 && (ratio = 1 - ratio);
    if (iteration !== _animationCycle(tween._tTime, repeatDelay)) {
      prevRatio = 1 - ratio;
      tween.vars.repeatRefresh && tween._initted && tween.invalidate();
    }
  }
  if (ratio !== prevRatio || _reverting || force || tween._zTime === _tinyNum || !totalTime && tween._zTime) {
    if (!tween._initted && _attemptInitTween(tween, totalTime, force, suppressEvents, tTime)) {
      return;
    }
    prevIteration = tween._zTime;
    tween._zTime = totalTime || (suppressEvents ? _tinyNum : 0);
    suppressEvents || (suppressEvents = totalTime && !prevIteration);
    tween.ratio = ratio;
    tween._from && (ratio = 1 - ratio);
    tween._time = 0;
    tween._tTime = tTime;
    pt = tween._pt;
    while (pt) {
      pt.r(ratio, pt.d);
      pt = pt._next;
    }
    totalTime < 0 && _rewindStartAt(tween, totalTime, suppressEvents, true);
    tween._onUpdate && !suppressEvents && _callback(tween, "onUpdate");
    tTime && tween._repeat && !suppressEvents && tween.parent && _callback(tween, "onRepeat");
    if ((totalTime >= tween._tDur || totalTime < 0) && tween.ratio === ratio) {
      ratio && _removeFromParent(tween, 1);
      if (!suppressEvents && !_reverting) {
        _callback(tween, ratio ? "onComplete" : "onReverseComplete", true);
        tween._prom && tween._prom();
      }
    }
  } else if (!tween._zTime) {
    tween._zTime = totalTime;
  }
};
var _findNextPauseTween = function _findNextPauseTween2(animation, prevTime, time) {
  var child;
  if (time > prevTime) {
    child = animation._first;
    while (child && child._start <= time) {
      if (child.data === "isPause" && child._start > prevTime) {
        return child;
      }
      child = child._next;
    }
  } else {
    child = animation._last;
    while (child && child._start >= time) {
      if (child.data === "isPause" && child._start < prevTime) {
        return child;
      }
      child = child._prev;
    }
  }
};
var _setDuration = function _setDuration2(animation, duration, skipUncache, leavePlayhead) {
  var repeat = animation._repeat, dur = _roundPrecise(duration) || 0, totalProgress = animation._tTime / animation._tDur;
  totalProgress && !leavePlayhead && (animation._time *= dur / animation._dur);
  animation._dur = dur;
  animation._tDur = !repeat ? dur : repeat < 0 ? 1e10 : _roundPrecise(dur * (repeat + 1) + animation._rDelay * repeat);
  totalProgress > 0 && !leavePlayhead && _alignPlayhead(animation, animation._tTime = animation._tDur * totalProgress);
  animation.parent && _setEnd(animation);
  skipUncache || _uncache(animation.parent, animation);
  return animation;
};
var _onUpdateTotalDuration = function _onUpdateTotalDuration2(animation) {
  return animation instanceof Timeline ? _uncache(animation) : _setDuration(animation, animation._dur);
};
var _zeroPosition = {
  _start: 0,
  endTime: _emptyFunc,
  totalDuration: _emptyFunc
};
var _parsePosition = function _parsePosition2(animation, position, percentAnimation) {
  var labels = animation.labels, recent = animation._recent || _zeroPosition, clippedDuration = animation.duration() >= _bigNum ? recent.endTime(false) : animation._dur, i, offset, isPercent;
  if (_isString(position) && (isNaN(position) || position in labels)) {
    offset = position.charAt(0);
    isPercent = position.substr(-1) === "%";
    i = position.indexOf("=");
    if (offset === "<" || offset === ">") {
      i >= 0 && (position = position.replace(/=/, ""));
      return (offset === "<" ? recent._start : recent.endTime(recent._repeat >= 0)) + (parseFloat(position.substr(1)) || 0) * (isPercent ? (i < 0 ? recent : percentAnimation).totalDuration() / 100 : 1);
    }
    if (i < 0) {
      position in labels || (labels[position] = clippedDuration);
      return labels[position];
    }
    offset = parseFloat(position.charAt(i - 1) + position.substr(i + 1));
    if (isPercent && percentAnimation) {
      offset = offset / 100 * (_isArray(percentAnimation) ? percentAnimation[0] : percentAnimation).totalDuration();
    }
    return i > 1 ? _parsePosition2(animation, position.substr(0, i - 1), percentAnimation) + offset : clippedDuration + offset;
  }
  return position == null ? clippedDuration : +position;
};
var _createTweenType = function _createTweenType2(type, params, timeline2) {
  var isLegacy = _isNumber(params[1]), varsIndex = (isLegacy ? 2 : 1) + (type < 2 ? 0 : 1), vars = params[varsIndex], irVars, parent;
  isLegacy && (vars.duration = params[1]);
  vars.parent = timeline2;
  if (type) {
    irVars = vars;
    parent = timeline2;
    while (parent && !("immediateRender" in irVars)) {
      irVars = parent.vars.defaults || {};
      parent = _isNotFalse(parent.vars.inherit) && parent.parent;
    }
    vars.immediateRender = _isNotFalse(irVars.immediateRender);
    type < 2 ? vars.runBackwards = 1 : vars.startAt = params[varsIndex - 1];
  }
  return new Tween(params[0], vars, params[varsIndex + 1]);
};
var _conditionalReturn = function _conditionalReturn2(value, func) {
  return value || value === 0 ? func(value) : func;
};
var _clamp = function _clamp2(min, max, value) {
  return value < min ? min : value > max ? max : value;
};
var getUnit = function getUnit2(value, v) {
  return !_isString(value) || !(v = _unitExp.exec(value)) ? "" : v[1];
};
var clamp = function clamp2(min, max, value) {
  return _conditionalReturn(value, function(v) {
    return _clamp(min, max, v);
  });
};
var _slice = [].slice;
var _isArrayLike = function _isArrayLike2(value, nonEmpty) {
  return value && _isObject(value) && "length" in value && (!nonEmpty && !value.length || value.length - 1 in value && _isObject(value[0])) && !value.nodeType && value !== _win;
};
var _flatten = function _flatten2(ar, leaveStrings, accumulator) {
  if (accumulator === void 0) {
    accumulator = [];
  }
  return ar.forEach(function(value) {
    var _accumulator;
    return _isString(value) && !leaveStrings || _isArrayLike(value, 1) ? (_accumulator = accumulator).push.apply(_accumulator, toArray(value)) : accumulator.push(value);
  }) || accumulator;
};
var toArray = function toArray2(value, scope, leaveStrings) {
  return _context && !scope && _context.selector ? _context.selector(value) : _isString(value) && !leaveStrings && (_coreInitted || !_wake()) ? _slice.call((scope || _doc).querySelectorAll(value), 0) : _isArray(value) ? _flatten(value, leaveStrings) : _isArrayLike(value) ? _slice.call(value, 0) : value ? [value] : [];
};
var selector = function selector2(value) {
  value = toArray(value)[0] || _warn("Invalid scope") || {};
  return function(v) {
    var el = value.current || value.nativeElement || value;
    return toArray(v, el.querySelectorAll ? el : el === value ? _warn("Invalid scope") || _doc.createElement("div") : value);
  };
};
var shuffle = function shuffle2(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
};
var distribute = function distribute2(v) {
  if (_isFunction(v)) {
    return v;
  }
  var vars = _isObject(v) ? v : {
    each: v
  }, ease = _parseEase(vars.ease), from = vars.from || 0, base = parseFloat(vars.base) || 0, cache = {}, isDecimal = from > 0 && from < 1, ratios = isNaN(from) || isDecimal, axis = vars.axis, ratioX = from, ratioY = from;
  if (_isString(from)) {
    ratioX = ratioY = {
      center: 0.5,
      edges: 0.5,
      end: 1
    }[from] || 0;
  } else if (!isDecimal && ratios) {
    ratioX = from[0];
    ratioY = from[1];
  }
  return function(i, target, a) {
    var l = (a || vars).length, distances = cache[l], originX, originY, x, y, d, j, max, min, wrapAt;
    if (!distances) {
      wrapAt = vars.grid === "auto" ? 0 : (vars.grid || [1, _bigNum])[1];
      if (!wrapAt) {
        max = -_bigNum;
        while (max < (max = a[wrapAt++].getBoundingClientRect().left) && wrapAt < l) {
        }
        wrapAt < l && wrapAt--;
      }
      distances = cache[l] = [];
      originX = ratios ? Math.min(wrapAt, l) * ratioX - 0.5 : from % wrapAt;
      originY = wrapAt === _bigNum ? 0 : ratios ? l * ratioY / wrapAt - 0.5 : from / wrapAt | 0;
      max = 0;
      min = _bigNum;
      for (j = 0; j < l; j++) {
        x = j % wrapAt - originX;
        y = originY - (j / wrapAt | 0);
        distances[j] = d = !axis ? _sqrt(x * x + y * y) : Math.abs(axis === "y" ? y : x);
        d > max && (max = d);
        d < min && (min = d);
      }
      from === "random" && shuffle(distances);
      distances.max = max - min;
      distances.min = min;
      distances.v = l = (parseFloat(vars.amount) || parseFloat(vars.each) * (wrapAt > l ? l - 1 : !axis ? Math.max(wrapAt, l / wrapAt) : axis === "y" ? l / wrapAt : wrapAt) || 0) * (from === "edges" ? -1 : 1);
      distances.b = l < 0 ? base - l : base;
      distances.u = getUnit(vars.amount || vars.each) || 0;
      ease = ease && l < 0 ? _invertEase(ease) : ease;
    }
    l = (distances[i] - distances.min) / distances.max || 0;
    return _roundPrecise(distances.b + (ease ? ease(l) : l) * distances.v) + distances.u;
  };
};
var _roundModifier = function _roundModifier2(v) {
  var p = Math.pow(10, ((v + "").split(".")[1] || "").length);
  return function(raw) {
    var n = _roundPrecise(Math.round(parseFloat(raw) / v) * v * p);
    return (n - n % 1) / p + (_isNumber(raw) ? 0 : getUnit(raw));
  };
};
var snap = function snap2(snapTo, value) {
  var isArray = _isArray(snapTo), radius, is2D;
  if (!isArray && _isObject(snapTo)) {
    radius = isArray = snapTo.radius || _bigNum;
    if (snapTo.values) {
      snapTo = toArray(snapTo.values);
      if (is2D = !_isNumber(snapTo[0])) {
        radius *= radius;
      }
    } else {
      snapTo = _roundModifier(snapTo.increment);
    }
  }
  return _conditionalReturn(value, !isArray ? _roundModifier(snapTo) : _isFunction(snapTo) ? function(raw) {
    is2D = snapTo(raw);
    return Math.abs(is2D - raw) <= radius ? is2D : raw;
  } : function(raw) {
    var x = parseFloat(is2D ? raw.x : raw), y = parseFloat(is2D ? raw.y : 0), min = _bigNum, closest = 0, i = snapTo.length, dx, dy;
    while (i--) {
      if (is2D) {
        dx = snapTo[i].x - x;
        dy = snapTo[i].y - y;
        dx = dx * dx + dy * dy;
      } else {
        dx = Math.abs(snapTo[i] - x);
      }
      if (dx < min) {
        min = dx;
        closest = i;
      }
    }
    closest = !radius || min <= radius ? snapTo[closest] : raw;
    return is2D || closest === raw || _isNumber(raw) ? closest : closest + getUnit(raw);
  });
};
var random = function random2(min, max, roundingIncrement, returnFunction) {
  return _conditionalReturn(_isArray(min) ? !max : roundingIncrement === true ? !!(roundingIncrement = 0) : !returnFunction, function() {
    return _isArray(min) ? min[~~(Math.random() * min.length)] : (roundingIncrement = roundingIncrement || 1e-5) && (returnFunction = roundingIncrement < 1 ? Math.pow(10, (roundingIncrement + "").length - 2) : 1) && Math.floor(Math.round((min - roundingIncrement / 2 + Math.random() * (max - min + roundingIncrement * 0.99)) / roundingIncrement) * roundingIncrement * returnFunction) / returnFunction;
  });
};
var pipe = function pipe2() {
  for (var _len = arguments.length, functions = new Array(_len), _key = 0; _key < _len; _key++) {
    functions[_key] = arguments[_key];
  }
  return function(value) {
    return functions.reduce(function(v, f) {
      return f(v);
    }, value);
  };
};
var unitize = function unitize2(func, unit) {
  return function(value) {
    return func(parseFloat(value)) + (unit || getUnit(value));
  };
};
var normalize = function normalize2(min, max, value) {
  return mapRange(min, max, 0, 1, value);
};
var _wrapArray = function _wrapArray2(a, wrapper, value) {
  return _conditionalReturn(value, function(index) {
    return a[~~wrapper(index)];
  });
};
var wrap = function wrap2(min, max, value) {
  var range = max - min;
  return _isArray(min) ? _wrapArray(min, wrap2(0, min.length), max) : _conditionalReturn(value, function(value2) {
    return (range + (value2 - min) % range) % range + min;
  });
};
var wrapYoyo = function wrapYoyo2(min, max, value) {
  var range = max - min, total = range * 2;
  return _isArray(min) ? _wrapArray(min, wrapYoyo2(0, min.length - 1), max) : _conditionalReturn(value, function(value2) {
    value2 = (total + (value2 - min) % total) % total || 0;
    return min + (value2 > range ? total - value2 : value2);
  });
};
var _replaceRandom = function _replaceRandom2(value) {
  var prev = 0, s = "", i, nums, end, isArray;
  while (~(i = value.indexOf("random(", prev))) {
    end = value.indexOf(")", i);
    isArray = value.charAt(i + 7) === "[";
    nums = value.substr(i + 7, end - i - 7).match(isArray ? _delimitedValueExp : _strictNumExp);
    s += value.substr(prev, i - prev) + random(isArray ? nums : +nums[0], isArray ? 0 : +nums[1], +nums[2] || 1e-5);
    prev = end + 1;
  }
  return s + value.substr(prev, value.length - prev);
};
var mapRange = function mapRange2(inMin, inMax, outMin, outMax, value) {
  var inRange = inMax - inMin, outRange = outMax - outMin;
  return _conditionalReturn(value, function(value2) {
    return outMin + ((value2 - inMin) / inRange * outRange || 0);
  });
};
var interpolate = function interpolate2(start, end, progress, mutate) {
  var func = isNaN(start + end) ? 0 : function(p2) {
    return (1 - p2) * start + p2 * end;
  };
  if (!func) {
    var isString = _isString(start), master = {}, p, i, interpolators, l, il;
    progress === true && (mutate = 1) && (progress = null);
    if (isString) {
      start = {
        p: start
      };
      end = {
        p: end
      };
    } else if (_isArray(start) && !_isArray(end)) {
      interpolators = [];
      l = start.length;
      il = l - 2;
      for (i = 1; i < l; i++) {
        interpolators.push(interpolate2(start[i - 1], start[i]));
      }
      l--;
      func = function func2(p2) {
        p2 *= l;
        var i2 = Math.min(il, ~~p2);
        return interpolators[i2](p2 - i2);
      };
      progress = end;
    } else if (!mutate) {
      start = _merge(_isArray(start) ? [] : {}, start);
    }
    if (!interpolators) {
      for (p in end) {
        _addPropTween.call(master, start, p, "get", end[p]);
      }
      func = function func2(p2) {
        return _renderPropTweens(p2, master) || (isString ? start.p : start);
      };
    }
  }
  return _conditionalReturn(progress, func);
};
var _getLabelInDirection = function _getLabelInDirection2(timeline2, fromTime, backward) {
  var labels = timeline2.labels, min = _bigNum, p, distance, label;
  for (p in labels) {
    distance = labels[p] - fromTime;
    if (distance < 0 === !!backward && distance && min > (distance = Math.abs(distance))) {
      label = p;
      min = distance;
    }
  }
  return label;
};
var _callback = function _callback2(animation, type, executeLazyFirst) {
  var v = animation.vars, callback = v[type], prevContext = _context, context3 = animation._ctx, params, scope, result;
  if (!callback) {
    return;
  }
  params = v[type + "Params"];
  scope = v.callbackScope || animation;
  executeLazyFirst && _lazyTweens.length && _lazyRender();
  context3 && (_context = context3);
  result = params ? callback.apply(scope, params) : callback.call(scope);
  _context = prevContext;
  return result;
};
var _interrupt = function _interrupt2(animation) {
  _removeFromParent(animation);
  animation.scrollTrigger && animation.scrollTrigger.kill(!!_reverting);
  animation.progress() < 1 && _callback(animation, "onInterrupt");
  return animation;
};
var _quickTween;
var _registerPluginQueue = [];
var _createPlugin = function _createPlugin2(config3) {
  if (!config3) return;
  config3 = !config3.name && config3["default"] || config3;
  if (_windowExists() || config3.headless) {
    var name = config3.name, isFunc = _isFunction(config3), Plugin = name && !isFunc && config3.init ? function() {
      this._props = [];
    } : config3, instanceDefaults = {
      init: _emptyFunc,
      render: _renderPropTweens,
      add: _addPropTween,
      kill: _killPropTweensOf,
      modifier: _addPluginModifier,
      rawVars: 0
    }, statics = {
      targetTest: 0,
      get: 0,
      getSetter: _getSetter,
      aliases: {},
      register: 0
    };
    _wake();
    if (config3 !== Plugin) {
      if (_plugins[name]) {
        return;
      }
      _setDefaults(Plugin, _setDefaults(_copyExcluding(config3, instanceDefaults), statics));
      _merge(Plugin.prototype, _merge(instanceDefaults, _copyExcluding(config3, statics)));
      _plugins[Plugin.prop = name] = Plugin;
      if (config3.targetTest) {
        _harnessPlugins.push(Plugin);
        _reservedProps[name] = 1;
      }
      name = (name === "css" ? "CSS" : name.charAt(0).toUpperCase() + name.substr(1)) + "Plugin";
    }
    _addGlobal(name, Plugin);
    config3.register && config3.register(gsap, Plugin, PropTween);
  } else {
    _registerPluginQueue.push(config3);
  }
};
var _255 = 255;
var _colorLookup = {
  aqua: [0, _255, _255],
  lime: [0, _255, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, _255],
  navy: [0, 0, 128],
  white: [_255, _255, _255],
  olive: [128, 128, 0],
  yellow: [_255, _255, 0],
  orange: [_255, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [_255, 0, 0],
  pink: [_255, 192, 203],
  cyan: [0, _255, _255],
  transparent: [_255, _255, _255, 0]
};
var _hue = function _hue2(h, m1, m2) {
  h += h < 0 ? 1 : h > 1 ? -1 : 0;
  return (h * 6 < 1 ? m1 + (m2 - m1) * h * 6 : h < 0.5 ? m2 : h * 3 < 2 ? m1 + (m2 - m1) * (2 / 3 - h) * 6 : m1) * _255 + 0.5 | 0;
};
var splitColor = function splitColor2(v, toHSL, forceAlpha) {
  var a = !v ? _colorLookup.black : _isNumber(v) ? [v >> 16, v >> 8 & _255, v & _255] : 0, r, g, b, h, s, l, max, min, d, wasHSL;
  if (!a) {
    if (v.substr(-1) === ",") {
      v = v.substr(0, v.length - 1);
    }
    if (_colorLookup[v]) {
      a = _colorLookup[v];
    } else if (v.charAt(0) === "#") {
      if (v.length < 6) {
        r = v.charAt(1);
        g = v.charAt(2);
        b = v.charAt(3);
        v = "#" + r + r + g + g + b + b + (v.length === 5 ? v.charAt(4) + v.charAt(4) : "");
      }
      if (v.length === 9) {
        a = parseInt(v.substr(1, 6), 16);
        return [a >> 16, a >> 8 & _255, a & _255, parseInt(v.substr(7), 16) / 255];
      }
      v = parseInt(v.substr(1), 16);
      a = [v >> 16, v >> 8 & _255, v & _255];
    } else if (v.substr(0, 3) === "hsl") {
      a = wasHSL = v.match(_strictNumExp);
      if (!toHSL) {
        h = +a[0] % 360 / 360;
        s = +a[1] / 100;
        l = +a[2] / 100;
        g = l <= 0.5 ? l * (s + 1) : l + s - l * s;
        r = l * 2 - g;
        a.length > 3 && (a[3] *= 1);
        a[0] = _hue(h + 1 / 3, r, g);
        a[1] = _hue(h, r, g);
        a[2] = _hue(h - 1 / 3, r, g);
      } else if (~v.indexOf("=")) {
        a = v.match(_numExp);
        forceAlpha && a.length < 4 && (a[3] = 1);
        return a;
      }
    } else {
      a = v.match(_strictNumExp) || _colorLookup.transparent;
    }
    a = a.map(Number);
  }
  if (toHSL && !wasHSL) {
    r = a[0] / _255;
    g = a[1] / _255;
    b = a[2] / _255;
    max = Math.max(r, g, b);
    min = Math.min(r, g, b);
    l = (max + min) / 2;
    if (max === min) {
      h = s = 0;
    } else {
      d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    a[0] = ~~(h + 0.5);
    a[1] = ~~(s * 100 + 0.5);
    a[2] = ~~(l * 100 + 0.5);
  }
  forceAlpha && a.length < 4 && (a[3] = 1);
  return a;
};
var _colorOrderData = function _colorOrderData2(v) {
  var values = [], c = [], i = -1;
  v.split(_colorExp).forEach(function(v2) {
    var a = v2.match(_numWithUnitExp) || [];
    values.push.apply(values, a);
    c.push(i += a.length + 1);
  });
  values.c = c;
  return values;
};
var _formatColors = function _formatColors2(s, toHSL, orderMatchData) {
  var result = "", colors = (s + result).match(_colorExp), type = toHSL ? "hsla(" : "rgba(", i = 0, c, shell, d, l;
  if (!colors) {
    return s;
  }
  colors = colors.map(function(color) {
    return (color = splitColor(color, toHSL, 1)) && type + (toHSL ? color[0] + "," + color[1] + "%," + color[2] + "%," + color[3] : color.join(",")) + ")";
  });
  if (orderMatchData) {
    d = _colorOrderData(s);
    c = orderMatchData.c;
    if (c.join(result) !== d.c.join(result)) {
      shell = s.replace(_colorExp, "1").split(_numWithUnitExp);
      l = shell.length - 1;
      for (; i < l; i++) {
        result += shell[i] + (~c.indexOf(i) ? colors.shift() || type + "0,0,0,0)" : (d.length ? d : colors.length ? colors : orderMatchData).shift());
      }
    }
  }
  if (!shell) {
    shell = s.split(_colorExp);
    l = shell.length - 1;
    for (; i < l; i++) {
      result += shell[i] + colors[i];
    }
  }
  return result + shell[l];
};
var _colorExp = (function() {
  var s = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", p;
  for (p in _colorLookup) {
    s += "|" + p + "\\b";
  }
  return new RegExp(s + ")", "gi");
})();
var _hslExp = /hsl[a]?\(/;
var _colorStringFilter = function _colorStringFilter2(a) {
  var combined = a.join(" "), toHSL;
  _colorExp.lastIndex = 0;
  if (_colorExp.test(combined)) {
    toHSL = _hslExp.test(combined);
    a[1] = _formatColors(a[1], toHSL);
    a[0] = _formatColors(a[0], toHSL, _colorOrderData(a[1]));
    return true;
  }
};
var _tickerActive;
var _ticker = (function() {
  var _getTime = Date.now, _lagThreshold = 500, _adjustedLag = 33, _startTime = _getTime(), _lastUpdate = _startTime, _gap = 1e3 / 240, _nextTime = _gap, _listeners2 = [], _id, _req, _raf, _self, _delta, _i, _tick = function _tick2(v) {
    var elapsed = _getTime() - _lastUpdate, manual = v === true, overlap, dispatch, time, frame;
    (elapsed > _lagThreshold || elapsed < 0) && (_startTime += elapsed - _adjustedLag);
    _lastUpdate += elapsed;
    time = _lastUpdate - _startTime;
    overlap = time - _nextTime;
    if (overlap > 0 || manual) {
      frame = ++_self.frame;
      _delta = time - _self.time * 1e3;
      _self.time = time = time / 1e3;
      _nextTime += overlap + (overlap >= _gap ? 4 : _gap - overlap);
      dispatch = 1;
    }
    manual || (_id = _req(_tick2));
    if (dispatch) {
      for (_i = 0; _i < _listeners2.length; _i++) {
        _listeners2[_i](time, _delta, frame, v);
      }
    }
  };
  _self = {
    time: 0,
    frame: 0,
    tick: function tick() {
      _tick(true);
    },
    deltaRatio: function deltaRatio(fps) {
      return _delta / (1e3 / (fps || 60));
    },
    wake: function wake() {
      if (_coreReady) {
        if (!_coreInitted && _windowExists()) {
          _win = _coreInitted = window;
          _doc = _win.document || {};
          _globals.gsap = gsap;
          (_win.gsapVersions || (_win.gsapVersions = [])).push(gsap.version);
          _install(_installScope || _win.GreenSockGlobals || !_win.gsap && _win || {});
          _registerPluginQueue.forEach(_createPlugin);
        }
        _raf = typeof requestAnimationFrame !== "undefined" && requestAnimationFrame;
        _id && _self.sleep();
        _req = _raf || function(f) {
          return setTimeout(f, _nextTime - _self.time * 1e3 + 1 | 0);
        };
        _tickerActive = 1;
        _tick(2);
      }
    },
    sleep: function sleep() {
      (_raf ? cancelAnimationFrame : clearTimeout)(_id);
      _tickerActive = 0;
      _req = _emptyFunc;
    },
    lagSmoothing: function lagSmoothing(threshold, adjustedLag) {
      _lagThreshold = threshold || Infinity;
      _adjustedLag = Math.min(adjustedLag || 33, _lagThreshold);
    },
    fps: function fps(_fps) {
      _gap = 1e3 / (_fps || 240);
      _nextTime = _self.time * 1e3 + _gap;
    },
    add: function add(callback, once, prioritize) {
      var func = once ? function(t, d, f, v) {
        callback(t, d, f, v);
        _self.remove(func);
      } : callback;
      _self.remove(callback);
      _listeners2[prioritize ? "unshift" : "push"](func);
      _wake();
      return func;
    },
    remove: function remove(callback, i) {
      ~(i = _listeners2.indexOf(callback)) && _listeners2.splice(i, 1) && _i >= i && _i--;
    },
    _listeners: _listeners2
  };
  return _self;
})();
var _wake = function _wake2() {
  return !_tickerActive && _ticker.wake();
};
var _easeMap = {};
var _customEaseExp = /^[\d.\-M][\d.\-,\s]/;
var _quotesExp = /["']/g;
var _parseObjectInString = function _parseObjectInString2(value) {
  var obj = {}, split = value.substr(1, value.length - 3).split(":"), key = split[0], i = 1, l = split.length, index, val, parsedVal;
  for (; i < l; i++) {
    val = split[i];
    index = i !== l - 1 ? val.lastIndexOf(",") : val.length;
    parsedVal = val.substr(0, index);
    obj[key] = isNaN(parsedVal) ? parsedVal.replace(_quotesExp, "").trim() : +parsedVal;
    key = val.substr(index + 1).trim();
  }
  return obj;
};
var _valueInParentheses = function _valueInParentheses2(value) {
  var open = value.indexOf("(") + 1, close = value.indexOf(")"), nested = value.indexOf("(", open);
  return value.substring(open, ~nested && nested < close ? value.indexOf(")", close + 1) : close);
};
var _configEaseFromString = function _configEaseFromString2(name) {
  var split = (name + "").split("("), ease = _easeMap[split[0]];
  return ease && split.length > 1 && ease.config ? ease.config.apply(null, ~name.indexOf("{") ? [_parseObjectInString(split[1])] : _valueInParentheses(name).split(",").map(_numericIfPossible)) : _easeMap._CE && _customEaseExp.test(name) ? _easeMap._CE("", name) : ease;
};
var _invertEase = function _invertEase2(ease) {
  return function(p) {
    return 1 - ease(1 - p);
  };
};
var _propagateYoyoEase = function _propagateYoyoEase2(timeline2, isYoyo) {
  var child = timeline2._first, ease;
  while (child) {
    if (child instanceof Timeline) {
      _propagateYoyoEase2(child, isYoyo);
    } else if (child.vars.yoyoEase && (!child._yoyo || !child._repeat) && child._yoyo !== isYoyo) {
      if (child.timeline) {
        _propagateYoyoEase2(child.timeline, isYoyo);
      } else {
        ease = child._ease;
        child._ease = child._yEase;
        child._yEase = ease;
        child._yoyo = isYoyo;
      }
    }
    child = child._next;
  }
};
var _parseEase = function _parseEase2(ease, defaultEase) {
  return !ease ? defaultEase : (_isFunction(ease) ? ease : _easeMap[ease] || _configEaseFromString(ease)) || defaultEase;
};
var _insertEase = function _insertEase2(names, easeIn, easeOut, easeInOut) {
  if (easeOut === void 0) {
    easeOut = function easeOut2(p) {
      return 1 - easeIn(1 - p);
    };
  }
  if (easeInOut === void 0) {
    easeInOut = function easeInOut2(p) {
      return p < 0.5 ? easeIn(p * 2) / 2 : 1 - easeIn((1 - p) * 2) / 2;
    };
  }
  var ease = {
    easeIn,
    easeOut,
    easeInOut
  }, lowercaseName;
  _forEachName(names, function(name) {
    _easeMap[name] = _globals[name] = ease;
    _easeMap[lowercaseName = name.toLowerCase()] = easeOut;
    for (var p in ease) {
      _easeMap[lowercaseName + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = _easeMap[name + "." + p] = ease[p];
    }
  });
  return ease;
};
var _easeInOutFromOut = function _easeInOutFromOut2(easeOut) {
  return function(p) {
    return p < 0.5 ? (1 - easeOut(1 - p * 2)) / 2 : 0.5 + easeOut((p - 0.5) * 2) / 2;
  };
};
var _configElastic = function _configElastic2(type, amplitude, period) {
  var p1 = amplitude >= 1 ? amplitude : 1, p2 = (period || (type ? 0.3 : 0.45)) / (amplitude < 1 ? amplitude : 1), p3 = p2 / _2PI * (Math.asin(1 / p1) || 0), easeOut = function easeOut2(p) {
    return p === 1 ? 1 : p1 * Math.pow(2, -10 * p) * _sin((p - p3) * p2) + 1;
  }, ease = type === "out" ? easeOut : type === "in" ? function(p) {
    return 1 - easeOut(1 - p);
  } : _easeInOutFromOut(easeOut);
  p2 = _2PI / p2;
  ease.config = function(amplitude2, period2) {
    return _configElastic2(type, amplitude2, period2);
  };
  return ease;
};
var _configBack = function _configBack2(type, overshoot) {
  if (overshoot === void 0) {
    overshoot = 1.70158;
  }
  var easeOut = function easeOut2(p) {
    return p ? --p * p * ((overshoot + 1) * p + overshoot) + 1 : 0;
  }, ease = type === "out" ? easeOut : type === "in" ? function(p) {
    return 1 - easeOut(1 - p);
  } : _easeInOutFromOut(easeOut);
  ease.config = function(overshoot2) {
    return _configBack2(type, overshoot2);
  };
  return ease;
};
_forEachName("Linear,Quad,Cubic,Quart,Quint,Strong", function(name, i) {
  var power = i < 5 ? i + 1 : i;
  _insertEase(name + ",Power" + (power - 1), i ? function(p) {
    return Math.pow(p, power);
  } : function(p) {
    return p;
  }, function(p) {
    return 1 - Math.pow(1 - p, power);
  }, function(p) {
    return p < 0.5 ? Math.pow(p * 2, power) / 2 : 1 - Math.pow((1 - p) * 2, power) / 2;
  });
});
_easeMap.Linear.easeNone = _easeMap.none = _easeMap.Linear.easeIn;
_insertEase("Elastic", _configElastic("in"), _configElastic("out"), _configElastic());
(function(n, c) {
  var n1 = 1 / c, n2 = 2 * n1, n3 = 2.5 * n1, easeOut = function easeOut2(p) {
    return p < n1 ? n * p * p : p < n2 ? n * Math.pow(p - 1.5 / c, 2) + 0.75 : p < n3 ? n * (p -= 2.25 / c) * p + 0.9375 : n * Math.pow(p - 2.625 / c, 2) + 0.984375;
  };
  _insertEase("Bounce", function(p) {
    return 1 - easeOut(1 - p);
  }, easeOut);
})(7.5625, 2.75);
_insertEase("Expo", function(p) {
  return Math.pow(2, 10 * (p - 1)) * p + p * p * p * p * p * p * (1 - p);
});
_insertEase("Circ", function(p) {
  return -(_sqrt(1 - p * p) - 1);
});
_insertEase("Sine", function(p) {
  return p === 1 ? 1 : -_cos(p * _HALF_PI) + 1;
});
_insertEase("Back", _configBack("in"), _configBack("out"), _configBack());
_easeMap.SteppedEase = _easeMap.steps = _globals.SteppedEase = {
  config: function config(steps, immediateStart) {
    if (steps === void 0) {
      steps = 1;
    }
    var p1 = 1 / steps, p2 = steps + (immediateStart ? 0 : 1), p3 = immediateStart ? 1 : 0, max = 1 - _tinyNum;
    return function(p) {
      return ((p2 * _clamp(0, max, p) | 0) + p3) * p1;
    };
  }
};
_defaults.ease = _easeMap["quad.out"];
_forEachName("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(name) {
  return _callbackNames += name + "," + name + "Params,";
});
var GSCache = function GSCache2(target, harness) {
  this.id = _gsID++;
  target._gsap = this;
  this.target = target;
  this.harness = harness;
  this.get = harness ? harness.get : _getProperty;
  this.set = harness ? harness.getSetter : _getSetter;
};
var Animation = /* @__PURE__ */ (function() {
  function Animation2(vars) {
    this.vars = vars;
    this._delay = +vars.delay || 0;
    if (this._repeat = vars.repeat === Infinity ? -2 : vars.repeat || 0) {
      this._rDelay = vars.repeatDelay || 0;
      this._yoyo = !!vars.yoyo || !!vars.yoyoEase;
    }
    this._ts = 1;
    _setDuration(this, +vars.duration, 1, 1);
    this.data = vars.data;
    if (_context) {
      this._ctx = _context;
      _context.data.push(this);
    }
    _tickerActive || _ticker.wake();
  }
  var _proto = Animation2.prototype;
  _proto.delay = function delay(value) {
    if (value || value === 0) {
      this.parent && this.parent.smoothChildTiming && this.startTime(this._start + value - this._delay);
      this._delay = value;
      return this;
    }
    return this._delay;
  };
  _proto.duration = function duration(value) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? value + (value + this._rDelay) * this._repeat : value) : this.totalDuration() && this._dur;
  };
  _proto.totalDuration = function totalDuration(value) {
    if (!arguments.length) {
      return this._tDur;
    }
    this._dirty = 0;
    return _setDuration(this, this._repeat < 0 ? value : (value - this._repeat * this._rDelay) / (this._repeat + 1));
  };
  _proto.totalTime = function totalTime(_totalTime, suppressEvents) {
    _wake();
    if (!arguments.length) {
      return this._tTime;
    }
    var parent = this._dp;
    if (parent && parent.smoothChildTiming && this._ts) {
      _alignPlayhead(this, _totalTime);
      !parent._dp || parent.parent || _postAddChecks(parent, this);
      while (parent && parent.parent) {
        if (parent.parent._time !== parent._start + (parent._ts >= 0 ? parent._tTime / parent._ts : (parent.totalDuration() - parent._tTime) / -parent._ts)) {
          parent.totalTime(parent._tTime, true);
        }
        parent = parent.parent;
      }
      if (!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && _totalTime < this._tDur || this._ts < 0 && _totalTime > 0 || !this._tDur && !_totalTime)) {
        _addToTimeline(this._dp, this, this._start - this._delay);
      }
    }
    if (this._tTime !== _totalTime || !this._dur && !suppressEvents || this._initted && Math.abs(this._zTime) === _tinyNum || !_totalTime && !this._initted && (this.add || this._ptLookup)) {
      this._ts || (this._pTime = _totalTime);
      _lazySafeRender(this, _totalTime, suppressEvents);
    }
    return this;
  };
  _proto.time = function time(value, suppressEvents) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), value + _elapsedCycleDuration(this)) % (this._dur + this._rDelay) || (value ? this._dur : 0), suppressEvents) : this._time;
  };
  _proto.totalProgress = function totalProgress(value, suppressEvents) {
    return arguments.length ? this.totalTime(this.totalDuration() * value, suppressEvents) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  };
  _proto.progress = function progress(value, suppressEvents) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - value : value) + _elapsedCycleDuration(this), suppressEvents) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  };
  _proto.iteration = function iteration(value, suppressEvents) {
    var cycleDuration = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (value - 1) * cycleDuration, suppressEvents) : this._repeat ? _animationCycle(this._tTime, cycleDuration) + 1 : 1;
  };
  _proto.timeScale = function timeScale(value, suppressEvents) {
    if (!arguments.length) {
      return this._rts === -_tinyNum ? 0 : this._rts;
    }
    if (this._rts === value) {
      return this;
    }
    var tTime = this.parent && this._ts ? _parentToChildTotalTime(this.parent._time, this) : this._tTime;
    this._rts = +value || 0;
    this._ts = this._ps || value === -_tinyNum ? 0 : this._rts;
    this.totalTime(_clamp(-Math.abs(this._delay), this.totalDuration(), tTime), suppressEvents !== false);
    _setEnd(this);
    return _recacheAncestors(this);
  };
  _proto.paused = function paused(value) {
    if (!arguments.length) {
      return this._ps;
    }
    if (this._ps !== value) {
      this._ps = value;
      if (value) {
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime());
        this._ts = this._act = 0;
      } else {
        _wake();
        this._ts = this._rts;
        this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== _tinyNum && (this._tTime -= _tinyNum));
      }
    }
    return this;
  };
  _proto.startTime = function startTime(value) {
    if (arguments.length) {
      this._start = value;
      var parent = this.parent || this._dp;
      parent && (parent._sort || !this.parent) && _addToTimeline(parent, this, value - this._delay);
      return this;
    }
    return this._start;
  };
  _proto.endTime = function endTime(includeRepeats) {
    return this._start + (_isNotFalse(includeRepeats) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  };
  _proto.rawTime = function rawTime(wrapRepeats) {
    var parent = this.parent || this._dp;
    return !parent ? this._tTime : wrapRepeats && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : !this._ts ? this._tTime : _parentToChildTotalTime(parent.rawTime(wrapRepeats), this);
  };
  _proto.revert = function revert(config3) {
    if (config3 === void 0) {
      config3 = _revertConfig;
    }
    var prevIsReverting = _reverting;
    _reverting = config3;
    if (_isRevertWorthy(this)) {
      this.timeline && this.timeline.revert(config3);
      this.totalTime(-0.01, config3.suppressEvents);
    }
    this.data !== "nested" && config3.kill !== false && this.kill();
    _reverting = prevIsReverting;
    return this;
  };
  _proto.globalTime = function globalTime(rawTime) {
    var animation = this, time = arguments.length ? rawTime : animation.rawTime();
    while (animation) {
      time = animation._start + time / (Math.abs(animation._ts) || 1);
      animation = animation._dp;
    }
    return !this.parent && this._sat ? this._sat.globalTime(rawTime) : time;
  };
  _proto.repeat = function repeat(value) {
    if (arguments.length) {
      this._repeat = value === Infinity ? -2 : value;
      return _onUpdateTotalDuration(this);
    }
    return this._repeat === -2 ? Infinity : this._repeat;
  };
  _proto.repeatDelay = function repeatDelay(value) {
    if (arguments.length) {
      var time = this._time;
      this._rDelay = value;
      _onUpdateTotalDuration(this);
      return time ? this.time(time) : this;
    }
    return this._rDelay;
  };
  _proto.yoyo = function yoyo(value) {
    if (arguments.length) {
      this._yoyo = value;
      return this;
    }
    return this._yoyo;
  };
  _proto.seek = function seek(position, suppressEvents) {
    return this.totalTime(_parsePosition(this, position), _isNotFalse(suppressEvents));
  };
  _proto.restart = function restart(includeDelay, suppressEvents) {
    this.play().totalTime(includeDelay ? -this._delay : 0, _isNotFalse(suppressEvents));
    this._dur || (this._zTime = -_tinyNum);
    return this;
  };
  _proto.play = function play(from, suppressEvents) {
    from != null && this.seek(from, suppressEvents);
    return this.reversed(false).paused(false);
  };
  _proto.reverse = function reverse(from, suppressEvents) {
    from != null && this.seek(from || this.totalDuration(), suppressEvents);
    return this.reversed(true).paused(false);
  };
  _proto.pause = function pause(atTime, suppressEvents) {
    atTime != null && this.seek(atTime, suppressEvents);
    return this.paused(true);
  };
  _proto.resume = function resume() {
    return this.paused(false);
  };
  _proto.reversed = function reversed(value) {
    if (arguments.length) {
      !!value !== this.reversed() && this.timeScale(-this._rts || (value ? -_tinyNum : 0));
      return this;
    }
    return this._rts < 0;
  };
  _proto.invalidate = function invalidate() {
    this._initted = this._act = 0;
    this._zTime = -_tinyNum;
    return this;
  };
  _proto.isActive = function isActive() {
    var parent = this.parent || this._dp, start = this._start, rawTime;
    return !!(!parent || this._ts && this._initted && parent.isActive() && (rawTime = parent.rawTime(true)) >= start && rawTime < this.endTime(true) - _tinyNum);
  };
  _proto.eventCallback = function eventCallback(type, callback, params) {
    var vars = this.vars;
    if (arguments.length > 1) {
      if (!callback) {
        delete vars[type];
      } else {
        vars[type] = callback;
        params && (vars[type + "Params"] = params);
        type === "onUpdate" && (this._onUpdate = callback);
      }
      return this;
    }
    return vars[type];
  };
  _proto.then = function then(onFulfilled) {
    var self2 = this;
    return new Promise(function(resolve) {
      var f = _isFunction(onFulfilled) ? onFulfilled : _passThrough, _resolve = function _resolve2() {
        var _then = self2.then;
        self2.then = null;
        _isFunction(f) && (f = f(self2)) && (f.then || f === self2) && (self2.then = _then);
        resolve(f);
        self2.then = _then;
      };
      if (self2._initted && self2.totalProgress() === 1 && self2._ts >= 0 || !self2._tTime && self2._ts < 0) {
        _resolve();
      } else {
        self2._prom = _resolve;
      }
    });
  };
  _proto.kill = function kill() {
    _interrupt(this);
  };
  return Animation2;
})();
_setDefaults(Animation.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: false,
  parent: null,
  _initted: false,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -_tinyNum,
  _prom: 0,
  _ps: false,
  _rts: 1
});
var Timeline = /* @__PURE__ */ (function(_Animation) {
  _inheritsLoose(Timeline2, _Animation);
  function Timeline2(vars, position) {
    var _this;
    if (vars === void 0) {
      vars = {};
    }
    _this = _Animation.call(this, vars) || this;
    _this.labels = {};
    _this.smoothChildTiming = !!vars.smoothChildTiming;
    _this.autoRemoveChildren = !!vars.autoRemoveChildren;
    _this._sort = _isNotFalse(vars.sortChildren);
    _globalTimeline && _addToTimeline(vars.parent || _globalTimeline, _assertThisInitialized(_this), position);
    vars.reversed && _this.reverse();
    vars.paused && _this.paused(true);
    vars.scrollTrigger && _scrollTrigger(_assertThisInitialized(_this), vars.scrollTrigger);
    return _this;
  }
  var _proto2 = Timeline2.prototype;
  _proto2.to = function to(targets, vars, position) {
    _createTweenType(0, arguments, this);
    return this;
  };
  _proto2.from = function from(targets, vars, position) {
    _createTweenType(1, arguments, this);
    return this;
  };
  _proto2.fromTo = function fromTo(targets, fromVars, toVars, position) {
    _createTweenType(2, arguments, this);
    return this;
  };
  _proto2.set = function set(targets, vars, position) {
    vars.duration = 0;
    vars.parent = this;
    _inheritDefaults(vars).repeatDelay || (vars.repeat = 0);
    vars.immediateRender = !!vars.immediateRender;
    new Tween(targets, vars, _parsePosition(this, position), 1);
    return this;
  };
  _proto2.call = function call(callback, params, position) {
    return _addToTimeline(this, Tween.delayedCall(0, callback, params), position);
  };
  _proto2.staggerTo = function staggerTo(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams) {
    vars.duration = duration;
    vars.stagger = vars.stagger || stagger;
    vars.onComplete = onCompleteAll;
    vars.onCompleteParams = onCompleteAllParams;
    vars.parent = this;
    new Tween(targets, vars, _parsePosition(this, position));
    return this;
  };
  _proto2.staggerFrom = function staggerFrom(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams) {
    vars.runBackwards = 1;
    _inheritDefaults(vars).immediateRender = _isNotFalse(vars.immediateRender);
    return this.staggerTo(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams);
  };
  _proto2.staggerFromTo = function staggerFromTo(targets, duration, fromVars, toVars, stagger, position, onCompleteAll, onCompleteAllParams) {
    toVars.startAt = fromVars;
    _inheritDefaults(toVars).immediateRender = _isNotFalse(toVars.immediateRender);
    return this.staggerTo(targets, duration, toVars, stagger, position, onCompleteAll, onCompleteAllParams);
  };
  _proto2.render = function render3(totalTime, suppressEvents, force) {
    var prevTime = this._time, tDur = this._dirty ? this.totalDuration() : this._tDur, dur = this._dur, tTime = totalTime <= 0 ? 0 : _roundPrecise(totalTime), crossingStart = this._zTime < 0 !== totalTime < 0 && (this._initted || !dur), time, child, next, iteration, cycleDuration, prevPaused, pauseTween, timeScale, prevStart, prevIteration, yoyo, isYoyo;
    this !== _globalTimeline && tTime > tDur && totalTime >= 0 && (tTime = tDur);
    if (tTime !== this._tTime || force || crossingStart) {
      if (prevTime !== this._time && dur) {
        tTime += this._time - prevTime;
        totalTime += this._time - prevTime;
      }
      time = tTime;
      prevStart = this._start;
      timeScale = this._ts;
      prevPaused = !timeScale;
      if (crossingStart) {
        dur || (prevTime = this._zTime);
        (totalTime || !suppressEvents) && (this._zTime = totalTime);
      }
      if (this._repeat) {
        yoyo = this._yoyo;
        cycleDuration = dur + this._rDelay;
        if (this._repeat < -1 && totalTime < 0) {
          return this.totalTime(cycleDuration * 100 + totalTime, suppressEvents, force);
        }
        time = _roundPrecise(tTime % cycleDuration);
        if (tTime === tDur) {
          iteration = this._repeat;
          time = dur;
        } else {
          prevIteration = _roundPrecise(tTime / cycleDuration);
          iteration = ~~prevIteration;
          if (iteration && iteration === prevIteration) {
            time = dur;
            iteration--;
          }
          time > dur && (time = dur);
        }
        prevIteration = _animationCycle(this._tTime, cycleDuration);
        !prevTime && this._tTime && prevIteration !== iteration && this._tTime - prevIteration * cycleDuration - this._dur <= 0 && (prevIteration = iteration);
        if (yoyo && iteration & 1) {
          time = dur - time;
          isYoyo = 1;
        }
        if (iteration !== prevIteration && !this._lock) {
          var rewinding = yoyo && prevIteration & 1, doesWrap = rewinding === (yoyo && iteration & 1);
          iteration < prevIteration && (rewinding = !rewinding);
          prevTime = rewinding ? 0 : tTime % dur ? dur : tTime;
          this._lock = 1;
          this.render(prevTime || (isYoyo ? 0 : _roundPrecise(iteration * cycleDuration)), suppressEvents, !dur)._lock = 0;
          this._tTime = tTime;
          !suppressEvents && this.parent && _callback(this, "onRepeat");
          this.vars.repeatRefresh && !isYoyo && (this.invalidate()._lock = 1);
          if (prevTime && prevTime !== this._time || prevPaused !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) {
            return this;
          }
          dur = this._dur;
          tDur = this._tDur;
          if (doesWrap) {
            this._lock = 2;
            prevTime = rewinding ? dur : -1e-4;
            this.render(prevTime, true);
            this.vars.repeatRefresh && !isYoyo && this.invalidate();
          }
          this._lock = 0;
          if (!this._ts && !prevPaused) {
            return this;
          }
          _propagateYoyoEase(this, isYoyo);
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2) {
        pauseTween = _findNextPauseTween(this, _roundPrecise(prevTime), _roundPrecise(time));
        if (pauseTween) {
          tTime -= time - (time = pauseTween._start);
        }
      }
      this._tTime = tTime;
      this._time = time;
      this._act = !timeScale;
      if (!this._initted) {
        this._onUpdate = this.vars.onUpdate;
        this._initted = 1;
        this._zTime = totalTime;
        prevTime = 0;
      }
      if (!prevTime && tTime && !suppressEvents && !prevIteration) {
        _callback(this, "onStart");
        if (this._tTime !== tTime) {
          return this;
        }
      }
      if (time >= prevTime && totalTime >= 0) {
        child = this._first;
        while (child) {
          next = child._next;
          if ((child._act || time >= child._start) && child._ts && pauseTween !== child) {
            if (child.parent !== this) {
              return this.render(totalTime, suppressEvents, force);
            }
            child.render(child._ts > 0 ? (time - child._start) * child._ts : (child._dirty ? child.totalDuration() : child._tDur) + (time - child._start) * child._ts, suppressEvents, force);
            if (time !== this._time || !this._ts && !prevPaused) {
              pauseTween = 0;
              next && (tTime += this._zTime = -_tinyNum);
              break;
            }
          }
          child = next;
        }
      } else {
        child = this._last;
        var adjustedTime = totalTime < 0 ? totalTime : time;
        while (child) {
          next = child._prev;
          if ((child._act || adjustedTime <= child._end) && child._ts && pauseTween !== child) {
            if (child.parent !== this) {
              return this.render(totalTime, suppressEvents, force);
            }
            child.render(child._ts > 0 ? (adjustedTime - child._start) * child._ts : (child._dirty ? child.totalDuration() : child._tDur) + (adjustedTime - child._start) * child._ts, suppressEvents, force || _reverting && _isRevertWorthy(child));
            if (time !== this._time || !this._ts && !prevPaused) {
              pauseTween = 0;
              next && (tTime += this._zTime = adjustedTime ? -_tinyNum : _tinyNum);
              break;
            }
          }
          child = next;
        }
      }
      if (pauseTween && !suppressEvents) {
        this.pause();
        pauseTween.render(time >= prevTime ? 0 : -_tinyNum)._zTime = time >= prevTime ? 1 : -1;
        if (this._ts) {
          this._start = prevStart;
          _setEnd(this);
          return this.render(totalTime, suppressEvents, force);
        }
      }
      this._onUpdate && !suppressEvents && _callback(this, "onUpdate", true);
      if (tTime === tDur && this._tTime >= this.totalDuration() || !tTime && prevTime) {
        if (prevStart === this._start || Math.abs(timeScale) !== Math.abs(this._ts)) {
          if (!this._lock) {
            (totalTime || !dur) && (tTime === tDur && this._ts > 0 || !tTime && this._ts < 0) && _removeFromParent(this, 1);
            if (!suppressEvents && !(totalTime < 0 && !prevTime) && (tTime || prevTime || !tDur)) {
              _callback(this, tTime === tDur && totalTime >= 0 ? "onComplete" : "onReverseComplete", true);
              this._prom && !(tTime < tDur && this.timeScale() > 0) && this._prom();
            }
          }
        }
      }
    }
    return this;
  };
  _proto2.add = function add(child, position) {
    var _this2 = this;
    _isNumber(position) || (position = _parsePosition(this, position, child));
    if (!(child instanceof Animation)) {
      if (_isArray(child)) {
        child.forEach(function(obj) {
          return _this2.add(obj, position);
        });
        return this;
      }
      if (_isString(child)) {
        return this.addLabel(child, position);
      }
      if (_isFunction(child)) {
        child = Tween.delayedCall(0, child);
      } else {
        return this;
      }
    }
    return this !== child ? _addToTimeline(this, child, position) : this;
  };
  _proto2.getChildren = function getChildren(nested, tweens, timelines, ignoreBeforeTime) {
    if (nested === void 0) {
      nested = true;
    }
    if (tweens === void 0) {
      tweens = true;
    }
    if (timelines === void 0) {
      timelines = true;
    }
    if (ignoreBeforeTime === void 0) {
      ignoreBeforeTime = -_bigNum;
    }
    var a = [], child = this._first;
    while (child) {
      if (child._start >= ignoreBeforeTime) {
        if (child instanceof Tween) {
          tweens && a.push(child);
        } else {
          timelines && a.push(child);
          nested && a.push.apply(a, child.getChildren(true, tweens, timelines));
        }
      }
      child = child._next;
    }
    return a;
  };
  _proto2.getById = function getById2(id) {
    var animations = this.getChildren(1, 1, 1), i = animations.length;
    while (i--) {
      if (animations[i].vars.id === id) {
        return animations[i];
      }
    }
  };
  _proto2.remove = function remove(child) {
    if (_isString(child)) {
      return this.removeLabel(child);
    }
    if (_isFunction(child)) {
      return this.killTweensOf(child);
    }
    child.parent === this && _removeLinkedListItem(this, child);
    if (child === this._recent) {
      this._recent = this._last;
    }
    return _uncache(this);
  };
  _proto2.totalTime = function totalTime(_totalTime2, suppressEvents) {
    if (!arguments.length) {
      return this._tTime;
    }
    this._forcing = 1;
    if (!this._dp && this._ts) {
      this._start = _roundPrecise(_ticker.time - (this._ts > 0 ? _totalTime2 / this._ts : (this.totalDuration() - _totalTime2) / -this._ts));
    }
    _Animation.prototype.totalTime.call(this, _totalTime2, suppressEvents);
    this._forcing = 0;
    return this;
  };
  _proto2.addLabel = function addLabel(label, position) {
    this.labels[label] = _parsePosition(this, position);
    return this;
  };
  _proto2.removeLabel = function removeLabel(label) {
    delete this.labels[label];
    return this;
  };
  _proto2.addPause = function addPause(position, callback, params) {
    var t = Tween.delayedCall(0, callback || _emptyFunc, params);
    t.data = "isPause";
    this._hasPause = 1;
    return _addToTimeline(this, t, _parsePosition(this, position));
  };
  _proto2.removePause = function removePause(position) {
    var child = this._first;
    position = _parsePosition(this, position);
    while (child) {
      if (child._start === position && child.data === "isPause") {
        _removeFromParent(child);
      }
      child = child._next;
    }
  };
  _proto2.killTweensOf = function killTweensOf(targets, props, onlyActive) {
    var tweens = this.getTweensOf(targets, onlyActive), i = tweens.length;
    while (i--) {
      _overwritingTween !== tweens[i] && tweens[i].kill(targets, props);
    }
    return this;
  };
  _proto2.getTweensOf = function getTweensOf2(targets, onlyActive) {
    var a = [], parsedTargets = toArray(targets), child = this._first, isGlobalTime = _isNumber(onlyActive), children;
    while (child) {
      if (child instanceof Tween) {
        if (_arrayContainsAny(child._targets, parsedTargets) && (isGlobalTime ? (!_overwritingTween || child._initted && child._ts) && child.globalTime(0) <= onlyActive && child.globalTime(child.totalDuration()) > onlyActive : !onlyActive || child.isActive())) {
          a.push(child);
        }
      } else if ((children = child.getTweensOf(parsedTargets, onlyActive)).length) {
        a.push.apply(a, children);
      }
      child = child._next;
    }
    return a;
  };
  _proto2.tweenTo = function tweenTo(position, vars) {
    vars = vars || {};
    var tl = this, endTime = _parsePosition(tl, position), _vars = vars, startAt = _vars.startAt, _onStart = _vars.onStart, onStartParams = _vars.onStartParams, immediateRender = _vars.immediateRender, initted, tween = Tween.to(tl, _setDefaults({
      ease: vars.ease || "none",
      lazy: false,
      immediateRender: false,
      time: endTime,
      overwrite: "auto",
      duration: vars.duration || Math.abs((endTime - (startAt && "time" in startAt ? startAt.time : tl._time)) / tl.timeScale()) || _tinyNum,
      onStart: function onStart() {
        tl.pause();
        if (!initted) {
          var duration = vars.duration || Math.abs((endTime - (startAt && "time" in startAt ? startAt.time : tl._time)) / tl.timeScale());
          tween._dur !== duration && _setDuration(tween, duration, 0, 1).render(tween._time, true, true);
          initted = 1;
        }
        _onStart && _onStart.apply(tween, onStartParams || []);
      }
    }, vars));
    return immediateRender ? tween.render(0) : tween;
  };
  _proto2.tweenFromTo = function tweenFromTo(fromPosition, toPosition, vars) {
    return this.tweenTo(toPosition, _setDefaults({
      startAt: {
        time: _parsePosition(this, fromPosition)
      }
    }, vars));
  };
  _proto2.recent = function recent() {
    return this._recent;
  };
  _proto2.nextLabel = function nextLabel(afterTime) {
    if (afterTime === void 0) {
      afterTime = this._time;
    }
    return _getLabelInDirection(this, _parsePosition(this, afterTime));
  };
  _proto2.previousLabel = function previousLabel(beforeTime) {
    if (beforeTime === void 0) {
      beforeTime = this._time;
    }
    return _getLabelInDirection(this, _parsePosition(this, beforeTime), 1);
  };
  _proto2.currentLabel = function currentLabel(value) {
    return arguments.length ? this.seek(value, true) : this.previousLabel(this._time + _tinyNum);
  };
  _proto2.shiftChildren = function shiftChildren(amount, adjustLabels, ignoreBeforeTime) {
    if (ignoreBeforeTime === void 0) {
      ignoreBeforeTime = 0;
    }
    var child = this._first, labels = this.labels, p;
    while (child) {
      if (child._start >= ignoreBeforeTime) {
        child._start += amount;
        child._end += amount;
      }
      child = child._next;
    }
    if (adjustLabels) {
      for (p in labels) {
        if (labels[p] >= ignoreBeforeTime) {
          labels[p] += amount;
        }
      }
    }
    return _uncache(this);
  };
  _proto2.invalidate = function invalidate(soft) {
    var child = this._first;
    this._lock = 0;
    while (child) {
      child.invalidate(soft);
      child = child._next;
    }
    return _Animation.prototype.invalidate.call(this, soft);
  };
  _proto2.clear = function clear(includeLabels) {
    if (includeLabels === void 0) {
      includeLabels = true;
    }
    var child = this._first, next;
    while (child) {
      next = child._next;
      this.remove(child);
      child = next;
    }
    this._dp && (this._time = this._tTime = this._pTime = 0);
    includeLabels && (this.labels = {});
    return _uncache(this);
  };
  _proto2.totalDuration = function totalDuration(value) {
    var max = 0, self2 = this, child = self2._last, prevStart = _bigNum, prev, start, parent;
    if (arguments.length) {
      return self2.timeScale((self2._repeat < 0 ? self2.duration() : self2.totalDuration()) / (self2.reversed() ? -value : value));
    }
    if (self2._dirty) {
      parent = self2.parent;
      while (child) {
        prev = child._prev;
        child._dirty && child.totalDuration();
        start = child._start;
        if (start > prevStart && self2._sort && child._ts && !self2._lock) {
          self2._lock = 1;
          _addToTimeline(self2, child, start - child._delay, 1)._lock = 0;
        } else {
          prevStart = start;
        }
        if (start < 0 && child._ts) {
          max -= start;
          if (!parent && !self2._dp || parent && parent.smoothChildTiming) {
            self2._start += start / self2._ts;
            self2._time -= start;
            self2._tTime -= start;
          }
          self2.shiftChildren(-start, false, -Infinity);
          prevStart = 0;
        }
        child._end > max && child._ts && (max = child._end);
        child = prev;
      }
      _setDuration(self2, self2 === _globalTimeline && self2._time > max ? self2._time : max, 1, 1);
      self2._dirty = 0;
    }
    return self2._tDur;
  };
  Timeline2.updateRoot = function updateRoot(time) {
    if (_globalTimeline._ts) {
      _lazySafeRender(_globalTimeline, _parentToChildTotalTime(time, _globalTimeline));
      _lastRenderedFrame = _ticker.frame;
    }
    if (_ticker.frame >= _nextGCFrame) {
      _nextGCFrame += _config.autoSleep || 120;
      var child = _globalTimeline._first;
      if (!child || !child._ts) {
        if (_config.autoSleep && _ticker._listeners.length < 2) {
          while (child && !child._ts) {
            child = child._next;
          }
          child || _ticker.sleep();
        }
      }
    }
  };
  return Timeline2;
})(Animation);
_setDefaults(Timeline.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var _addComplexStringPropTween = function _addComplexStringPropTween2(target, prop, start, end, setter, stringFilter, funcParam) {
  var pt = new PropTween(this._pt, target, prop, 0, 1, _renderComplexString, null, setter), index = 0, matchIndex = 0, result, startNums, color, endNum, chunk, startNum, hasRandom, a;
  pt.b = start;
  pt.e = end;
  start += "";
  end += "";
  if (hasRandom = ~end.indexOf("random(")) {
    end = _replaceRandom(end);
  }
  if (stringFilter) {
    a = [start, end];
    stringFilter(a, target, prop);
    start = a[0];
    end = a[1];
  }
  startNums = start.match(_complexStringNumExp) || [];
  while (result = _complexStringNumExp.exec(end)) {
    endNum = result[0];
    chunk = end.substring(index, result.index);
    if (color) {
      color = (color + 1) % 5;
    } else if (chunk.substr(-5) === "rgba(") {
      color = 1;
    }
    if (endNum !== startNums[matchIndex++]) {
      startNum = parseFloat(startNums[matchIndex - 1]) || 0;
      pt._pt = {
        _next: pt._pt,
        p: chunk || matchIndex === 1 ? chunk : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: startNum,
        c: endNum.charAt(1) === "=" ? _parseRelative(startNum, endNum) - startNum : parseFloat(endNum) - startNum,
        m: color && color < 4 ? Math.round : 0
      };
      index = _complexStringNumExp.lastIndex;
    }
  }
  pt.c = index < end.length ? end.substring(index, end.length) : "";
  pt.fp = funcParam;
  if (_relExp.test(end) || hasRandom) {
    pt.e = 0;
  }
  this._pt = pt;
  return pt;
};
var _addPropTween = function _addPropTween2(target, prop, start, end, index, targets, modifier, stringFilter, funcParam, optional) {
  _isFunction(end) && (end = end(index || 0, target, targets));
  var currentValue = target[prop], parsedStart = start !== "get" ? start : !_isFunction(currentValue) ? currentValue : funcParam ? target[prop.indexOf("set") || !_isFunction(target["get" + prop.substr(3)]) ? prop : "get" + prop.substr(3)](funcParam) : target[prop](), setter = !_isFunction(currentValue) ? _setterPlain : funcParam ? _setterFuncWithParam : _setterFunc, pt;
  if (_isString(end)) {
    if (~end.indexOf("random(")) {
      end = _replaceRandom(end);
    }
    if (end.charAt(1) === "=") {
      pt = _parseRelative(parsedStart, end) + (getUnit(parsedStart) || 0);
      if (pt || pt === 0) {
        end = pt;
      }
    }
  }
  if (!optional || parsedStart !== end || _forceAllPropTweens) {
    if (!isNaN(parsedStart * end) && end !== "") {
      pt = new PropTween(this._pt, target, prop, +parsedStart || 0, end - (parsedStart || 0), typeof currentValue === "boolean" ? _renderBoolean : _renderPlain, 0, setter);
      funcParam && (pt.fp = funcParam);
      modifier && pt.modifier(modifier, this, target);
      return this._pt = pt;
    }
    !currentValue && !(prop in target) && _missingPlugin(prop, end);
    return _addComplexStringPropTween.call(this, target, prop, parsedStart, end, setter, stringFilter || _config.stringFilter, funcParam);
  }
};
var _processVars = function _processVars2(vars, index, target, targets, tween) {
  _isFunction(vars) && (vars = _parseFuncOrString(vars, tween, index, target, targets));
  if (!_isObject(vars) || vars.style && vars.nodeType || _isArray(vars) || _isTypedArray(vars)) {
    return _isString(vars) ? _parseFuncOrString(vars, tween, index, target, targets) : vars;
  }
  var copy = {}, p;
  for (p in vars) {
    copy[p] = _parseFuncOrString(vars[p], tween, index, target, targets);
  }
  return copy;
};
var _checkPlugin = function _checkPlugin2(property, vars, tween, index, target, targets) {
  var plugin, pt, ptLookup, i;
  if (_plugins[property] && (plugin = new _plugins[property]()).init(target, plugin.rawVars ? vars[property] : _processVars(vars[property], index, target, targets, tween), tween, index, targets) !== false) {
    tween._pt = pt = new PropTween(tween._pt, target, property, 0, 1, plugin.render, plugin, 0, plugin.priority);
    if (tween !== _quickTween) {
      ptLookup = tween._ptLookup[tween._targets.indexOf(target)];
      i = plugin._props.length;
      while (i--) {
        ptLookup[plugin._props[i]] = pt;
      }
    }
  }
  return plugin;
};
var _overwritingTween;
var _forceAllPropTweens;
var _initTween = function _initTween2(tween, time, tTime) {
  var vars = tween.vars, ease = vars.ease, startAt = vars.startAt, immediateRender = vars.immediateRender, lazy = vars.lazy, onUpdate = vars.onUpdate, runBackwards = vars.runBackwards, yoyoEase = vars.yoyoEase, keyframes = vars.keyframes, autoRevert = vars.autoRevert, dur = tween._dur, prevStartAt = tween._startAt, targets = tween._targets, parent = tween.parent, fullTargets = parent && parent.data === "nested" ? parent.vars.targets : targets, autoOverwrite = tween._overwrite === "auto" && !_suppressOverwrites, tl = tween.timeline, cleanVars, i, p, pt, target, hasPriority, gsData, harness, plugin, ptLookup, index, harnessVars, overwritten;
  tl && (!keyframes || !ease) && (ease = "none");
  tween._ease = _parseEase(ease, _defaults.ease);
  tween._yEase = yoyoEase ? _invertEase(_parseEase(yoyoEase === true ? ease : yoyoEase, _defaults.ease)) : 0;
  if (yoyoEase && tween._yoyo && !tween._repeat) {
    yoyoEase = tween._yEase;
    tween._yEase = tween._ease;
    tween._ease = yoyoEase;
  }
  tween._from = !tl && !!vars.runBackwards;
  if (!tl || keyframes && !vars.stagger) {
    harness = targets[0] ? _getCache(targets[0]).harness : 0;
    harnessVars = harness && vars[harness.prop];
    cleanVars = _copyExcluding(vars, _reservedProps);
    if (prevStartAt) {
      prevStartAt._zTime < 0 && prevStartAt.progress(1);
      time < 0 && runBackwards && immediateRender && !autoRevert ? prevStartAt.render(-1, true) : prevStartAt.revert(runBackwards && dur ? _revertConfigNoKill : _startAtRevertConfig);
      prevStartAt._lazy = 0;
    }
    if (startAt) {
      _removeFromParent(tween._startAt = Tween.set(targets, _setDefaults({
        data: "isStart",
        overwrite: false,
        parent,
        immediateRender: true,
        lazy: !prevStartAt && _isNotFalse(lazy),
        startAt: null,
        delay: 0,
        onUpdate: onUpdate && function() {
          return _callback(tween, "onUpdate");
        },
        stagger: 0
      }, startAt)));
      tween._startAt._dp = 0;
      tween._startAt._sat = tween;
      time < 0 && (_reverting || !immediateRender && !autoRevert) && tween._startAt.revert(_revertConfigNoKill);
      if (immediateRender) {
        if (dur && time <= 0 && tTime <= 0) {
          time && (tween._zTime = time);
          return;
        }
      }
    } else if (runBackwards && dur) {
      if (!prevStartAt) {
        time && (immediateRender = false);
        p = _setDefaults({
          overwrite: false,
          data: "isFromStart",
          //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
          lazy: immediateRender && !prevStartAt && _isNotFalse(lazy),
          immediateRender,
          //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
          stagger: 0,
          parent
          //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
        }, cleanVars);
        harnessVars && (p[harness.prop] = harnessVars);
        _removeFromParent(tween._startAt = Tween.set(targets, p));
        tween._startAt._dp = 0;
        tween._startAt._sat = tween;
        time < 0 && (_reverting ? tween._startAt.revert(_revertConfigNoKill) : tween._startAt.render(-1, true));
        tween._zTime = time;
        if (!immediateRender) {
          _initTween2(tween._startAt, _tinyNum, _tinyNum);
        } else if (!time) {
          return;
        }
      }
    }
    tween._pt = tween._ptCache = 0;
    lazy = dur && _isNotFalse(lazy) || lazy && !dur;
    for (i = 0; i < targets.length; i++) {
      target = targets[i];
      gsData = target._gsap || _harness(targets)[i]._gsap;
      tween._ptLookup[i] = ptLookup = {};
      _lazyLookup[gsData.id] && _lazyTweens.length && _lazyRender();
      index = fullTargets === targets ? i : fullTargets.indexOf(target);
      if (harness && (plugin = new harness()).init(target, harnessVars || cleanVars, tween, index, fullTargets) !== false) {
        tween._pt = pt = new PropTween(tween._pt, target, plugin.name, 0, 1, plugin.render, plugin, 0, plugin.priority);
        plugin._props.forEach(function(name) {
          ptLookup[name] = pt;
        });
        plugin.priority && (hasPriority = 1);
      }
      if (!harness || harnessVars) {
        for (p in cleanVars) {
          if (_plugins[p] && (plugin = _checkPlugin(p, cleanVars, tween, index, target, fullTargets))) {
            plugin.priority && (hasPriority = 1);
          } else {
            ptLookup[p] = pt = _addPropTween.call(tween, target, p, "get", cleanVars[p], index, fullTargets, 0, vars.stringFilter);
          }
        }
      }
      tween._op && tween._op[i] && tween.kill(target, tween._op[i]);
      if (autoOverwrite && tween._pt) {
        _overwritingTween = tween;
        _globalTimeline.killTweensOf(target, ptLookup, tween.globalTime(time));
        overwritten = !tween.parent;
        _overwritingTween = 0;
      }
      tween._pt && lazy && (_lazyLookup[gsData.id] = 1);
    }
    hasPriority && _sortPropTweensByPriority(tween);
    tween._onInit && tween._onInit(tween);
  }
  tween._onUpdate = onUpdate;
  tween._initted = (!tween._op || tween._pt) && !overwritten;
  keyframes && time <= 0 && tl.render(_bigNum, true, true);
};
var _updatePropTweens = function _updatePropTweens2(tween, property, value, start, startIsRelative, ratio, time, skipRecursion) {
  var ptCache = (tween._pt && tween._ptCache || (tween._ptCache = {}))[property], pt, rootPT, lookup, i;
  if (!ptCache) {
    ptCache = tween._ptCache[property] = [];
    lookup = tween._ptLookup;
    i = tween._targets.length;
    while (i--) {
      pt = lookup[i][property];
      if (pt && pt.d && pt.d._pt) {
        pt = pt.d._pt;
        while (pt && pt.p !== property && pt.fp !== property) {
          pt = pt._next;
        }
      }
      if (!pt) {
        _forceAllPropTweens = 1;
        tween.vars[property] = "+=0";
        _initTween(tween, time);
        _forceAllPropTweens = 0;
        return skipRecursion ? _warn(property + " not eligible for reset") : 1;
      }
      ptCache.push(pt);
    }
  }
  i = ptCache.length;
  while (i--) {
    rootPT = ptCache[i];
    pt = rootPT._pt || rootPT;
    pt.s = (start || start === 0) && !startIsRelative ? start : pt.s + (start || 0) + ratio * pt.c;
    pt.c = value - pt.s;
    rootPT.e && (rootPT.e = _round(value) + getUnit(rootPT.e));
    rootPT.b && (rootPT.b = pt.s + getUnit(rootPT.b));
  }
};
var _addAliasesToVars = function _addAliasesToVars2(targets, vars) {
  var harness = targets[0] ? _getCache(targets[0]).harness : 0, propertyAliases = harness && harness.aliases, copy, p, i, aliases;
  if (!propertyAliases) {
    return vars;
  }
  copy = _merge({}, vars);
  for (p in propertyAliases) {
    if (p in copy) {
      aliases = propertyAliases[p].split(",");
      i = aliases.length;
      while (i--) {
        copy[aliases[i]] = copy[p];
      }
    }
  }
  return copy;
};
var _parseKeyframe = function _parseKeyframe2(prop, obj, allProps, easeEach) {
  var ease = obj.ease || easeEach || "power1.inOut", p, a;
  if (_isArray(obj)) {
    a = allProps[prop] || (allProps[prop] = []);
    obj.forEach(function(value, i) {
      return a.push({
        t: i / (obj.length - 1) * 100,
        v: value,
        e: ease
      });
    });
  } else {
    for (p in obj) {
      a = allProps[p] || (allProps[p] = []);
      p === "ease" || a.push({
        t: parseFloat(prop),
        v: obj[p],
        e: ease
      });
    }
  }
};
var _parseFuncOrString = function _parseFuncOrString2(value, tween, i, target, targets) {
  return _isFunction(value) ? value.call(tween, i, target, targets) : _isString(value) && ~value.indexOf("random(") ? _replaceRandom(value) : value;
};
var _staggerTweenProps = _callbackNames + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert";
var _staggerPropsToSkip = {};
_forEachName(_staggerTweenProps + ",id,stagger,delay,duration,paused,scrollTrigger", function(name) {
  return _staggerPropsToSkip[name] = 1;
});
var Tween = /* @__PURE__ */ (function(_Animation2) {
  _inheritsLoose(Tween2, _Animation2);
  function Tween2(targets, vars, position, skipInherit) {
    var _this3;
    if (typeof vars === "number") {
      position.duration = vars;
      vars = position;
      position = null;
    }
    _this3 = _Animation2.call(this, skipInherit ? vars : _inheritDefaults(vars)) || this;
    var _this3$vars = _this3.vars, duration = _this3$vars.duration, delay = _this3$vars.delay, immediateRender = _this3$vars.immediateRender, stagger = _this3$vars.stagger, overwrite = _this3$vars.overwrite, keyframes = _this3$vars.keyframes, defaults2 = _this3$vars.defaults, scrollTrigger = _this3$vars.scrollTrigger, yoyoEase = _this3$vars.yoyoEase, parent = vars.parent || _globalTimeline, parsedTargets = (_isArray(targets) || _isTypedArray(targets) ? _isNumber(targets[0]) : "length" in vars) ? [targets] : toArray(targets), tl, i, copy, l, p, curTarget, staggerFunc, staggerVarsToMerge;
    _this3._targets = parsedTargets.length ? _harness(parsedTargets) : _warn("GSAP target " + targets + " not found. https://gsap.com", !_config.nullTargetWarn) || [];
    _this3._ptLookup = [];
    _this3._overwrite = overwrite;
    if (keyframes || stagger || _isFuncOrString(duration) || _isFuncOrString(delay)) {
      vars = _this3.vars;
      tl = _this3.timeline = new Timeline({
        data: "nested",
        defaults: defaults2 || {},
        targets: parent && parent.data === "nested" ? parent.vars.targets : parsedTargets
      });
      tl.kill();
      tl.parent = tl._dp = _assertThisInitialized(_this3);
      tl._start = 0;
      if (stagger || _isFuncOrString(duration) || _isFuncOrString(delay)) {
        l = parsedTargets.length;
        staggerFunc = stagger && distribute(stagger);
        if (_isObject(stagger)) {
          for (p in stagger) {
            if (~_staggerTweenProps.indexOf(p)) {
              staggerVarsToMerge || (staggerVarsToMerge = {});
              staggerVarsToMerge[p] = stagger[p];
            }
          }
        }
        for (i = 0; i < l; i++) {
          copy = _copyExcluding(vars, _staggerPropsToSkip);
          copy.stagger = 0;
          yoyoEase && (copy.yoyoEase = yoyoEase);
          staggerVarsToMerge && _merge(copy, staggerVarsToMerge);
          curTarget = parsedTargets[i];
          copy.duration = +_parseFuncOrString(duration, _assertThisInitialized(_this3), i, curTarget, parsedTargets);
          copy.delay = (+_parseFuncOrString(delay, _assertThisInitialized(_this3), i, curTarget, parsedTargets) || 0) - _this3._delay;
          if (!stagger && l === 1 && copy.delay) {
            _this3._delay = delay = copy.delay;
            _this3._start += delay;
            copy.delay = 0;
          }
          tl.to(curTarget, copy, staggerFunc ? staggerFunc(i, curTarget, parsedTargets) : 0);
          tl._ease = _easeMap.none;
        }
        tl.duration() ? duration = delay = 0 : _this3.timeline = 0;
      } else if (keyframes) {
        _inheritDefaults(_setDefaults(tl.vars.defaults, {
          ease: "none"
        }));
        tl._ease = _parseEase(keyframes.ease || vars.ease || "none");
        var time = 0, a, kf, v;
        if (_isArray(keyframes)) {
          keyframes.forEach(function(frame) {
            return tl.to(parsedTargets, frame, ">");
          });
          tl.duration();
        } else {
          copy = {};
          for (p in keyframes) {
            p === "ease" || p === "easeEach" || _parseKeyframe(p, keyframes[p], copy, keyframes.easeEach);
          }
          for (p in copy) {
            a = copy[p].sort(function(a2, b) {
              return a2.t - b.t;
            });
            time = 0;
            for (i = 0; i < a.length; i++) {
              kf = a[i];
              v = {
                ease: kf.e,
                duration: (kf.t - (i ? a[i - 1].t : 0)) / 100 * duration
              };
              v[p] = kf.v;
              tl.to(parsedTargets, v, time);
              time += v.duration;
            }
          }
          tl.duration() < duration && tl.to({}, {
            duration: duration - tl.duration()
          });
        }
      }
      duration || _this3.duration(duration = tl.duration());
    } else {
      _this3.timeline = 0;
    }
    if (overwrite === true && !_suppressOverwrites) {
      _overwritingTween = _assertThisInitialized(_this3);
      _globalTimeline.killTweensOf(parsedTargets);
      _overwritingTween = 0;
    }
    _addToTimeline(parent, _assertThisInitialized(_this3), position);
    vars.reversed && _this3.reverse();
    vars.paused && _this3.paused(true);
    if (immediateRender || !duration && !keyframes && _this3._start === _roundPrecise(parent._time) && _isNotFalse(immediateRender) && _hasNoPausedAncestors(_assertThisInitialized(_this3)) && parent.data !== "nested") {
      _this3._tTime = -_tinyNum;
      _this3.render(Math.max(0, -delay) || 0);
    }
    scrollTrigger && _scrollTrigger(_assertThisInitialized(_this3), scrollTrigger);
    return _this3;
  }
  var _proto3 = Tween2.prototype;
  _proto3.render = function render3(totalTime, suppressEvents, force) {
    var prevTime = this._time, tDur = this._tDur, dur = this._dur, isNegative = totalTime < 0, tTime = totalTime > tDur - _tinyNum && !isNegative ? tDur : totalTime < _tinyNum ? 0 : totalTime, time, pt, iteration, cycleDuration, prevIteration, isYoyo, ratio, timeline2, yoyoEase;
    if (!dur) {
      _renderZeroDurationTween(this, totalTime, suppressEvents, force);
    } else if (tTime !== this._tTime || !totalTime || force || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== isNegative || this._lazy) {
      time = tTime;
      timeline2 = this.timeline;
      if (this._repeat) {
        cycleDuration = dur + this._rDelay;
        if (this._repeat < -1 && isNegative) {
          return this.totalTime(cycleDuration * 100 + totalTime, suppressEvents, force);
        }
        time = _roundPrecise(tTime % cycleDuration);
        if (tTime === tDur) {
          iteration = this._repeat;
          time = dur;
        } else {
          prevIteration = _roundPrecise(tTime / cycleDuration);
          iteration = ~~prevIteration;
          if (iteration && iteration === prevIteration) {
            time = dur;
            iteration--;
          } else if (time > dur) {
            time = dur;
          }
        }
        isYoyo = this._yoyo && iteration & 1;
        if (isYoyo) {
          yoyoEase = this._yEase;
          time = dur - time;
        }
        prevIteration = _animationCycle(this._tTime, cycleDuration);
        if (time === prevTime && !force && this._initted && iteration === prevIteration) {
          this._tTime = tTime;
          return this;
        }
        if (iteration !== prevIteration) {
          timeline2 && this._yEase && _propagateYoyoEase(timeline2, isYoyo);
          if (this.vars.repeatRefresh && !isYoyo && !this._lock && time !== cycleDuration && this._initted) {
            this._lock = force = 1;
            this.render(_roundPrecise(cycleDuration * iteration), true).invalidate()._lock = 0;
          }
        }
      }
      if (!this._initted) {
        if (_attemptInitTween(this, isNegative ? totalTime : time, force, suppressEvents, tTime)) {
          this._tTime = 0;
          return this;
        }
        if (prevTime !== this._time && !(force && this.vars.repeatRefresh && iteration !== prevIteration)) {
          return this;
        }
        if (dur !== this._dur) {
          return this.render(totalTime, suppressEvents, force);
        }
      }
      this._tTime = tTime;
      this._time = time;
      if (!this._act && this._ts) {
        this._act = 1;
        this._lazy = 0;
      }
      this.ratio = ratio = (yoyoEase || this._ease)(time / dur);
      if (this._from) {
        this.ratio = ratio = 1 - ratio;
      }
      if (!prevTime && tTime && !suppressEvents && !prevIteration) {
        _callback(this, "onStart");
        if (this._tTime !== tTime) {
          return this;
        }
      }
      pt = this._pt;
      while (pt) {
        pt.r(ratio, pt.d);
        pt = pt._next;
      }
      timeline2 && timeline2.render(totalTime < 0 ? totalTime : timeline2._dur * timeline2._ease(time / this._dur), suppressEvents, force) || this._startAt && (this._zTime = totalTime);
      if (this._onUpdate && !suppressEvents) {
        isNegative && _rewindStartAt(this, totalTime, suppressEvents, force);
        _callback(this, "onUpdate");
      }
      this._repeat && iteration !== prevIteration && this.vars.onRepeat && !suppressEvents && this.parent && _callback(this, "onRepeat");
      if ((tTime === this._tDur || !tTime) && this._tTime === tTime) {
        isNegative && !this._onUpdate && _rewindStartAt(this, totalTime, true, true);
        (totalTime || !dur) && (tTime === this._tDur && this._ts > 0 || !tTime && this._ts < 0) && _removeFromParent(this, 1);
        if (!suppressEvents && !(isNegative && !prevTime) && (tTime || prevTime || isYoyo)) {
          _callback(this, tTime === tDur ? "onComplete" : "onReverseComplete", true);
          this._prom && !(tTime < tDur && this.timeScale() > 0) && this._prom();
        }
      }
    }
    return this;
  };
  _proto3.targets = function targets() {
    return this._targets;
  };
  _proto3.invalidate = function invalidate(soft) {
    (!soft || !this.vars.runBackwards) && (this._startAt = 0);
    this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0;
    this._ptLookup = [];
    this.timeline && this.timeline.invalidate(soft);
    return _Animation2.prototype.invalidate.call(this, soft);
  };
  _proto3.resetTo = function resetTo(property, value, start, startIsRelative, skipRecursion) {
    _tickerActive || _ticker.wake();
    this._ts || this.play();
    var time = Math.min(this._dur, (this._dp._time - this._start) * this._ts), ratio;
    this._initted || _initTween(this, time);
    ratio = this._ease(time / this._dur);
    if (_updatePropTweens(this, property, value, start, startIsRelative, ratio, time, skipRecursion)) {
      return this.resetTo(property, value, start, startIsRelative, 1);
    }
    _alignPlayhead(this, 0);
    this.parent || _addLinkedListItem(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0);
    return this.render(0);
  };
  _proto3.kill = function kill(targets, vars) {
    if (vars === void 0) {
      vars = "all";
    }
    if (!targets && (!vars || vars === "all")) {
      this._lazy = this._pt = 0;
      this.parent ? _interrupt(this) : this.scrollTrigger && this.scrollTrigger.kill(!!_reverting);
      return this;
    }
    if (this.timeline) {
      var tDur = this.timeline.totalDuration();
      this.timeline.killTweensOf(targets, vars, _overwritingTween && _overwritingTween.vars.overwrite !== true)._first || _interrupt(this);
      this.parent && tDur !== this.timeline.totalDuration() && _setDuration(this, this._dur * this.timeline._tDur / tDur, 0, 1);
      return this;
    }
    var parsedTargets = this._targets, killingTargets = targets ? toArray(targets) : parsedTargets, propTweenLookup = this._ptLookup, firstPT = this._pt, overwrittenProps, curLookup, curOverwriteProps, props, p, pt, i;
    if ((!vars || vars === "all") && _arraysMatch(parsedTargets, killingTargets)) {
      vars === "all" && (this._pt = 0);
      return _interrupt(this);
    }
    overwrittenProps = this._op = this._op || [];
    if (vars !== "all") {
      if (_isString(vars)) {
        p = {};
        _forEachName(vars, function(name) {
          return p[name] = 1;
        });
        vars = p;
      }
      vars = _addAliasesToVars(parsedTargets, vars);
    }
    i = parsedTargets.length;
    while (i--) {
      if (~killingTargets.indexOf(parsedTargets[i])) {
        curLookup = propTweenLookup[i];
        if (vars === "all") {
          overwrittenProps[i] = vars;
          props = curLookup;
          curOverwriteProps = {};
        } else {
          curOverwriteProps = overwrittenProps[i] = overwrittenProps[i] || {};
          props = vars;
        }
        for (p in props) {
          pt = curLookup && curLookup[p];
          if (pt) {
            if (!("kill" in pt.d) || pt.d.kill(p) === true) {
              _removeLinkedListItem(this, pt, "_pt");
            }
            delete curLookup[p];
          }
          if (curOverwriteProps !== "all") {
            curOverwriteProps[p] = 1;
          }
        }
      }
    }
    this._initted && !this._pt && firstPT && _interrupt(this);
    return this;
  };
  Tween2.to = function to(targets, vars) {
    return new Tween2(targets, vars, arguments[2]);
  };
  Tween2.from = function from(targets, vars) {
    return _createTweenType(1, arguments);
  };
  Tween2.delayedCall = function delayedCall(delay, callback, params, scope) {
    return new Tween2(callback, 0, {
      immediateRender: false,
      lazy: false,
      overwrite: false,
      delay,
      onComplete: callback,
      onReverseComplete: callback,
      onCompleteParams: params,
      onReverseCompleteParams: params,
      callbackScope: scope
    });
  };
  Tween2.fromTo = function fromTo(targets, fromVars, toVars) {
    return _createTweenType(2, arguments);
  };
  Tween2.set = function set(targets, vars) {
    vars.duration = 0;
    vars.repeatDelay || (vars.repeat = 0);
    return new Tween2(targets, vars);
  };
  Tween2.killTweensOf = function killTweensOf(targets, props, onlyActive) {
    return _globalTimeline.killTweensOf(targets, props, onlyActive);
  };
  return Tween2;
})(Animation);
_setDefaults(Tween.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
_forEachName("staggerTo,staggerFrom,staggerFromTo", function(name) {
  Tween[name] = function() {
    var tl = new Timeline(), params = _slice.call(arguments, 0);
    params.splice(name === "staggerFromTo" ? 5 : 4, 0, 0);
    return tl[name].apply(tl, params);
  };
});
var _setterPlain = function _setterPlain2(target, property, value) {
  return target[property] = value;
};
var _setterFunc = function _setterFunc2(target, property, value) {
  return target[property](value);
};
var _setterFuncWithParam = function _setterFuncWithParam2(target, property, value, data) {
  return target[property](data.fp, value);
};
var _setterAttribute = function _setterAttribute2(target, property, value) {
  return target.setAttribute(property, value);
};
var _getSetter = function _getSetter2(target, property) {
  return _isFunction(target[property]) ? _setterFunc : _isUndefined(target[property]) && target.setAttribute ? _setterAttribute : _setterPlain;
};
var _renderPlain = function _renderPlain2(ratio, data) {
  return data.set(data.t, data.p, Math.round((data.s + data.c * ratio) * 1e6) / 1e6, data);
};
var _renderBoolean = function _renderBoolean2(ratio, data) {
  return data.set(data.t, data.p, !!(data.s + data.c * ratio), data);
};
var _renderComplexString = function _renderComplexString2(ratio, data) {
  var pt = data._pt, s = "";
  if (!ratio && data.b) {
    s = data.b;
  } else if (ratio === 1 && data.e) {
    s = data.e;
  } else {
    while (pt) {
      s = pt.p + (pt.m ? pt.m(pt.s + pt.c * ratio) : Math.round((pt.s + pt.c * ratio) * 1e4) / 1e4) + s;
      pt = pt._next;
    }
    s += data.c;
  }
  data.set(data.t, data.p, s, data);
};
var _renderPropTweens = function _renderPropTweens2(ratio, data) {
  var pt = data._pt;
  while (pt) {
    pt.r(ratio, pt.d);
    pt = pt._next;
  }
};
var _addPluginModifier = function _addPluginModifier2(modifier, tween, target, property) {
  var pt = this._pt, next;
  while (pt) {
    next = pt._next;
    pt.p === property && pt.modifier(modifier, tween, target);
    pt = next;
  }
};
var _killPropTweensOf = function _killPropTweensOf2(property) {
  var pt = this._pt, hasNonDependentRemaining, next;
  while (pt) {
    next = pt._next;
    if (pt.p === property && !pt.op || pt.op === property) {
      _removeLinkedListItem(this, pt, "_pt");
    } else if (!pt.dep) {
      hasNonDependentRemaining = 1;
    }
    pt = next;
  }
  return !hasNonDependentRemaining;
};
var _setterWithModifier = function _setterWithModifier2(target, property, value, data) {
  data.mSet(target, property, data.m.call(data.tween, value, data.mt), data);
};
var _sortPropTweensByPriority = function _sortPropTweensByPriority2(parent) {
  var pt = parent._pt, next, pt2, first, last;
  while (pt) {
    next = pt._next;
    pt2 = first;
    while (pt2 && pt2.pr > pt.pr) {
      pt2 = pt2._next;
    }
    if (pt._prev = pt2 ? pt2._prev : last) {
      pt._prev._next = pt;
    } else {
      first = pt;
    }
    if (pt._next = pt2) {
      pt2._prev = pt;
    } else {
      last = pt;
    }
    pt = next;
  }
  parent._pt = first;
};
var PropTween = /* @__PURE__ */ (function() {
  function PropTween2(next, target, prop, start, change, renderer, data, setter, priority) {
    this.t = target;
    this.s = start;
    this.c = change;
    this.p = prop;
    this.r = renderer || _renderPlain;
    this.d = data || this;
    this.set = setter || _setterPlain;
    this.pr = priority || 0;
    this._next = next;
    if (next) {
      next._prev = this;
    }
  }
  var _proto4 = PropTween2.prototype;
  _proto4.modifier = function modifier(func, tween, target) {
    this.mSet = this.mSet || this.set;
    this.set = _setterWithModifier;
    this.m = func;
    this.mt = target;
    this.tween = tween;
  };
  return PropTween2;
})();
_forEachName(_callbackNames + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger", function(name) {
  return _reservedProps[name] = 1;
});
_globals.TweenMax = _globals.TweenLite = Tween;
_globals.TimelineLite = _globals.TimelineMax = Timeline;
_globalTimeline = new Timeline({
  sortChildren: false,
  defaults: _defaults,
  autoRemoveChildren: true,
  id: "root",
  smoothChildTiming: true
});
_config.stringFilter = _colorStringFilter;
var _media = [];
var _listeners = {};
var _emptyArray = [];
var _lastMediaTime = 0;
var _contextID = 0;
var _dispatch = function _dispatch2(type) {
  return (_listeners[type] || _emptyArray).map(function(f) {
    return f();
  });
};
var _onMediaChange = function _onMediaChange2() {
  var time = Date.now(), matches = [];
  if (time - _lastMediaTime > 2) {
    _dispatch("matchMediaInit");
    _media.forEach(function(c) {
      var queries = c.queries, conditions = c.conditions, match, p, anyMatch, toggled;
      for (p in queries) {
        match = _win.matchMedia(queries[p]).matches;
        match && (anyMatch = 1);
        if (match !== conditions[p]) {
          conditions[p] = match;
          toggled = 1;
        }
      }
      if (toggled) {
        c.revert();
        anyMatch && matches.push(c);
      }
    });
    _dispatch("matchMediaRevert");
    matches.forEach(function(c) {
      return c.onMatch(c, function(func) {
        return c.add(null, func);
      });
    });
    _lastMediaTime = time;
    _dispatch("matchMedia");
  }
};
var Context = /* @__PURE__ */ (function() {
  function Context2(func, scope) {
    this.selector = scope && selector(scope);
    this.data = [];
    this._r = [];
    this.isReverted = false;
    this.id = _contextID++;
    func && this.add(func);
  }
  var _proto5 = Context2.prototype;
  _proto5.add = function add(name, func, scope) {
    if (_isFunction(name)) {
      scope = func;
      func = name;
      name = _isFunction;
    }
    var self2 = this, f = function f2() {
      var prev = _context, prevSelector = self2.selector, result;
      prev && prev !== self2 && prev.data.push(self2);
      scope && (self2.selector = selector(scope));
      _context = self2;
      result = func.apply(self2, arguments);
      _isFunction(result) && self2._r.push(result);
      _context = prev;
      self2.selector = prevSelector;
      self2.isReverted = false;
      return result;
    };
    self2.last = f;
    return name === _isFunction ? f(self2, function(func2) {
      return self2.add(null, func2);
    }) : name ? self2[name] = f : f;
  };
  _proto5.ignore = function ignore(func) {
    var prev = _context;
    _context = null;
    func(this);
    _context = prev;
  };
  _proto5.getTweens = function getTweens() {
    var a = [];
    this.data.forEach(function(e) {
      return e instanceof Context2 ? a.push.apply(a, e.getTweens()) : e instanceof Tween && !(e.parent && e.parent.data === "nested") && a.push(e);
    });
    return a;
  };
  _proto5.clear = function clear() {
    this._r.length = this.data.length = 0;
  };
  _proto5.kill = function kill(revert, matchMedia3) {
    var _this4 = this;
    if (revert) {
      (function() {
        var tweens = _this4.getTweens(), i2 = _this4.data.length, t;
        while (i2--) {
          t = _this4.data[i2];
          if (t.data === "isFlip") {
            t.revert();
            t.getChildren(true, true, false).forEach(function(tween) {
              return tweens.splice(tweens.indexOf(tween), 1);
            });
          }
        }
        tweens.map(function(t2) {
          return {
            g: t2._dur || t2._delay || t2._sat && !t2._sat.vars.immediateRender ? t2.globalTime(0) : -Infinity,
            t: t2
          };
        }).sort(function(a, b) {
          return b.g - a.g || -Infinity;
        }).forEach(function(o) {
          return o.t.revert(revert);
        });
        i2 = _this4.data.length;
        while (i2--) {
          t = _this4.data[i2];
          if (t instanceof Timeline) {
            if (t.data !== "nested") {
              t.scrollTrigger && t.scrollTrigger.revert();
              t.kill();
            }
          } else {
            !(t instanceof Tween) && t.revert && t.revert(revert);
          }
        }
        _this4._r.forEach(function(f) {
          return f(revert, _this4);
        });
        _this4.isReverted = true;
      })();
    } else {
      this.data.forEach(function(e) {
        return e.kill && e.kill();
      });
    }
    this.clear();
    if (matchMedia3) {
      var i = _media.length;
      while (i--) {
        _media[i].id === this.id && _media.splice(i, 1);
      }
    }
  };
  _proto5.revert = function revert(config3) {
    this.kill(config3 || {});
  };
  return Context2;
})();
var MatchMedia = /* @__PURE__ */ (function() {
  function MatchMedia2(scope) {
    this.contexts = [];
    this.scope = scope;
    _context && _context.data.push(this);
  }
  var _proto6 = MatchMedia2.prototype;
  _proto6.add = function add(conditions, func, scope) {
    _isObject(conditions) || (conditions = {
      matches: conditions
    });
    var context3 = new Context(0, scope || this.scope), cond = context3.conditions = {}, mq, p, active;
    _context && !context3.selector && (context3.selector = _context.selector);
    this.contexts.push(context3);
    func = context3.add("onMatch", func);
    context3.queries = conditions;
    for (p in conditions) {
      if (p === "all") {
        active = 1;
      } else {
        mq = _win.matchMedia(conditions[p]);
        if (mq) {
          _media.indexOf(context3) < 0 && _media.push(context3);
          (cond[p] = mq.matches) && (active = 1);
          mq.addListener ? mq.addListener(_onMediaChange) : mq.addEventListener("change", _onMediaChange);
        }
      }
    }
    active && func(context3, function(f) {
      return context3.add(null, f);
    });
    return this;
  };
  _proto6.revert = function revert(config3) {
    this.kill(config3 || {});
  };
  _proto6.kill = function kill(revert) {
    this.contexts.forEach(function(c) {
      return c.kill(revert, true);
    });
  };
  return MatchMedia2;
})();
var _gsap = {
  registerPlugin: function registerPlugin() {
    for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
      args[_key2] = arguments[_key2];
    }
    args.forEach(function(config3) {
      return _createPlugin(config3);
    });
  },
  timeline: function timeline(vars) {
    return new Timeline(vars);
  },
  getTweensOf: function getTweensOf(targets, onlyActive) {
    return _globalTimeline.getTweensOf(targets, onlyActive);
  },
  getProperty: function getProperty(target, property, unit, uncache) {
    _isString(target) && (target = toArray(target)[0]);
    var getter = _getCache(target || {}).get, format = unit ? _passThrough : _numericIfPossible;
    unit === "native" && (unit = "");
    return !target ? target : !property ? function(property2, unit2, uncache2) {
      return format((_plugins[property2] && _plugins[property2].get || getter)(target, property2, unit2, uncache2));
    } : format((_plugins[property] && _plugins[property].get || getter)(target, property, unit, uncache));
  },
  quickSetter: function quickSetter(target, property, unit) {
    target = toArray(target);
    if (target.length > 1) {
      var setters = target.map(function(t) {
        return gsap.quickSetter(t, property, unit);
      }), l = setters.length;
      return function(value) {
        var i = l;
        while (i--) {
          setters[i](value);
        }
      };
    }
    target = target[0] || {};
    var Plugin = _plugins[property], cache = _getCache(target), p = cache.harness && (cache.harness.aliases || {})[property] || property, setter = Plugin ? function(value) {
      var p2 = new Plugin();
      _quickTween._pt = 0;
      p2.init(target, unit ? value + unit : value, _quickTween, 0, [target]);
      p2.render(1, p2);
      _quickTween._pt && _renderPropTweens(1, _quickTween);
    } : cache.set(target, p);
    return Plugin ? setter : function(value) {
      return setter(target, p, unit ? value + unit : value, cache, 1);
    };
  },
  quickTo: function quickTo(target, property, vars) {
    var _setDefaults22;
    var tween = gsap.to(target, _setDefaults((_setDefaults22 = {}, _setDefaults22[property] = "+=0.1", _setDefaults22.paused = true, _setDefaults22.stagger = 0, _setDefaults22), vars || {})), func = function func2(value, start, startIsRelative) {
      return tween.resetTo(property, value, start, startIsRelative);
    };
    func.tween = tween;
    return func;
  },
  isTweening: function isTweening(targets) {
    return _globalTimeline.getTweensOf(targets, true).length > 0;
  },
  defaults: function defaults(value) {
    value && value.ease && (value.ease = _parseEase(value.ease, _defaults.ease));
    return _mergeDeep(_defaults, value || {});
  },
  config: function config2(value) {
    return _mergeDeep(_config, value || {});
  },
  registerEffect: function registerEffect(_ref3) {
    var name = _ref3.name, effect = _ref3.effect, plugins = _ref3.plugins, defaults2 = _ref3.defaults, extendTimeline = _ref3.extendTimeline;
    (plugins || "").split(",").forEach(function(pluginName) {
      return pluginName && !_plugins[pluginName] && !_globals[pluginName] && _warn(name + " effect requires " + pluginName + " plugin.");
    });
    _effects[name] = function(targets, vars, tl) {
      return effect(toArray(targets), _setDefaults(vars || {}, defaults2), tl);
    };
    if (extendTimeline) {
      Timeline.prototype[name] = function(targets, vars, position) {
        return this.add(_effects[name](targets, _isObject(vars) ? vars : (position = vars) && {}, this), position);
      };
    }
  },
  registerEase: function registerEase(name, ease) {
    _easeMap[name] = _parseEase(ease);
  },
  parseEase: function parseEase(ease, defaultEase) {
    return arguments.length ? _parseEase(ease, defaultEase) : _easeMap;
  },
  getById: function getById(id) {
    return _globalTimeline.getById(id);
  },
  exportRoot: function exportRoot(vars, includeDelayedCalls) {
    if (vars === void 0) {
      vars = {};
    }
    var tl = new Timeline(vars), child, next;
    tl.smoothChildTiming = _isNotFalse(vars.smoothChildTiming);
    _globalTimeline.remove(tl);
    tl._dp = 0;
    tl._time = tl._tTime = _globalTimeline._time;
    child = _globalTimeline._first;
    while (child) {
      next = child._next;
      if (includeDelayedCalls || !(!child._dur && child instanceof Tween && child.vars.onComplete === child._targets[0])) {
        _addToTimeline(tl, child, child._start - child._delay);
      }
      child = next;
    }
    _addToTimeline(_globalTimeline, tl, 0);
    return tl;
  },
  context: function context(func, scope) {
    return func ? new Context(func, scope) : _context;
  },
  matchMedia: function matchMedia2(scope) {
    return new MatchMedia(scope);
  },
  matchMediaRefresh: function matchMediaRefresh() {
    return _media.forEach(function(c) {
      var cond = c.conditions, found, p;
      for (p in cond) {
        if (cond[p]) {
          cond[p] = false;
          found = 1;
        }
      }
      found && c.revert();
    }) || _onMediaChange();
  },
  addEventListener: function addEventListener(type, callback) {
    var a = _listeners[type] || (_listeners[type] = []);
    ~a.indexOf(callback) || a.push(callback);
  },
  removeEventListener: function removeEventListener(type, callback) {
    var a = _listeners[type], i = a && a.indexOf(callback);
    i >= 0 && a.splice(i, 1);
  },
  utils: {
    wrap,
    wrapYoyo,
    distribute,
    random,
    snap,
    normalize,
    getUnit,
    clamp,
    splitColor,
    toArray,
    selector,
    mapRange,
    pipe,
    unitize,
    interpolate,
    shuffle
  },
  install: _install,
  effects: _effects,
  ticker: _ticker,
  updateRoot: Timeline.updateRoot,
  plugins: _plugins,
  globalTimeline: _globalTimeline,
  core: {
    PropTween,
    globals: _addGlobal,
    Tween,
    Timeline,
    Animation,
    getCache: _getCache,
    _removeLinkedListItem,
    reverting: function reverting() {
      return _reverting;
    },
    context: function context2(toAdd) {
      if (toAdd && _context) {
        _context.data.push(toAdd);
        toAdd._ctx = _context;
      }
      return _context;
    },
    suppressOverwrites: function suppressOverwrites(value) {
      return _suppressOverwrites = value;
    }
  }
};
_forEachName("to,from,fromTo,delayedCall,set,killTweensOf", function(name) {
  return _gsap[name] = Tween[name];
});
_ticker.add(Timeline.updateRoot);
_quickTween = _gsap.to({}, {
  duration: 0
});
var _getPluginPropTween = function _getPluginPropTween2(plugin, prop) {
  var pt = plugin._pt;
  while (pt && pt.p !== prop && pt.op !== prop && pt.fp !== prop) {
    pt = pt._next;
  }
  return pt;
};
var _addModifiers = function _addModifiers2(tween, modifiers) {
  var targets = tween._targets, p, i, pt;
  for (p in modifiers) {
    i = targets.length;
    while (i--) {
      pt = tween._ptLookup[i][p];
      if (pt && (pt = pt.d)) {
        if (pt._pt) {
          pt = _getPluginPropTween(pt, p);
        }
        pt && pt.modifier && pt.modifier(modifiers[p], tween, targets[i], p);
      }
    }
  }
};
var _buildModifierPlugin = function _buildModifierPlugin2(name, modifier) {
  return {
    name,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function init4(target, vars, tween) {
      tween._onInit = function(tween2) {
        var temp, p;
        if (_isString(vars)) {
          temp = {};
          _forEachName(vars, function(name2) {
            return temp[name2] = 1;
          });
          vars = temp;
        }
        if (modifier) {
          temp = {};
          for (p in vars) {
            temp[p] = modifier(vars[p]);
          }
          vars = temp;
        }
        _addModifiers(tween2, vars);
      };
    }
  };
};
var gsap = _gsap.registerPlugin({
  name: "attr",
  init: function init(target, vars, tween, index, targets) {
    var p, pt, v;
    this.tween = tween;
    for (p in vars) {
      v = target.getAttribute(p) || "";
      pt = this.add(target, "setAttribute", (v || 0) + "", vars[p], index, targets, 0, 0, p);
      pt.op = p;
      pt.b = v;
      this._props.push(p);
    }
  },
  render: function render(ratio, data) {
    var pt = data._pt;
    while (pt) {
      _reverting ? pt.set(pt.t, pt.p, pt.b, pt) : pt.r(ratio, pt.d);
      pt = pt._next;
    }
  }
}, {
  name: "endArray",
  headless: 1,
  init: function init2(target, value) {
    var i = value.length;
    while (i--) {
      this.add(target, i, target[i] || 0, value[i], 0, 0, 0, 0, 0, 1);
    }
  }
}, _buildModifierPlugin("roundProps", _roundModifier), _buildModifierPlugin("modifiers"), _buildModifierPlugin("snap", snap)) || _gsap;
Tween.version = Timeline.version = gsap.version = "3.13.0";
_coreReady = 1;
_windowExists() && _wake();
var Power0 = _easeMap.Power0;
var Power1 = _easeMap.Power1;
var Power2 = _easeMap.Power2;
var Power3 = _easeMap.Power3;
var Power4 = _easeMap.Power4;
var Linear = _easeMap.Linear;
var Quad = _easeMap.Quad;
var Cubic = _easeMap.Cubic;
var Quart = _easeMap.Quart;
var Quint = _easeMap.Quint;
var Strong = _easeMap.Strong;
var Elastic = _easeMap.Elastic;
var Back = _easeMap.Back;
var SteppedEase = _easeMap.SteppedEase;
var Bounce = _easeMap.Bounce;
var Sine = _easeMap.Sine;
var Expo = _easeMap.Expo;
var Circ = _easeMap.Circ;

// animation-library/node_modules/gsap/CSSPlugin.js
init_define_aliases();
init_define_animLang();
var _win2;
var _doc2;
var _docElement;
var _pluginInitted;
var _tempDiv;
var _tempDivStyler;
var _recentSetterPlugin;
var _reverting2;
var _windowExists3 = function _windowExists4() {
  return typeof window !== "undefined";
};
var _transformProps = {};
var _RAD2DEG = 180 / Math.PI;
var _DEG2RAD = Math.PI / 180;
var _atan2 = Math.atan2;
var _bigNum2 = 1e8;
var _capsExp = /([A-Z])/g;
var _horizontalExp = /(left|right|width|margin|padding|x)/i;
var _complexExp = /[\s,\(]\S/;
var _propertyAliases = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
};
var _renderCSSProp = function _renderCSSProp2(ratio, data) {
  return data.set(data.t, data.p, Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u, data);
};
var _renderPropWithEnd = function _renderPropWithEnd2(ratio, data) {
  return data.set(data.t, data.p, ratio === 1 ? data.e : Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u, data);
};
var _renderCSSPropWithBeginning = function _renderCSSPropWithBeginning2(ratio, data) {
  return data.set(data.t, data.p, ratio ? Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u : data.b, data);
};
var _renderRoundedCSSProp = function _renderRoundedCSSProp2(ratio, data) {
  var value = data.s + data.c * ratio;
  data.set(data.t, data.p, ~~(value + (value < 0 ? -0.5 : 0.5)) + data.u, data);
};
var _renderNonTweeningValue = function _renderNonTweeningValue2(ratio, data) {
  return data.set(data.t, data.p, ratio ? data.e : data.b, data);
};
var _renderNonTweeningValueOnlyAtEnd = function _renderNonTweeningValueOnlyAtEnd2(ratio, data) {
  return data.set(data.t, data.p, ratio !== 1 ? data.b : data.e, data);
};
var _setterCSSStyle = function _setterCSSStyle2(target, property, value) {
  return target.style[property] = value;
};
var _setterCSSProp = function _setterCSSProp2(target, property, value) {
  return target.style.setProperty(property, value);
};
var _setterTransform = function _setterTransform2(target, property, value) {
  return target._gsap[property] = value;
};
var _setterScale = function _setterScale2(target, property, value) {
  return target._gsap.scaleX = target._gsap.scaleY = value;
};
var _setterScaleWithRender = function _setterScaleWithRender2(target, property, value, data, ratio) {
  var cache = target._gsap;
  cache.scaleX = cache.scaleY = value;
  cache.renderTransform(ratio, cache);
};
var _setterTransformWithRender = function _setterTransformWithRender2(target, property, value, data, ratio) {
  var cache = target._gsap;
  cache[property] = value;
  cache.renderTransform(ratio, cache);
};
var _transformProp = "transform";
var _transformOriginProp = _transformProp + "Origin";
var _saveStyle = function _saveStyle2(property, isNotCSS) {
  var _this = this;
  var target = this.target, style = target.style, cache = target._gsap;
  if (property in _transformProps && style) {
    this.tfm = this.tfm || {};
    if (property !== "transform") {
      property = _propertyAliases[property] || property;
      ~property.indexOf(",") ? property.split(",").forEach(function(a) {
        return _this.tfm[a] = _get(target, a);
      }) : this.tfm[property] = cache.x ? cache[property] : _get(target, property);
      property === _transformOriginProp && (this.tfm.zOrigin = cache.zOrigin);
    } else {
      return _propertyAliases.transform.split(",").forEach(function(p) {
        return _saveStyle2.call(_this, p, isNotCSS);
      });
    }
    if (this.props.indexOf(_transformProp) >= 0) {
      return;
    }
    if (cache.svg) {
      this.svgo = target.getAttribute("data-svg-origin");
      this.props.push(_transformOriginProp, isNotCSS, "");
    }
    property = _transformProp;
  }
  (style || isNotCSS) && this.props.push(property, isNotCSS, style[property]);
};
var _removeIndependentTransforms = function _removeIndependentTransforms2(style) {
  if (style.translate) {
    style.removeProperty("translate");
    style.removeProperty("scale");
    style.removeProperty("rotate");
  }
};
var _revertStyle = function _revertStyle2() {
  var props = this.props, target = this.target, style = target.style, cache = target._gsap, i, p;
  for (i = 0; i < props.length; i += 3) {
    if (!props[i + 1]) {
      props[i + 2] ? style[props[i]] = props[i + 2] : style.removeProperty(props[i].substr(0, 2) === "--" ? props[i] : props[i].replace(_capsExp, "-$1").toLowerCase());
    } else if (props[i + 1] === 2) {
      target[props[i]](props[i + 2]);
    } else {
      target[props[i]] = props[i + 2];
    }
  }
  if (this.tfm) {
    for (p in this.tfm) {
      cache[p] = this.tfm[p];
    }
    if (cache.svg) {
      cache.renderTransform();
      target.setAttribute("data-svg-origin", this.svgo || "");
    }
    i = _reverting2();
    if ((!i || !i.isStart) && !style[_transformProp]) {
      _removeIndependentTransforms(style);
      if (cache.zOrigin && style[_transformOriginProp]) {
        style[_transformOriginProp] += " " + cache.zOrigin + "px";
        cache.zOrigin = 0;
        cache.renderTransform();
      }
      cache.uncache = 1;
    }
  }
};
var _getStyleSaver = function _getStyleSaver2(target, properties) {
  var saver = {
    target,
    props: [],
    revert: _revertStyle,
    save: _saveStyle
  };
  target._gsap || gsap.core.getCache(target);
  properties && target.style && target.nodeType && properties.split(",").forEach(function(p) {
    return saver.save(p);
  });
  return saver;
};
var _supports3D;
var _createElement = function _createElement2(type, ns) {
  var e = _doc2.createElementNS ? _doc2.createElementNS((ns || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), type) : _doc2.createElement(type);
  return e && e.style ? e : _doc2.createElement(type);
};
var _getComputedProperty = function _getComputedProperty2(target, property, skipPrefixFallback) {
  var cs = getComputedStyle(target);
  return cs[property] || cs.getPropertyValue(property.replace(_capsExp, "-$1").toLowerCase()) || cs.getPropertyValue(property) || !skipPrefixFallback && _getComputedProperty2(target, _checkPropPrefix(property) || property, 1) || "";
};
var _prefixes = "O,Moz,ms,Ms,Webkit".split(",");
var _checkPropPrefix = function _checkPropPrefix2(property, element, preferPrefix) {
  var e = element || _tempDiv, s = e.style, i = 5;
  if (property in s && !preferPrefix) {
    return property;
  }
  property = property.charAt(0).toUpperCase() + property.substr(1);
  while (i-- && !(_prefixes[i] + property in s)) {
  }
  return i < 0 ? null : (i === 3 ? "ms" : i >= 0 ? _prefixes[i] : "") + property;
};
var _initCore = function _initCore2() {
  if (_windowExists3() && window.document) {
    _win2 = window;
    _doc2 = _win2.document;
    _docElement = _doc2.documentElement;
    _tempDiv = _createElement("div") || {
      style: {}
    };
    _tempDivStyler = _createElement("div");
    _transformProp = _checkPropPrefix(_transformProp);
    _transformOriginProp = _transformProp + "Origin";
    _tempDiv.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0";
    _supports3D = !!_checkPropPrefix("perspective");
    _reverting2 = gsap.core.reverting;
    _pluginInitted = 1;
  }
};
var _getReparentedCloneBBox = function _getReparentedCloneBBox2(target) {
  var owner = target.ownerSVGElement, svg = _createElement("svg", owner && owner.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), clone = target.cloneNode(true), bbox;
  clone.style.display = "block";
  svg.appendChild(clone);
  _docElement.appendChild(svg);
  try {
    bbox = clone.getBBox();
  } catch (e) {
  }
  svg.removeChild(clone);
  _docElement.removeChild(svg);
  return bbox;
};
var _getAttributeFallbacks = function _getAttributeFallbacks2(target, attributesArray) {
  var i = attributesArray.length;
  while (i--) {
    if (target.hasAttribute(attributesArray[i])) {
      return target.getAttribute(attributesArray[i]);
    }
  }
};
var _getBBox = function _getBBox2(target) {
  var bounds, cloned;
  try {
    bounds = target.getBBox();
  } catch (error) {
    bounds = _getReparentedCloneBBox(target);
    cloned = 1;
  }
  bounds && (bounds.width || bounds.height) || cloned || (bounds = _getReparentedCloneBBox(target));
  return bounds && !bounds.width && !bounds.x && !bounds.y ? {
    x: +_getAttributeFallbacks(target, ["x", "cx", "x1"]) || 0,
    y: +_getAttributeFallbacks(target, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : bounds;
};
var _isSVG = function _isSVG2(e) {
  return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && _getBBox(e));
};
var _removeProperty = function _removeProperty2(target, property) {
  if (property) {
    var style = target.style, first2Chars;
    if (property in _transformProps && property !== _transformOriginProp) {
      property = _transformProp;
    }
    if (style.removeProperty) {
      first2Chars = property.substr(0, 2);
      if (first2Chars === "ms" || property.substr(0, 6) === "webkit") {
        property = "-" + property;
      }
      style.removeProperty(first2Chars === "--" ? property : property.replace(_capsExp, "-$1").toLowerCase());
    } else {
      style.removeAttribute(property);
    }
  }
};
var _addNonTweeningPT = function _addNonTweeningPT2(plugin, target, property, beginning, end, onlySetAtEnd) {
  var pt = new PropTween(plugin._pt, target, property, 0, 1, onlySetAtEnd ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue);
  plugin._pt = pt;
  pt.b = beginning;
  pt.e = end;
  plugin._props.push(property);
  return pt;
};
var _nonConvertibleUnits = {
  deg: 1,
  rad: 1,
  turn: 1
};
var _nonStandardLayouts = {
  grid: 1,
  flex: 1
};
var _convertToUnit = function _convertToUnit2(target, property, value, unit) {
  var curValue = parseFloat(value) || 0, curUnit = (value + "").trim().substr((curValue + "").length) || "px", style = _tempDiv.style, horizontal = _horizontalExp.test(property), isRootSVG = target.tagName.toLowerCase() === "svg", measureProperty = (isRootSVG ? "client" : "offset") + (horizontal ? "Width" : "Height"), amount = 100, toPixels = unit === "px", toPercent = unit === "%", px, parent, cache, isSVG;
  if (unit === curUnit || !curValue || _nonConvertibleUnits[unit] || _nonConvertibleUnits[curUnit]) {
    return curValue;
  }
  curUnit !== "px" && !toPixels && (curValue = _convertToUnit2(target, property, value, "px"));
  isSVG = target.getCTM && _isSVG(target);
  if ((toPercent || curUnit === "%") && (_transformProps[property] || ~property.indexOf("adius"))) {
    px = isSVG ? target.getBBox()[horizontal ? "width" : "height"] : target[measureProperty];
    return _round(toPercent ? curValue / px * amount : curValue / 100 * px);
  }
  style[horizontal ? "width" : "height"] = amount + (toPixels ? curUnit : unit);
  parent = unit !== "rem" && ~property.indexOf("adius") || unit === "em" && target.appendChild && !isRootSVG ? target : target.parentNode;
  if (isSVG) {
    parent = (target.ownerSVGElement || {}).parentNode;
  }
  if (!parent || parent === _doc2 || !parent.appendChild) {
    parent = _doc2.body;
  }
  cache = parent._gsap;
  if (cache && toPercent && cache.width && horizontal && cache.time === _ticker.time && !cache.uncache) {
    return _round(curValue / cache.width * amount);
  } else {
    if (toPercent && (property === "height" || property === "width")) {
      var v = target.style[property];
      target.style[property] = amount + unit;
      px = target[measureProperty];
      v ? target.style[property] = v : _removeProperty(target, property);
    } else {
      (toPercent || curUnit === "%") && !_nonStandardLayouts[_getComputedProperty(parent, "display")] && (style.position = _getComputedProperty(target, "position"));
      parent === target && (style.position = "static");
      parent.appendChild(_tempDiv);
      px = _tempDiv[measureProperty];
      parent.removeChild(_tempDiv);
      style.position = "absolute";
    }
    if (horizontal && toPercent) {
      cache = _getCache(parent);
      cache.time = _ticker.time;
      cache.width = parent[measureProperty];
    }
  }
  return _round(toPixels ? px * curValue / amount : px && curValue ? amount / px * curValue : 0);
};
var _get = function _get2(target, property, unit, uncache) {
  var value;
  _pluginInitted || _initCore();
  if (property in _propertyAliases && property !== "transform") {
    property = _propertyAliases[property];
    if (~property.indexOf(",")) {
      property = property.split(",")[0];
    }
  }
  if (_transformProps[property] && property !== "transform") {
    value = _parseTransform(target, uncache);
    value = property !== "transformOrigin" ? value[property] : value.svg ? value.origin : _firstTwoOnly(_getComputedProperty(target, _transformOriginProp)) + " " + value.zOrigin + "px";
  } else {
    value = target.style[property];
    if (!value || value === "auto" || uncache || ~(value + "").indexOf("calc(")) {
      value = _specialProps[property] && _specialProps[property](target, property, unit) || _getComputedProperty(target, property) || _getProperty(target, property) || (property === "opacity" ? 1 : 0);
    }
  }
  return unit && !~(value + "").trim().indexOf(" ") ? _convertToUnit(target, property, value, unit) + unit : value;
};
var _tweenComplexCSSString = function _tweenComplexCSSString2(target, prop, start, end) {
  if (!start || start === "none") {
    var p = _checkPropPrefix(prop, target, 1), s = p && _getComputedProperty(target, p, 1);
    if (s && s !== start) {
      prop = p;
      start = s;
    } else if (prop === "borderColor") {
      start = _getComputedProperty(target, "borderTopColor");
    }
  }
  var pt = new PropTween(this._pt, target.style, prop, 0, 1, _renderComplexString), index = 0, matchIndex = 0, a, result, startValues, startNum, color, startValue, endValue, endNum, chunk, endUnit, startUnit, endValues;
  pt.b = start;
  pt.e = end;
  start += "";
  end += "";
  if (end.substring(0, 6) === "var(--") {
    end = _getComputedProperty(target, end.substring(4, end.indexOf(")")));
  }
  if (end === "auto") {
    startValue = target.style[prop];
    target.style[prop] = end;
    end = _getComputedProperty(target, prop) || end;
    startValue ? target.style[prop] = startValue : _removeProperty(target, prop);
  }
  a = [start, end];
  _colorStringFilter(a);
  start = a[0];
  end = a[1];
  startValues = start.match(_numWithUnitExp) || [];
  endValues = end.match(_numWithUnitExp) || [];
  if (endValues.length) {
    while (result = _numWithUnitExp.exec(end)) {
      endValue = result[0];
      chunk = end.substring(index, result.index);
      if (color) {
        color = (color + 1) % 5;
      } else if (chunk.substr(-5) === "rgba(" || chunk.substr(-5) === "hsla(") {
        color = 1;
      }
      if (endValue !== (startValue = startValues[matchIndex++] || "")) {
        startNum = parseFloat(startValue) || 0;
        startUnit = startValue.substr((startNum + "").length);
        endValue.charAt(1) === "=" && (endValue = _parseRelative(startNum, endValue) + startUnit);
        endNum = parseFloat(endValue);
        endUnit = endValue.substr((endNum + "").length);
        index = _numWithUnitExp.lastIndex - endUnit.length;
        if (!endUnit) {
          endUnit = endUnit || _config.units[prop] || startUnit;
          if (index === end.length) {
            end += endUnit;
            pt.e += endUnit;
          }
        }
        if (startUnit !== endUnit) {
          startNum = _convertToUnit(target, prop, startValue, endUnit) || 0;
        }
        pt._pt = {
          _next: pt._pt,
          p: chunk || matchIndex === 1 ? chunk : ",",
          //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
          s: startNum,
          c: endNum - startNum,
          m: color && color < 4 || prop === "zIndex" ? Math.round : 0
        };
      }
    }
    pt.c = index < end.length ? end.substring(index, end.length) : "";
  } else {
    pt.r = prop === "display" && end === "none" ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue;
  }
  _relExp.test(end) && (pt.e = 0);
  this._pt = pt;
  return pt;
};
var _keywordToPercent = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
};
var _convertKeywordsToPercentages = function _convertKeywordsToPercentages2(value) {
  var split = value.split(" "), x = split[0], y = split[1] || "50%";
  if (x === "top" || x === "bottom" || y === "left" || y === "right") {
    value = x;
    x = y;
    y = value;
  }
  split[0] = _keywordToPercent[x] || x;
  split[1] = _keywordToPercent[y] || y;
  return split.join(" ");
};
var _renderClearProps = function _renderClearProps2(ratio, data) {
  if (data.tween && data.tween._time === data.tween._dur) {
    var target = data.t, style = target.style, props = data.u, cache = target._gsap, prop, clearTransforms, i;
    if (props === "all" || props === true) {
      style.cssText = "";
      clearTransforms = 1;
    } else {
      props = props.split(",");
      i = props.length;
      while (--i > -1) {
        prop = props[i];
        if (_transformProps[prop]) {
          clearTransforms = 1;
          prop = prop === "transformOrigin" ? _transformOriginProp : _transformProp;
        }
        _removeProperty(target, prop);
      }
    }
    if (clearTransforms) {
      _removeProperty(target, _transformProp);
      if (cache) {
        cache.svg && target.removeAttribute("transform");
        style.scale = style.rotate = style.translate = "none";
        _parseTransform(target, 1);
        cache.uncache = 1;
        _removeIndependentTransforms(style);
      }
    }
  }
};
var _specialProps = {
  clearProps: function clearProps(plugin, target, property, endValue, tween) {
    if (tween.data !== "isFromStart") {
      var pt = plugin._pt = new PropTween(plugin._pt, target, property, 0, 0, _renderClearProps);
      pt.u = endValue;
      pt.pr = -10;
      pt.tween = tween;
      plugin._props.push(property);
      return 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
};
var _identity2DMatrix = [1, 0, 0, 1, 0, 0];
var _rotationalProperties = {};
var _isNullTransform = function _isNullTransform2(value) {
  return value === "matrix(1, 0, 0, 1, 0, 0)" || value === "none" || !value;
};
var _getComputedTransformMatrixAsArray = function _getComputedTransformMatrixAsArray2(target) {
  var matrixString = _getComputedProperty(target, _transformProp);
  return _isNullTransform(matrixString) ? _identity2DMatrix : matrixString.substr(7).match(_numExp).map(_round);
};
var _getMatrix = function _getMatrix2(target, force2D) {
  var cache = target._gsap || _getCache(target), style = target.style, matrix = _getComputedTransformMatrixAsArray(target), parent, nextSibling, temp, addedToDOM;
  if (cache.svg && target.getAttribute("transform")) {
    temp = target.transform.baseVal.consolidate().matrix;
    matrix = [temp.a, temp.b, temp.c, temp.d, temp.e, temp.f];
    return matrix.join(",") === "1,0,0,1,0,0" ? _identity2DMatrix : matrix;
  } else if (matrix === _identity2DMatrix && !target.offsetParent && target !== _docElement && !cache.svg) {
    temp = style.display;
    style.display = "block";
    parent = target.parentNode;
    if (!parent || !target.offsetParent && !target.getBoundingClientRect().width) {
      addedToDOM = 1;
      nextSibling = target.nextElementSibling;
      _docElement.appendChild(target);
    }
    matrix = _getComputedTransformMatrixAsArray(target);
    temp ? style.display = temp : _removeProperty(target, "display");
    if (addedToDOM) {
      nextSibling ? parent.insertBefore(target, nextSibling) : parent ? parent.appendChild(target) : _docElement.removeChild(target);
    }
  }
  return force2D && matrix.length > 6 ? [matrix[0], matrix[1], matrix[4], matrix[5], matrix[12], matrix[13]] : matrix;
};
var _applySVGOrigin = function _applySVGOrigin2(target, origin, originIsAbsolute, smooth, matrixArray, pluginToAddPropTweensTo) {
  var cache = target._gsap, matrix = matrixArray || _getMatrix(target, true), xOriginOld = cache.xOrigin || 0, yOriginOld = cache.yOrigin || 0, xOffsetOld = cache.xOffset || 0, yOffsetOld = cache.yOffset || 0, a = matrix[0], b = matrix[1], c = matrix[2], d = matrix[3], tx = matrix[4], ty = matrix[5], originSplit = origin.split(" "), xOrigin = parseFloat(originSplit[0]) || 0, yOrigin = parseFloat(originSplit[1]) || 0, bounds, determinant, x, y;
  if (!originIsAbsolute) {
    bounds = _getBBox(target);
    xOrigin = bounds.x + (~originSplit[0].indexOf("%") ? xOrigin / 100 * bounds.width : xOrigin);
    yOrigin = bounds.y + (~(originSplit[1] || originSplit[0]).indexOf("%") ? yOrigin / 100 * bounds.height : yOrigin);
  } else if (matrix !== _identity2DMatrix && (determinant = a * d - b * c)) {
    x = xOrigin * (d / determinant) + yOrigin * (-c / determinant) + (c * ty - d * tx) / determinant;
    y = xOrigin * (-b / determinant) + yOrigin * (a / determinant) - (a * ty - b * tx) / determinant;
    xOrigin = x;
    yOrigin = y;
  }
  if (smooth || smooth !== false && cache.smooth) {
    tx = xOrigin - xOriginOld;
    ty = yOrigin - yOriginOld;
    cache.xOffset = xOffsetOld + (tx * a + ty * c) - tx;
    cache.yOffset = yOffsetOld + (tx * b + ty * d) - ty;
  } else {
    cache.xOffset = cache.yOffset = 0;
  }
  cache.xOrigin = xOrigin;
  cache.yOrigin = yOrigin;
  cache.smooth = !!smooth;
  cache.origin = origin;
  cache.originIsAbsolute = !!originIsAbsolute;
  target.style[_transformOriginProp] = "0px 0px";
  if (pluginToAddPropTweensTo) {
    _addNonTweeningPT(pluginToAddPropTweensTo, cache, "xOrigin", xOriginOld, xOrigin);
    _addNonTweeningPT(pluginToAddPropTweensTo, cache, "yOrigin", yOriginOld, yOrigin);
    _addNonTweeningPT(pluginToAddPropTweensTo, cache, "xOffset", xOffsetOld, cache.xOffset);
    _addNonTweeningPT(pluginToAddPropTweensTo, cache, "yOffset", yOffsetOld, cache.yOffset);
  }
  target.setAttribute("data-svg-origin", xOrigin + " " + yOrigin);
};
var _parseTransform = function _parseTransform2(target, uncache) {
  var cache = target._gsap || new GSCache(target);
  if ("x" in cache && !uncache && !cache.uncache) {
    return cache;
  }
  var style = target.style, invertedScaleX = cache.scaleX < 0, px = "px", deg = "deg", cs = getComputedStyle(target), origin = _getComputedProperty(target, _transformOriginProp) || "0", x, y, z, scaleX, scaleY, rotation, rotationX, rotationY, skewX, skewY, perspective, xOrigin, yOrigin, matrix, angle, cos, sin, a, b, c, d, a12, a22, t1, t2, t3, a13, a23, a33, a42, a43, a32;
  x = y = z = rotation = rotationX = rotationY = skewX = skewY = perspective = 0;
  scaleX = scaleY = 1;
  cache.svg = !!(target.getCTM && _isSVG(target));
  if (cs.translate) {
    if (cs.translate !== "none" || cs.scale !== "none" || cs.rotate !== "none") {
      style[_transformProp] = (cs.translate !== "none" ? "translate3d(" + (cs.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (cs.rotate !== "none" ? "rotate(" + cs.rotate + ") " : "") + (cs.scale !== "none" ? "scale(" + cs.scale.split(" ").join(",") + ") " : "") + (cs[_transformProp] !== "none" ? cs[_transformProp] : "");
    }
    style.scale = style.rotate = style.translate = "none";
  }
  matrix = _getMatrix(target, cache.svg);
  if (cache.svg) {
    if (cache.uncache) {
      t2 = target.getBBox();
      origin = cache.xOrigin - t2.x + "px " + (cache.yOrigin - t2.y) + "px";
      t1 = "";
    } else {
      t1 = !uncache && target.getAttribute("data-svg-origin");
    }
    _applySVGOrigin(target, t1 || origin, !!t1 || cache.originIsAbsolute, cache.smooth !== false, matrix);
  }
  xOrigin = cache.xOrigin || 0;
  yOrigin = cache.yOrigin || 0;
  if (matrix !== _identity2DMatrix) {
    a = matrix[0];
    b = matrix[1];
    c = matrix[2];
    d = matrix[3];
    x = a12 = matrix[4];
    y = a22 = matrix[5];
    if (matrix.length === 6) {
      scaleX = Math.sqrt(a * a + b * b);
      scaleY = Math.sqrt(d * d + c * c);
      rotation = a || b ? _atan2(b, a) * _RAD2DEG : 0;
      skewX = c || d ? _atan2(c, d) * _RAD2DEG + rotation : 0;
      skewX && (scaleY *= Math.abs(Math.cos(skewX * _DEG2RAD)));
      if (cache.svg) {
        x -= xOrigin - (xOrigin * a + yOrigin * c);
        y -= yOrigin - (xOrigin * b + yOrigin * d);
      }
    } else {
      a32 = matrix[6];
      a42 = matrix[7];
      a13 = matrix[8];
      a23 = matrix[9];
      a33 = matrix[10];
      a43 = matrix[11];
      x = matrix[12];
      y = matrix[13];
      z = matrix[14];
      angle = _atan2(a32, a33);
      rotationX = angle * _RAD2DEG;
      if (angle) {
        cos = Math.cos(-angle);
        sin = Math.sin(-angle);
        t1 = a12 * cos + a13 * sin;
        t2 = a22 * cos + a23 * sin;
        t3 = a32 * cos + a33 * sin;
        a13 = a12 * -sin + a13 * cos;
        a23 = a22 * -sin + a23 * cos;
        a33 = a32 * -sin + a33 * cos;
        a43 = a42 * -sin + a43 * cos;
        a12 = t1;
        a22 = t2;
        a32 = t3;
      }
      angle = _atan2(-c, a33);
      rotationY = angle * _RAD2DEG;
      if (angle) {
        cos = Math.cos(-angle);
        sin = Math.sin(-angle);
        t1 = a * cos - a13 * sin;
        t2 = b * cos - a23 * sin;
        t3 = c * cos - a33 * sin;
        a43 = d * sin + a43 * cos;
        a = t1;
        b = t2;
        c = t3;
      }
      angle = _atan2(b, a);
      rotation = angle * _RAD2DEG;
      if (angle) {
        cos = Math.cos(angle);
        sin = Math.sin(angle);
        t1 = a * cos + b * sin;
        t2 = a12 * cos + a22 * sin;
        b = b * cos - a * sin;
        a22 = a22 * cos - a12 * sin;
        a = t1;
        a12 = t2;
      }
      if (rotationX && Math.abs(rotationX) + Math.abs(rotation) > 359.9) {
        rotationX = rotation = 0;
        rotationY = 180 - rotationY;
      }
      scaleX = _round(Math.sqrt(a * a + b * b + c * c));
      scaleY = _round(Math.sqrt(a22 * a22 + a32 * a32));
      angle = _atan2(a12, a22);
      skewX = Math.abs(angle) > 2e-4 ? angle * _RAD2DEG : 0;
      perspective = a43 ? 1 / (a43 < 0 ? -a43 : a43) : 0;
    }
    if (cache.svg) {
      t1 = target.getAttribute("transform");
      cache.forceCSS = target.setAttribute("transform", "") || !_isNullTransform(_getComputedProperty(target, _transformProp));
      t1 && target.setAttribute("transform", t1);
    }
  }
  if (Math.abs(skewX) > 90 && Math.abs(skewX) < 270) {
    if (invertedScaleX) {
      scaleX *= -1;
      skewX += rotation <= 0 ? 180 : -180;
      rotation += rotation <= 0 ? 180 : -180;
    } else {
      scaleY *= -1;
      skewX += skewX <= 0 ? 180 : -180;
    }
  }
  uncache = uncache || cache.uncache;
  cache.x = x - ((cache.xPercent = x && (!uncache && cache.xPercent || (Math.round(target.offsetWidth / 2) === Math.round(-x) ? -50 : 0))) ? target.offsetWidth * cache.xPercent / 100 : 0) + px;
  cache.y = y - ((cache.yPercent = y && (!uncache && cache.yPercent || (Math.round(target.offsetHeight / 2) === Math.round(-y) ? -50 : 0))) ? target.offsetHeight * cache.yPercent / 100 : 0) + px;
  cache.z = z + px;
  cache.scaleX = _round(scaleX);
  cache.scaleY = _round(scaleY);
  cache.rotation = _round(rotation) + deg;
  cache.rotationX = _round(rotationX) + deg;
  cache.rotationY = _round(rotationY) + deg;
  cache.skewX = skewX + deg;
  cache.skewY = skewY + deg;
  cache.transformPerspective = perspective + px;
  if (cache.zOrigin = parseFloat(origin.split(" ")[2]) || !uncache && cache.zOrigin || 0) {
    style[_transformOriginProp] = _firstTwoOnly(origin);
  }
  cache.xOffset = cache.yOffset = 0;
  cache.force3D = _config.force3D;
  cache.renderTransform = cache.svg ? _renderSVGTransforms : _supports3D ? _renderCSSTransforms : _renderNon3DTransforms;
  cache.uncache = 0;
  return cache;
};
var _firstTwoOnly = function _firstTwoOnly2(value) {
  return (value = value.split(" "))[0] + " " + value[1];
};
var _addPxTranslate = function _addPxTranslate2(target, start, value) {
  var unit = getUnit(start);
  return _round(parseFloat(start) + parseFloat(_convertToUnit(target, "x", value + "px", unit))) + unit;
};
var _renderNon3DTransforms = function _renderNon3DTransforms2(ratio, cache) {
  cache.z = "0px";
  cache.rotationY = cache.rotationX = "0deg";
  cache.force3D = 0;
  _renderCSSTransforms(ratio, cache);
};
var _zeroDeg = "0deg";
var _zeroPx = "0px";
var _endParenthesis = ") ";
var _renderCSSTransforms = function _renderCSSTransforms2(ratio, cache) {
  var _ref = cache || this, xPercent = _ref.xPercent, yPercent = _ref.yPercent, x = _ref.x, y = _ref.y, z = _ref.z, rotation = _ref.rotation, rotationY = _ref.rotationY, rotationX = _ref.rotationX, skewX = _ref.skewX, skewY = _ref.skewY, scaleX = _ref.scaleX, scaleY = _ref.scaleY, transformPerspective = _ref.transformPerspective, force3D = _ref.force3D, target = _ref.target, zOrigin = _ref.zOrigin, transforms = "", use3D = force3D === "auto" && ratio && ratio !== 1 || force3D === true;
  if (zOrigin && (rotationX !== _zeroDeg || rotationY !== _zeroDeg)) {
    var angle = parseFloat(rotationY) * _DEG2RAD, a13 = Math.sin(angle), a33 = Math.cos(angle), cos;
    angle = parseFloat(rotationX) * _DEG2RAD;
    cos = Math.cos(angle);
    x = _addPxTranslate(target, x, a13 * cos * -zOrigin);
    y = _addPxTranslate(target, y, -Math.sin(angle) * -zOrigin);
    z = _addPxTranslate(target, z, a33 * cos * -zOrigin + zOrigin);
  }
  if (transformPerspective !== _zeroPx) {
    transforms += "perspective(" + transformPerspective + _endParenthesis;
  }
  if (xPercent || yPercent) {
    transforms += "translate(" + xPercent + "%, " + yPercent + "%) ";
  }
  if (use3D || x !== _zeroPx || y !== _zeroPx || z !== _zeroPx) {
    transforms += z !== _zeroPx || use3D ? "translate3d(" + x + ", " + y + ", " + z + ") " : "translate(" + x + ", " + y + _endParenthesis;
  }
  if (rotation !== _zeroDeg) {
    transforms += "rotate(" + rotation + _endParenthesis;
  }
  if (rotationY !== _zeroDeg) {
    transforms += "rotateY(" + rotationY + _endParenthesis;
  }
  if (rotationX !== _zeroDeg) {
    transforms += "rotateX(" + rotationX + _endParenthesis;
  }
  if (skewX !== _zeroDeg || skewY !== _zeroDeg) {
    transforms += "skew(" + skewX + ", " + skewY + _endParenthesis;
  }
  if (scaleX !== 1 || scaleY !== 1) {
    transforms += "scale(" + scaleX + ", " + scaleY + _endParenthesis;
  }
  target.style[_transformProp] = transforms || "translate(0, 0)";
};
var _renderSVGTransforms = function _renderSVGTransforms2(ratio, cache) {
  var _ref2 = cache || this, xPercent = _ref2.xPercent, yPercent = _ref2.yPercent, x = _ref2.x, y = _ref2.y, rotation = _ref2.rotation, skewX = _ref2.skewX, skewY = _ref2.skewY, scaleX = _ref2.scaleX, scaleY = _ref2.scaleY, target = _ref2.target, xOrigin = _ref2.xOrigin, yOrigin = _ref2.yOrigin, xOffset = _ref2.xOffset, yOffset = _ref2.yOffset, forceCSS = _ref2.forceCSS, tx = parseFloat(x), ty = parseFloat(y), a11, a21, a12, a22, temp;
  rotation = parseFloat(rotation);
  skewX = parseFloat(skewX);
  skewY = parseFloat(skewY);
  if (skewY) {
    skewY = parseFloat(skewY);
    skewX += skewY;
    rotation += skewY;
  }
  if (rotation || skewX) {
    rotation *= _DEG2RAD;
    skewX *= _DEG2RAD;
    a11 = Math.cos(rotation) * scaleX;
    a21 = Math.sin(rotation) * scaleX;
    a12 = Math.sin(rotation - skewX) * -scaleY;
    a22 = Math.cos(rotation - skewX) * scaleY;
    if (skewX) {
      skewY *= _DEG2RAD;
      temp = Math.tan(skewX - skewY);
      temp = Math.sqrt(1 + temp * temp);
      a12 *= temp;
      a22 *= temp;
      if (skewY) {
        temp = Math.tan(skewY);
        temp = Math.sqrt(1 + temp * temp);
        a11 *= temp;
        a21 *= temp;
      }
    }
    a11 = _round(a11);
    a21 = _round(a21);
    a12 = _round(a12);
    a22 = _round(a22);
  } else {
    a11 = scaleX;
    a22 = scaleY;
    a21 = a12 = 0;
  }
  if (tx && !~(x + "").indexOf("px") || ty && !~(y + "").indexOf("px")) {
    tx = _convertToUnit(target, "x", x, "px");
    ty = _convertToUnit(target, "y", y, "px");
  }
  if (xOrigin || yOrigin || xOffset || yOffset) {
    tx = _round(tx + xOrigin - (xOrigin * a11 + yOrigin * a12) + xOffset);
    ty = _round(ty + yOrigin - (xOrigin * a21 + yOrigin * a22) + yOffset);
  }
  if (xPercent || yPercent) {
    temp = target.getBBox();
    tx = _round(tx + xPercent / 100 * temp.width);
    ty = _round(ty + yPercent / 100 * temp.height);
  }
  temp = "matrix(" + a11 + "," + a21 + "," + a12 + "," + a22 + "," + tx + "," + ty + ")";
  target.setAttribute("transform", temp);
  forceCSS && (target.style[_transformProp] = temp);
};
var _addRotationalPropTween = function _addRotationalPropTween2(plugin, target, property, startNum, endValue) {
  var cap = 360, isString = _isString(endValue), endNum = parseFloat(endValue) * (isString && ~endValue.indexOf("rad") ? _RAD2DEG : 1), change = endNum - startNum, finalValue = startNum + change + "deg", direction, pt;
  if (isString) {
    direction = endValue.split("_")[1];
    if (direction === "short") {
      change %= cap;
      if (change !== change % (cap / 2)) {
        change += change < 0 ? cap : -cap;
      }
    }
    if (direction === "cw" && change < 0) {
      change = (change + cap * _bigNum2) % cap - ~~(change / cap) * cap;
    } else if (direction === "ccw" && change > 0) {
      change = (change - cap * _bigNum2) % cap - ~~(change / cap) * cap;
    }
  }
  plugin._pt = pt = new PropTween(plugin._pt, target, property, startNum, change, _renderPropWithEnd);
  pt.e = finalValue;
  pt.u = "deg";
  plugin._props.push(property);
  return pt;
};
var _assign = function _assign2(target, source) {
  for (var p in source) {
    target[p] = source[p];
  }
  return target;
};
var _addRawTransformPTs = function _addRawTransformPTs2(plugin, transforms, target) {
  var startCache = _assign({}, target._gsap), exclude = "perspective,force3D,transformOrigin,svgOrigin", style = target.style, endCache, p, startValue, endValue, startNum, endNum, startUnit, endUnit;
  if (startCache.svg) {
    startValue = target.getAttribute("transform");
    target.setAttribute("transform", "");
    style[_transformProp] = transforms;
    endCache = _parseTransform(target, 1);
    _removeProperty(target, _transformProp);
    target.setAttribute("transform", startValue);
  } else {
    startValue = getComputedStyle(target)[_transformProp];
    style[_transformProp] = transforms;
    endCache = _parseTransform(target, 1);
    style[_transformProp] = startValue;
  }
  for (p in _transformProps) {
    startValue = startCache[p];
    endValue = endCache[p];
    if (startValue !== endValue && exclude.indexOf(p) < 0) {
      startUnit = getUnit(startValue);
      endUnit = getUnit(endValue);
      startNum = startUnit !== endUnit ? _convertToUnit(target, p, startValue, endUnit) : parseFloat(startValue);
      endNum = parseFloat(endValue);
      plugin._pt = new PropTween(plugin._pt, endCache, p, startNum, endNum - startNum, _renderCSSProp);
      plugin._pt.u = endUnit || 0;
      plugin._props.push(p);
    }
  }
  _assign(endCache, startCache);
};
_forEachName("padding,margin,Width,Radius", function(name, index) {
  var t = "Top", r = "Right", b = "Bottom", l = "Left", props = (index < 3 ? [t, r, b, l] : [t + l, t + r, b + r, b + l]).map(function(side) {
    return index < 2 ? name + side : "border" + side + name;
  });
  _specialProps[index > 1 ? "border" + name : name] = function(plugin, target, property, endValue, tween) {
    var a, vars;
    if (arguments.length < 4) {
      a = props.map(function(prop) {
        return _get(plugin, prop, property);
      });
      vars = a.join(" ");
      return vars.split(a[0]).length === 5 ? a[0] : vars;
    }
    a = (endValue + "").split(" ");
    vars = {};
    props.forEach(function(prop, i) {
      return vars[prop] = a[i] = a[i] || a[(i - 1) / 2 | 0];
    });
    plugin.init(target, vars, tween);
  };
});
var CSSPlugin = {
  name: "css",
  register: _initCore,
  targetTest: function targetTest(target) {
    return target.style && target.nodeType;
  },
  init: function init3(target, vars, tween, index, targets) {
    var props = this._props, style = target.style, startAt = tween.vars.startAt, startValue, endValue, endNum, startNum, type, specialProp, p, startUnit, endUnit, relative, isTransformRelated, transformPropTween, cache, smooth, hasPriority, inlineProps;
    _pluginInitted || _initCore();
    this.styles = this.styles || _getStyleSaver(target);
    inlineProps = this.styles.props;
    this.tween = tween;
    for (p in vars) {
      if (p === "autoRound") {
        continue;
      }
      endValue = vars[p];
      if (_plugins[p] && _checkPlugin(p, vars, tween, index, target, targets)) {
        continue;
      }
      type = typeof endValue;
      specialProp = _specialProps[p];
      if (type === "function") {
        endValue = endValue.call(tween, index, target, targets);
        type = typeof endValue;
      }
      if (type === "string" && ~endValue.indexOf("random(")) {
        endValue = _replaceRandom(endValue);
      }
      if (specialProp) {
        specialProp(this, target, p, endValue, tween) && (hasPriority = 1);
      } else if (p.substr(0, 2) === "--") {
        startValue = (getComputedStyle(target).getPropertyValue(p) + "").trim();
        endValue += "";
        _colorExp.lastIndex = 0;
        if (!_colorExp.test(startValue)) {
          startUnit = getUnit(startValue);
          endUnit = getUnit(endValue);
        }
        endUnit ? startUnit !== endUnit && (startValue = _convertToUnit(target, p, startValue, endUnit) + endUnit) : startUnit && (endValue += startUnit);
        this.add(style, "setProperty", startValue, endValue, index, targets, 0, 0, p);
        props.push(p);
        inlineProps.push(p, 0, style[p]);
      } else if (type !== "undefined") {
        if (startAt && p in startAt) {
          startValue = typeof startAt[p] === "function" ? startAt[p].call(tween, index, target, targets) : startAt[p];
          _isString(startValue) && ~startValue.indexOf("random(") && (startValue = _replaceRandom(startValue));
          getUnit(startValue + "") || startValue === "auto" || (startValue += _config.units[p] || getUnit(_get(target, p)) || "");
          (startValue + "").charAt(1) === "=" && (startValue = _get(target, p));
        } else {
          startValue = _get(target, p);
        }
        startNum = parseFloat(startValue);
        relative = type === "string" && endValue.charAt(1) === "=" && endValue.substr(0, 2);
        relative && (endValue = endValue.substr(2));
        endNum = parseFloat(endValue);
        if (p in _propertyAliases) {
          if (p === "autoAlpha") {
            if (startNum === 1 && _get(target, "visibility") === "hidden" && endNum) {
              startNum = 0;
            }
            inlineProps.push("visibility", 0, style.visibility);
            _addNonTweeningPT(this, style, "visibility", startNum ? "inherit" : "hidden", endNum ? "inherit" : "hidden", !endNum);
          }
          if (p !== "scale" && p !== "transform") {
            p = _propertyAliases[p];
            ~p.indexOf(",") && (p = p.split(",")[0]);
          }
        }
        isTransformRelated = p in _transformProps;
        if (isTransformRelated) {
          this.styles.save(p);
          if (type === "string" && endValue.substring(0, 6) === "var(--") {
            endValue = _getComputedProperty(target, endValue.substring(4, endValue.indexOf(")")));
            endNum = parseFloat(endValue);
          }
          if (!transformPropTween) {
            cache = target._gsap;
            cache.renderTransform && !vars.parseTransform || _parseTransform(target, vars.parseTransform);
            smooth = vars.smoothOrigin !== false && cache.smooth;
            transformPropTween = this._pt = new PropTween(this._pt, style, _transformProp, 0, 1, cache.renderTransform, cache, 0, -1);
            transformPropTween.dep = 1;
          }
          if (p === "scale") {
            this._pt = new PropTween(this._pt, cache, "scaleY", cache.scaleY, (relative ? _parseRelative(cache.scaleY, relative + endNum) : endNum) - cache.scaleY || 0, _renderCSSProp);
            this._pt.u = 0;
            props.push("scaleY", p);
            p += "X";
          } else if (p === "transformOrigin") {
            inlineProps.push(_transformOriginProp, 0, style[_transformOriginProp]);
            endValue = _convertKeywordsToPercentages(endValue);
            if (cache.svg) {
              _applySVGOrigin(target, endValue, 0, smooth, 0, this);
            } else {
              endUnit = parseFloat(endValue.split(" ")[2]) || 0;
              endUnit !== cache.zOrigin && _addNonTweeningPT(this, cache, "zOrigin", cache.zOrigin, endUnit);
              _addNonTweeningPT(this, style, p, _firstTwoOnly(startValue), _firstTwoOnly(endValue));
            }
            continue;
          } else if (p === "svgOrigin") {
            _applySVGOrigin(target, endValue, 1, smooth, 0, this);
            continue;
          } else if (p in _rotationalProperties) {
            _addRotationalPropTween(this, cache, p, startNum, relative ? _parseRelative(startNum, relative + endValue) : endValue);
            continue;
          } else if (p === "smoothOrigin") {
            _addNonTweeningPT(this, cache, "smooth", cache.smooth, endValue);
            continue;
          } else if (p === "force3D") {
            cache[p] = endValue;
            continue;
          } else if (p === "transform") {
            _addRawTransformPTs(this, endValue, target);
            continue;
          }
        } else if (!(p in style)) {
          p = _checkPropPrefix(p) || p;
        }
        if (isTransformRelated || (endNum || endNum === 0) && (startNum || startNum === 0) && !_complexExp.test(endValue) && p in style) {
          startUnit = (startValue + "").substr((startNum + "").length);
          endNum || (endNum = 0);
          endUnit = getUnit(endValue) || (p in _config.units ? _config.units[p] : startUnit);
          startUnit !== endUnit && (startNum = _convertToUnit(target, p, startValue, endUnit));
          this._pt = new PropTween(this._pt, isTransformRelated ? cache : style, p, startNum, (relative ? _parseRelative(startNum, relative + endNum) : endNum) - startNum, !isTransformRelated && (endUnit === "px" || p === "zIndex") && vars.autoRound !== false ? _renderRoundedCSSProp : _renderCSSProp);
          this._pt.u = endUnit || 0;
          if (startUnit !== endUnit && endUnit !== "%") {
            this._pt.b = startValue;
            this._pt.r = _renderCSSPropWithBeginning;
          }
        } else if (!(p in style)) {
          if (p in target) {
            this.add(target, p, startValue || target[p], relative ? relative + endValue : endValue, index, targets);
          } else if (p !== "parseTransform") {
            _missingPlugin(p, endValue);
            continue;
          }
        } else {
          _tweenComplexCSSString.call(this, target, p, startValue, relative ? relative + endValue : endValue);
        }
        isTransformRelated || (p in style ? inlineProps.push(p, 0, style[p]) : typeof target[p] === "function" ? inlineProps.push(p, 2, target[p]()) : inlineProps.push(p, 1, startValue || target[p]));
        props.push(p);
      }
    }
    hasPriority && _sortPropTweensByPriority(this);
  },
  render: function render2(ratio, data) {
    if (data.tween._time || !_reverting2()) {
      var pt = data._pt;
      while (pt) {
        pt.r(ratio, pt.d);
        pt = pt._next;
      }
    } else {
      data.styles.revert();
    }
  },
  get: _get,
  aliases: _propertyAliases,
  getSetter: function getSetter(target, property, plugin) {
    var p = _propertyAliases[property];
    p && p.indexOf(",") < 0 && (property = p);
    return property in _transformProps && property !== _transformOriginProp && (target._gsap.x || _get(target, "x")) ? plugin && _recentSetterPlugin === plugin ? property === "scale" ? _setterScale : _setterTransform : (_recentSetterPlugin = plugin || {}) && (property === "scale" ? _setterScaleWithRender : _setterTransformWithRender) : target.style && !_isUndefined(target.style[property]) ? _setterCSSStyle : ~property.indexOf("-") ? _setterCSSProp : _getSetter(target, property);
  },
  core: {
    _removeProperty,
    _getMatrix
  }
};
gsap.utils.checkPrefix = _checkPropPrefix;
gsap.core.getStyleSaver = _getStyleSaver;
(function(positionAndScale, rotation, others, aliases) {
  var all = _forEachName(positionAndScale + "," + rotation + "," + others, function(name) {
    _transformProps[name] = 1;
  });
  _forEachName(rotation, function(name) {
    _config.units[name] = "deg";
    _rotationalProperties[name] = 1;
  });
  _propertyAliases[all[13]] = positionAndScale + "," + rotation;
  _forEachName(aliases, function(name) {
    var split = name.split(":");
    _propertyAliases[split[1]] = all[split[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
_forEachName("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(name) {
  _config.units[name] = "px";
});
gsap.registerPlugin(CSSPlugin);

// animation-library/node_modules/gsap/index.js
var gsapWithCSS = gsap.registerPlugin(CSSPlugin) || gsap;
var TweenMaxWithCSS = gsapWithCSS.core.Tween;

// <stdin>
window.__atlasGSAP = gsapWithCSS;
/*! For license information please see /p/jagadeeswar-reddy-kannam-main/_build/component-input.js.LEGAL.txt */
//# sourceMappingURL=/p/jagadeeswar-reddy-kannam-main/_build/component-input.js.map
