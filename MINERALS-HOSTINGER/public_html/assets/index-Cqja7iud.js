// \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts).catch(() => {});
	}
})();
// node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, assign = Object.assign, emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	}, hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var thenable = (0, payload._result)();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
// node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
// node_modules/scheduler/cjs/scheduler.production.js
/**
* @license React
* scheduler.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_scheduler_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	function push(heap, node) {
		var index = heap.length;
		heap.push(node);
		a: for (; 0 < index;) {
			var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
			if (0 < compare(parent, node)) heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
			else break a;
		}
	}
	function peek(heap) {
		return 0 === heap.length ? null : heap[0];
	}
	function pop(heap) {
		if (0 === heap.length) return null;
		var first = heap[0], last = heap.pop();
		if (last !== first) {
			heap[0] = last;
			a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength;) {
				var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
				if (0 > compare(left, last)) rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
				else if (rightIndex < length && 0 > compare(right, last)) heap[index] = right, heap[rightIndex] = last, index = rightIndex;
				else break a;
			}
		}
		return first;
	}
	function compare(a, b) {
		var diff = a.sortIndex - b.sortIndex;
		return 0 !== diff ? diff : a.id - b.id;
	}
	exports.unstable_now = void 0;
	if ("object" === typeof performance && "function" === typeof performance.now) {
		var localPerformance = performance;
		exports.unstable_now = function() {
			return localPerformance.now();
		};
	} else {
		var localDate = Date, initialTime = localDate.now();
		exports.unstable_now = function() {
			return localDate.now() - initialTime;
		};
	}
	var taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = !1, isHostCallbackScheduled = !1, isHostTimeoutScheduled = !1, needsPaint = !1, localSetTimeout = "function" === typeof setTimeout ? setTimeout : null, localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null, localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null;
	function advanceTimers(currentTime) {
		for (var timer = peek(timerQueue); null !== timer;) {
			if (null === timer.callback) pop(timerQueue);
			else if (timer.startTime <= currentTime) pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
			else break;
			timer = peek(timerQueue);
		}
	}
	function handleTimeout(currentTime) {
		isHostTimeoutScheduled = !1;
		advanceTimers(currentTime);
		if (!isHostCallbackScheduled) if (null !== peek(taskQueue)) isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
		else {
			var firstTimer = peek(timerQueue);
			null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
		}
	}
	var isMessageLoopRunning = !1, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
	function shouldYieldToHost() {
		return needsPaint ? !0 : exports.unstable_now() - startTime < frameInterval ? !1 : !0;
	}
	function performWorkUntilDeadline() {
		needsPaint = !1;
		if (isMessageLoopRunning) {
			var currentTime = exports.unstable_now();
			startTime = currentTime;
			var hasMoreWork = !0;
			try {
				a: {
					isHostCallbackScheduled = !1;
					isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
					isPerformingWork = !0;
					var previousPriorityLevel = currentPriorityLevel;
					try {
						b: {
							advanceTimers(currentTime);
							for (currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost());) {
								var callback = currentTask.callback;
								if ("function" === typeof callback) {
									currentTask.callback = null;
									currentPriorityLevel = currentTask.priorityLevel;
									var continuationCallback = callback(currentTask.expirationTime <= currentTime);
									currentTime = exports.unstable_now();
									if ("function" === typeof continuationCallback) {
										currentTask.callback = continuationCallback;
										advanceTimers(currentTime);
										hasMoreWork = !0;
										break b;
									}
									currentTask === peek(taskQueue) && pop(taskQueue);
									advanceTimers(currentTime);
								} else pop(taskQueue);
								currentTask = peek(taskQueue);
							}
							if (null !== currentTask) hasMoreWork = !0;
							else {
								var firstTimer = peek(timerQueue);
								null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
								hasMoreWork = !1;
							}
						}
						break a;
					} finally {
						currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1;
					}
					hasMoreWork = void 0;
				}
			} finally {
				hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
			}
		}
	}
	var schedulePerformWorkUntilDeadline;
	if ("function" === typeof localSetImmediate) schedulePerformWorkUntilDeadline = function() {
		localSetImmediate(performWorkUntilDeadline);
	};
	else if ("undefined" !== typeof MessageChannel) {
		var channel = new MessageChannel(), port = channel.port2;
		channel.port1.onmessage = performWorkUntilDeadline;
		schedulePerformWorkUntilDeadline = function() {
			port.postMessage(null);
		};
	} else schedulePerformWorkUntilDeadline = function() {
		localSetTimeout(performWorkUntilDeadline, 0);
	};
	function requestHostTimeout(callback, ms) {
		taskTimeoutID = localSetTimeout(function() {
			callback(exports.unstable_now());
		}, ms);
	}
	exports.unstable_IdlePriority = 5;
	exports.unstable_ImmediatePriority = 1;
	exports.unstable_LowPriority = 4;
	exports.unstable_NormalPriority = 3;
	exports.unstable_Profiling = null;
	exports.unstable_UserBlockingPriority = 2;
	exports.unstable_cancelCallback = function(task) {
		task.callback = null;
	};
	exports.unstable_forceFrameRate = function(fps) {
		0 > fps || 125 < fps ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
	};
	exports.unstable_getCurrentPriorityLevel = function() {
		return currentPriorityLevel;
	};
	exports.unstable_next = function(eventHandler) {
		switch (currentPriorityLevel) {
			case 1:
			case 2:
			case 3:
				var priorityLevel = 3;
				break;
			default: priorityLevel = currentPriorityLevel;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_requestPaint = function() {
		needsPaint = !0;
	};
	exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
		switch (priorityLevel) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: priorityLevel = 3;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
		var currentTime = exports.unstable_now();
		"object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
		switch (priorityLevel) {
			case 1:
				var timeout = -1;
				break;
			case 2:
				timeout = 250;
				break;
			case 5:
				timeout = 0x3fffffff;
				break;
			case 4:
				timeout = 1e4;
				break;
			default: timeout = 5e3;
		}
		timeout = options + timeout;
		priorityLevel = {
			id: taskIdCounter++,
			callback,
			priorityLevel,
			startTime: options,
			expirationTime: timeout,
			sortIndex: -1
		};
		options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline())));
		return priorityLevel;
	};
	exports.unstable_shouldYield = shouldYieldToHost;
	exports.unstable_wrapCallback = function(callback) {
		var parentPriorityLevel = currentPriorityLevel;
		return function() {
			var previousPriorityLevel = currentPriorityLevel;
			currentPriorityLevel = parentPriorityLevel;
			try {
				return callback.apply(this, arguments);
			} finally {
				currentPriorityLevel = previousPriorityLevel;
			}
		};
	};
}));
// node_modules/scheduler/index.js
var require_scheduler = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_scheduler_production();
}));
// node_modules/react-dom/cjs/react-dom.production.js
/**
* @license React
* react-dom.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function noop() {}
	var Internals = {
		d: {
			f: noop,
			r: function() {
				throw Error(formatProdErrorMessage(522));
			},
			D: noop,
			C: noop,
			L: noop,
			m: noop,
			X: noop,
			S: noop,
			M: noop
		},
		p: 0,
		findDOMNode: null
	}, REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable"), REACT_OPTIMISTIC_KEY = Symbol.for("react.optimistic_key");
	function createPortal$1(children, containerInfo, implementation) {
		var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
		return {
			$$typeof: REACT_PORTAL_TYPE,
			key: null == key ? null : key === REACT_OPTIMISTIC_KEY ? REACT_OPTIMISTIC_KEY : "" + key,
			children,
			containerInfo,
			implementation
		};
	}
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function getCrossOriginStringAs(as, input) {
		if ("font" === as) return "";
		if ("string" === typeof input) return "use-credentials" === input ? input : "";
	}
	exports.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
	exports.browser = function(reason) {
		return {
			$$typeof: REACT_RECOVERABLE_TYPE,
			_reason: reason
		};
	};
	exports.createPortal = function(children, container) {
		var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
		if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType) throw Error(formatProdErrorMessage(299));
		return createPortal$1(children, container, null, key);
	};
	exports.flushSync = function(fn) {
		var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
		try {
			if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
		} finally {
			ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
		}
	};
	exports.preconnect = function(href, options) {
		"string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
	};
	exports.prefetchDNS = function(href) {
		"string" === typeof href && Internals.d.D(href);
	};
	exports.preinit = function(href, options) {
		if ("string" === typeof href && options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
			"style" === as ? Internals.d.S(href, "string" === typeof options.precedence ? options.precedence : void 0, {
				crossOrigin,
				integrity,
				fetchPriority
			}) : "script" === as && Internals.d.X(href, {
				crossOrigin,
				integrity,
				fetchPriority,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0
			});
		}
	};
	exports.preinitModule = function(href, options) {
		if ("string" === typeof href) if ("object" === typeof options && null !== options) {
			if (null == options.as || "script" === options.as) {
				var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
				Internals.d.M(href, {
					crossOrigin,
					integrity: "string" === typeof options.integrity ? options.integrity : void 0,
					nonce: "string" === typeof options.nonce ? options.nonce : void 0,
					fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
				});
			}
		} else options ?? Internals.d.M(href);
	};
	exports.preload = function(href, options) {
		if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
			Internals.d.L(href, as, {
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				type: "string" === typeof options.type ? options.type : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
				referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
				imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
				imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
				media: "string" === typeof options.media ? options.media : void 0
			});
		}
	};
	exports.preloadModule = function(href, options) {
		if ("string" === typeof href) if (options) {
			var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
			Internals.d.m(href, {
				as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
			});
		} else Internals.d.m(href);
	};
	exports.requestFormReset = function(form) {
		Internals.d.r(form);
	};
	exports.unstable_batchedUpdates = function(fn, a) {
		return fn(a);
	};
	exports.useFormState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useFormState(action, initialState, permalink);
	};
	exports.useFormStatus = function() {
		return ReactSharedInternals.H.useHostTransitionStatus();
	};
	exports.version = "19.3.1";
}));
// node_modules/react-dom/index.js
var require_react_dom = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_production();
}));
// node_modules/react-dom/cjs/react-dom-client.production.js
/**
* @license React
* react-dom-client.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_client_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Scheduler = require_scheduler(), React = require_react(), ReactDOM = require_react_dom();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function isValidContainer(node) {
		return !(!node || 1 !== node.nodeType && 9 !== node.nodeType && 11 !== node.nodeType);
	}
	function getNearestMountedFiber(fiber) {
		for (var node = fiber, nextNode = node; nextNode && !nextNode.alternate;) node = nextNode, 0 !== (node.flags & 4098) && (fiber = node.return), nextNode = node.return;
		for (; node.return;) node = node.return;
		return 3 === node.tag ? fiber : null;
	}
	function getSuspenseInstanceFromFiber(fiber) {
		if (13 === fiber.tag) {
			var suspenseState = fiber.memoizedState;
			null === suspenseState && (fiber = fiber.alternate, null !== fiber && (suspenseState = fiber.memoizedState));
			if (null !== suspenseState) return suspenseState.dehydrated;
		}
		return null;
	}
	function getActivityInstanceFromFiber(fiber) {
		if (31 === fiber.tag) {
			var activityState = fiber.memoizedState;
			null === activityState && (fiber = fiber.alternate, null !== fiber && (activityState = fiber.memoizedState));
			if (null !== activityState) return activityState.dehydrated;
		}
		return null;
	}
	function assertIsMounted(fiber) {
		if (getNearestMountedFiber(fiber) !== fiber) throw Error(formatProdErrorMessage(188));
	}
	function findCurrentFiberUsingSlowPath(fiber) {
		var alternate = fiber.alternate;
		if (!alternate) {
			alternate = getNearestMountedFiber(fiber);
			if (null === alternate) throw Error(formatProdErrorMessage(188));
			return alternate !== fiber ? null : fiber;
		}
		for (var a = fiber, b = alternate;;) {
			var parentA = a.return;
			if (null === parentA) break;
			var parentB = parentA.alternate;
			if (null === parentB) {
				b = parentA.return;
				if (null !== b) {
					a = b;
					continue;
				}
				break;
			}
			if (parentA.child === parentB.child) {
				for (parentB = parentA.child; parentB;) {
					if (parentB === a) return assertIsMounted(parentA), fiber;
					if (parentB === b) return assertIsMounted(parentA), alternate;
					parentB = parentB.sibling;
				}
				throw Error(formatProdErrorMessage(188));
			}
			if (a.return !== b.return) a = parentA, b = parentB;
			else {
				for (var didFindChild = !1, child$0 = parentA.child; child$0;) {
					if (child$0 === a) {
						didFindChild = !0;
						a = parentA;
						b = parentB;
						break;
					}
					if (child$0 === b) {
						didFindChild = !0;
						b = parentA;
						a = parentB;
						break;
					}
					child$0 = child$0.sibling;
				}
				if (!didFindChild) {
					for (child$0 = parentB.child; child$0;) {
						if (child$0 === a) {
							didFindChild = !0;
							a = parentB;
							b = parentA;
							break;
						}
						if (child$0 === b) {
							didFindChild = !0;
							b = parentB;
							a = parentA;
							break;
						}
						child$0 = child$0.sibling;
					}
					if (!didFindChild) throw Error(formatProdErrorMessage(189));
				}
			}
			if (a.alternate !== b) throw Error(formatProdErrorMessage(190));
		}
		if (3 !== a.tag) throw Error(formatProdErrorMessage(188));
		return a.stateNode.current === a ? fiber : alternate;
	}
	function findCurrentHostFiberImpl(node) {
		var tag = node.tag;
		if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return node;
		for (node = node.child; null !== node;) {
			tag = findCurrentHostFiberImpl(node);
			if (null !== tag) return tag;
			node = node.sibling;
		}
		return null;
	}
	function traverseVisibleInstancesAndTextInstances(child, searchWithinHosts, fn, a, b, c) {
		for (; null !== child;) {
			if ((5 === child.tag || 27 === child.tag || 6 === child.tag) && fn(child, a, b, c) || (22 !== child.tag || null === child.memoizedState) && (searchWithinHosts || 5 !== child.tag && 27 !== child.tag) && traverseVisibleInstancesAndTextInstances(child.child, searchWithinHosts, fn, a, b, c)) return !0;
			child = child.sibling;
		}
		return !1;
	}
	function getFragmentParentInstanceOrContainerFiber(fiber) {
		for (fiber = fiber.return; null !== fiber;) {
			if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) return fiber;
			fiber = fiber.return;
		}
		return null;
	}
	function fiberIsPortaledIntoHost(fiber) {
		var foundPortalParent = !1;
		for (fiber = fiber.return; null !== fiber;) {
			4 === fiber.tag && (foundPortalParent = !0);
			if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) break;
			fiber = fiber.return;
		}
		return foundPortalParent;
	}
	function getFragmentInstanceOrTextInstanceSiblings(fiber) {
		var result = [null, null], parentHostFiber = getFragmentParentInstanceOrContainerFiber(fiber);
		if (null === parentHostFiber) return result;
		findFragmentInstanceOrTextInstanceSiblings(result, fiber, parentHostFiber.child, { foundSelf: !1 });
		return result;
	}
	function findFragmentInstanceOrTextInstanceSiblings(result, self, child, state) {
		for (; null !== child;) {
			if (child === self) state.foundSelf = !0;
			else if (5 === child.tag || 27 === child.tag || 6 === child.tag) {
				if (state.foundSelf) return result[1] = child, !0;
				result[0] = child;
			} else if ((22 !== child.tag || null === child.memoizedState) && findFragmentInstanceOrTextInstanceSiblings(result, self, child.child, state)) return !0;
			child = child.sibling;
		}
		return !1;
	}
	function getInstanceFromHostFiber(fiber) {
		switch (fiber.tag) {
			case 5:
			case 27:
			case 6: return fiber.stateNode;
			case 3: return fiber.stateNode.containerInfo;
			default: throw Error(formatProdErrorMessage(559));
		}
	}
	var searchTarget = null, searchBoundary = null;
	function isFiberPrecedingCheck(child, target, boundary) {
		return child === boundary ? !0 : child === target ? (searchTarget = child, !0) : !1;
	}
	function isFiberFollowingCheck(child, target, boundary) {
		return child === boundary ? (searchBoundary = child, !1) : child === target ? (null !== searchBoundary && (searchTarget = child), !0) : !1;
	}
	function getParentForFragmentAncestors(inst) {
		if (null === inst) return null;
		do
			inst = null === inst ? null : inst.return;
		while (inst && 5 !== inst.tag && 27 !== inst.tag && 3 !== inst.tag);
		return inst ? inst : null;
	}
	function getLowestCommonAncestor(instA, instB, getParent) {
		for (var depthA = 0, tempA = instA; tempA; tempA = getParent(tempA)) depthA++;
		tempA = 0;
		for (var tempB = instB; tempB; tempB = getParent(tempB)) tempA++;
		for (; 0 < depthA - tempA;) instA = getParent(instA), depthA--;
		for (; 0 < tempA - depthA;) instB = getParent(instB), tempA--;
		for (; depthA--;) {
			if (instA === instB || null !== instB && instA === instB.alternate) return instA;
			instA = getParent(instA);
			instB = getParent(instB);
		}
		return null;
	}
	var assign = Object.assign, REACT_LEGACY_ELEMENT_TYPE = Symbol.for("react.element"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_LEGACY_HIDDEN_TYPE = Symbol.for("react.legacy_hidden");
	var REACT_MEMO_CACHE_SENTINEL = Symbol.for("react.memo_cache_sentinel"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
	function getComponentNameFromType(type) {
		if (null == type) return null;
		if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
		if ("string" === typeof type) return type;
		switch (type) {
			case REACT_FRAGMENT_TYPE: return "Fragment";
			case REACT_PROFILER_TYPE: return "Profiler";
			case REACT_STRICT_MODE_TYPE: return "StrictMode";
			case REACT_SUSPENSE_TYPE: return "Suspense";
			case REACT_SUSPENSE_LIST_TYPE: return "SuspenseList";
			case REACT_ACTIVITY_TYPE: return "Activity";
			case REACT_VIEW_TRANSITION_TYPE: return "ViewTransition";
		}
		if ("object" === typeof type) switch (type.$$typeof) {
			case REACT_PORTAL_TYPE: return "Portal";
			case REACT_CONTEXT_TYPE: return type.displayName || "Context";
			case REACT_CONSUMER_TYPE: return (type._context.displayName || "Context") + ".Consumer";
			case REACT_FORWARD_REF_TYPE:
				var innerType = type.render;
				type = type.displayName;
				type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
				return type;
			case REACT_MEMO_TYPE: return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
			case REACT_LAZY_TYPE:
				innerType = type._payload;
				type = type._init;
				try {
					return getComponentNameFromType(type(innerType));
				} catch (x) {}
		}
		return null;
	}
	var isArrayImpl = Array.isArray, ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sharedNotPendingObject = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, valueStack = [], index = -1;
	function createCursor(defaultValue) {
		return { current: defaultValue };
	}
	function pop(cursor) {
		0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
	}
	function push(cursor, value) {
		index++;
		valueStack[index] = cursor.current;
		cursor.current = value;
	}
	var contextStackCursor = createCursor(null), contextFiberStackCursor = createCursor(null), rootInstanceStackCursor = createCursor(null), hostTransitionProviderCursor = createCursor(null);
	function pushHostContainer(fiber, nextRootInstance) {
		push(rootInstanceStackCursor, nextRootInstance);
		push(contextFiberStackCursor, fiber);
		push(contextStackCursor, null);
		switch (nextRootInstance.nodeType) {
			case 9:
			case 11:
				fiber = (fiber = nextRootInstance.documentElement) ? (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0 : 0;
				break;
			default: if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI) nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
			else switch (fiber) {
				case "svg":
					fiber = 1;
					break;
				case "math":
					fiber = 2;
					break;
				default: fiber = 0;
			}
		}
		pop(contextStackCursor);
		push(contextStackCursor, fiber);
	}
	function popHostContainer() {
		pop(contextStackCursor);
		pop(contextFiberStackCursor);
		pop(rootInstanceStackCursor);
	}
	function pushHostContext(fiber) {
		var stateHook = fiber.memoizedState;
		null !== stateHook && (HostTransitionContext._currentValue = stateHook.memoizedState, push(hostTransitionProviderCursor, fiber));
		stateHook = contextStackCursor.current;
		var JSCompiler_inline_result = getChildHostContextProd(stateHook, fiber.type);
		stateHook !== JSCompiler_inline_result && (push(contextFiberStackCursor, fiber), push(contextStackCursor, JSCompiler_inline_result));
	}
	function popHostContext(fiber) {
		contextFiberStackCursor.current === fiber && (pop(contextStackCursor), pop(contextFiberStackCursor));
		hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
	}
	var prefix, suffix;
	function describeBuiltInComponentFrame(name) {
		if (void 0 === prefix) try {
			throw Error();
		} catch (x) {
			var match = x.stack.trim().match(/\n( *(at )?)/);
			prefix = match && match[1] || "";
			suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + prefix + name + suffix;
	}
	var reentry = !1;
	function describeNativeComponentFrame(fn, construct) {
		if (!fn || reentry) return "";
		reentry = !0;
		var previousPrepareStackTrace = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var RunInRootFrame = { DetermineComponentFrameRoot: function() {
				try {
					if (construct) {
						var Fake = function() {
							throw Error();
						};
						Object.defineProperty(Fake.prototype, "props", { set: function() {
							throw Error();
						} });
						if ("object" === typeof Reflect && Reflect.construct) {
							try {
								Reflect.construct(Fake, []);
							} catch (x) {
								var control = x;
							}
							Reflect.construct(fn, [], Fake);
						} else {
							try {
								Fake.call();
							} catch (x$1) {
								control = x$1;
							}
							Fake = !1;
							try {
								var prevProps = Object.getOwnPropertyDescriptor(fn.prototype, "props");
								Object.defineProperty(fn.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								});
								Fake = !0;
								new fn();
							} finally {
								Fake && (void 0 !== prevProps ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
							}
						}
					} else {
						try {
							throw Error();
						} catch (x$2) {
							control = x$2;
						}
						(Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {});
					}
				} catch (sample) {
					if (sample && control && "string" === typeof sample.stack) return [sample.stack, control.stack];
				}
				return [null, null];
			} };
			RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var namePropDescriptor = Object.getOwnPropertyDescriptor(RunInRootFrame.DetermineComponentFrameRoot, "name");
			namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(RunInRootFrame.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
			if (sampleStack && controlStack) {
				var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
				for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot");) RunInRootFrame++;
				for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes("DetermineComponentFrameRoot");) namePropDescriptor++;
				if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length) for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor];) namePropDescriptor--;
				for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--) if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
					if (1 !== RunInRootFrame || 1 !== namePropDescriptor) do
						if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
							var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
							fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
							return frame;
						}
					while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
					break;
				}
			}
		} finally {
			reentry = !1, Error.prepareStackTrace = previousPrepareStackTrace;
		}
		return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
	}
	function describeFiber(fiber, childFiber) {
		switch (fiber.tag) {
			case 26:
			case 27:
			case 5: return describeBuiltInComponentFrame(fiber.type);
			case 16: return describeBuiltInComponentFrame("Lazy");
			case 13: return fiber.child !== childFiber && null !== childFiber ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
			case 19: return describeBuiltInComponentFrame("SuspenseList");
			case 0:
			case 15: return describeNativeComponentFrame(fiber.type, !1);
			case 11: return describeNativeComponentFrame(fiber.type.render, !1);
			case 1: return describeNativeComponentFrame(fiber.type, !0);
			case 31: return describeBuiltInComponentFrame("Activity");
			case 30: return describeBuiltInComponentFrame("ViewTransition");
			default: return "";
		}
	}
	function getStackByFiberInDevAndProd(workInProgress) {
		try {
			var info = "", previous = null;
			do
				info += describeFiber(workInProgress, previous), previous = workInProgress, workInProgress = workInProgress.return;
			while (workInProgress);
			return info;
		} catch (x) {
			return "\nError generating stack: " + x.message + "\n" + x.stack;
		}
	}
	var hasOwnProperty = Object.prototype.hasOwnProperty, scheduleCallback$3 = Scheduler.unstable_scheduleCallback, cancelCallback$1 = Scheduler.unstable_cancelCallback, shouldYield = Scheduler.unstable_shouldYield, requestPaint = Scheduler.unstable_requestPaint, now = Scheduler.unstable_now, getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel, ImmediatePriority = Scheduler.unstable_ImmediatePriority, UserBlockingPriority = Scheduler.unstable_UserBlockingPriority, NormalPriority$1 = Scheduler.unstable_NormalPriority, LowPriority = Scheduler.unstable_LowPriority, IdlePriority = Scheduler.unstable_IdlePriority, log$1 = Scheduler.log, unstable_setDisableYieldValue = Scheduler.unstable_setDisableYieldValue, rendererID = null, injectedHook = null;
	function setIsStrictModeForDevtools(newIsStrictMode) {
		"function" === typeof log$1 && unstable_setDisableYieldValue(newIsStrictMode);
		if (injectedHook && "function" === typeof injectedHook.setStrictMode) try {
			injectedHook.setStrictMode(rendererID, newIsStrictMode);
		} catch (err) {}
	}
	var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback, log = Math.log, LN2 = Math.LN2;
	function clz32Fallback(x) {
		x >>>= 0;
		return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
	}
	var nextTransitionUpdateLane = 256, nextTransitionDeferredLane = 262144, nextRetryLane = 4194304;
	function getHighestPriorityLanes(lanes) {
		var pendingSyncLanes = lanes & 42;
		if (0 !== pendingSyncLanes) return pendingSyncLanes;
		switch (lanes & -lanes) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return lanes & -lanes;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return lanes & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return lanes & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return lanes;
		}
	}
	function getNextLanes(root, wipLanes, rootHasPendingCommit) {
		var pendingLanes = root.pendingLanes;
		if (0 === pendingLanes) return 0;
		var nextLanes = 0, suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes;
		root = root.warmLanes;
		var nonIdlePendingLanes = pendingLanes & 0x7ffffff;
		0 !== nonIdlePendingLanes ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, 0 !== pendingLanes ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, 0 !== nonIdlePendingLanes ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))));
		return 0 === nextLanes ? 0 : 0 !== wipLanes && wipLanes !== nextLanes && 0 === (wipLanes & suspendedLanes) && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || 32 === suspendedLanes && 0 !== (rootHasPendingCommit & 4194048)) ? wipLanes : nextLanes;
	}
	function checkIfRootIsPrerendering(root, renderLanes) {
		return 0 === (root.pendingLanes & ~(root.suspendedLanes & ~root.pingedLanes) & renderLanes);
	}
	function getEntangledLanes(root, renderLanes) {
		0 !== (renderLanes & 8) && (renderLanes |= renderLanes & 32);
		var allEntangledLanes = root.entangledLanes;
		if (0 !== allEntangledLanes) for (root = root.entanglements, allEntangledLanes &= renderLanes; 0 < allEntangledLanes;) {
			var index$4 = 31 - clz32(allEntangledLanes), lane = 1 << index$4;
			renderLanes |= root[index$4];
			allEntangledLanes &= ~lane;
		}
		return renderLanes;
	}
	function computeExpirationTime(lane, currentTime) {
		switch (lane) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return currentTime + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return currentTime + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 0x8000000:
			case 268435456:
			case 536870912:
			case 0x40000000: return -1;
			default: return -1;
		}
	}
	function claimNextRetryLane() {
		var lane = nextRetryLane;
		nextRetryLane <<= 1;
		0 === (nextRetryLane & 62914560) && (nextRetryLane = 4194304);
		return lane;
	}
	function createLaneMap(initial) {
		for (var laneMap = [], i = 0; 31 > i; i++) laneMap.push(initial);
		return laneMap;
	}
	function markRootUpdated$1(root, updateLane) {
		root.pendingLanes |= updateLane;
		268435456 !== updateLane && (root.suspendedLanes = 0, root.pingedLanes = 0, root.warmLanes = 0);
	}
	function markRootFinished(root, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
		var previouslyPendingLanes = root.pendingLanes;
		root.pendingLanes = remainingLanes;
		root.suspendedLanes = 0;
		root.pingedLanes = 0;
		root.warmLanes = 0;
		root.expiredLanes &= remainingLanes;
		root.entangledLanes &= remainingLanes;
		root.errorRecoveryDisabledLanes &= remainingLanes;
		root.shellSuspendCounter = 0;
		var entanglements = root.entanglements, expirationTimes = root.expirationTimes, hiddenUpdates = root.hiddenUpdates;
		for (remainingLanes = previouslyPendingLanes & ~remainingLanes; 0 < remainingLanes;) {
			var index$7 = 31 - clz32(remainingLanes), lane = 1 << index$7;
			entanglements[index$7] = 0;
			expirationTimes[index$7] = -1;
			var hiddenUpdatesForLane = hiddenUpdates[index$7];
			if (null !== hiddenUpdatesForLane) for (hiddenUpdates[index$7] = null, index$7 = 0; index$7 < hiddenUpdatesForLane.length; index$7++) {
				var update = hiddenUpdatesForLane[index$7];
				null !== update && (update.lane &= -536870913);
			}
			remainingLanes &= ~lane;
		}
		0 !== spawnedLane && markSpawnedDeferredLane(root, spawnedLane, 0);
		0 !== suspendedRetryLanes && 0 === updatedLanes && 0 !== root.tag && (root.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
	}
	function markSpawnedDeferredLane(root, spawnedLane, entangledLanes) {
		root.pendingLanes |= spawnedLane;
		root.suspendedLanes &= ~spawnedLane;
		var spawnedLaneIndex = 31 - clz32(spawnedLane);
		root.entangledLanes |= spawnedLane;
		root.entanglements[spawnedLaneIndex] = root.entanglements[spawnedLaneIndex] | 0x40000000 | entangledLanes & 261930;
	}
	function markRootEntangled(root, entangledLanes) {
		var rootEntangledLanes = root.entangledLanes |= entangledLanes;
		for (root = root.entanglements; rootEntangledLanes;) {
			var index$8 = 31 - clz32(rootEntangledLanes), lane = 1 << index$8;
			lane & entangledLanes | root[index$8] & entangledLanes && (root[index$8] |= entangledLanes);
			rootEntangledLanes &= ~lane;
		}
	}
	function getBumpedLaneForHydration(root, renderLanes) {
		var renderLane = renderLanes & -renderLanes;
		renderLane = 0 !== (renderLane & 42) ? 1 : getBumpedLaneForHydrationByLane(renderLane);
		return 0 !== (renderLane & (root.suspendedLanes | renderLanes)) ? 0 : renderLane;
	}
	function getBumpedLaneForHydrationByLane(lane) {
		switch (lane) {
			case 2:
				lane = 1;
				break;
			case 8:
				lane = 4;
				break;
			case 32:
				lane = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				lane = 128;
				break;
			case 268435456:
				lane = 0x8000000;
				break;
			default: lane = 0;
		}
		return lane;
	}
	function lanesToEventPriority(lanes) {
		lanes &= -lanes;
		return 2 < lanes ? 8 < lanes ? 0 !== (lanes & 0x7ffffff) ? 32 : 268435456 : 8 : 2;
	}
	function resolveUpdatePriority() {
		var updatePriority = ReactDOMSharedInternals.p;
		if (0 !== updatePriority) return updatePriority;
		updatePriority = window.event;
		return void 0 === updatePriority ? 32 : getEventPriority(updatePriority.type);
	}
	function runWithPriority(priority, fn) {
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			return ReactDOMSharedInternals.p = priority, fn();
		} finally {
			ReactDOMSharedInternals.p = previousPriority;
		}
	}
	var randomKey = Math.random().toString(36).slice(2), internalInstanceKey = "__reactFiber$" + randomKey, internalPropsKey = "__reactProps$" + randomKey, internalContainerInstanceKey = "__reactContainer$" + randomKey, internalEventHandlersKey = "__reactEvents$" + randomKey, internalEventHandlerListenersKey = "__reactListeners$" + randomKey, internalEventHandlesSetKey = "__reactHandles$" + randomKey, internalRootNodeResourcesKey = "__reactResources$" + randomKey, internalHoistableMarker = "__reactMarker$" + randomKey, internalLoadPendingKey = "__reactLoad$" + randomKey;
	function detachDeletedInstance(node) {
		delete node[internalInstanceKey];
		delete node[internalPropsKey];
		delete node[internalEventHandlerListenersKey];
		delete node[internalEventHandlesSetKey];
	}
	function getClosestInstanceFromNode(targetNode) {
		var targetInst;
		if (targetInst = targetNode[internalInstanceKey]) return targetInst;
		for (var parentNode = targetNode.parentNode; parentNode;) {
			if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
				parentNode = targetInst.alternate;
				if (null !== targetInst.child || null !== parentNode && null !== parentNode.child) for (targetNode = getParentHydrationBoundary(targetNode); null !== targetNode;) {
					if (parentNode = targetNode[internalInstanceKey]) return parentNode;
					targetNode = getParentHydrationBoundary(targetNode);
				}
				return targetInst;
			}
			targetNode = parentNode;
			parentNode = targetNode.parentNode;
		}
		return null;
	}
	function getInstanceFromNode(node) {
		if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
			var tag = node.tag;
			if (5 === tag || 6 === tag || 13 === tag || 31 === tag || 26 === tag || 27 === tag || 3 === tag) return node;
		}
		return null;
	}
	function getNodeFromInstance(inst) {
		var tag = inst.tag;
		if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return inst.stateNode;
		throw Error(formatProdErrorMessage(33));
	}
	function getResourcesFromRoot(root) {
		var resources = root[internalRootNodeResourcesKey];
		resources || (resources = root[internalRootNodeResourcesKey] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		});
		return resources;
	}
	function markNodeAsHoistable(node) {
		node[internalHoistableMarker] = !0;
	}
	function clearPendingLoadOnNode(node) {
		node[internalLoadPendingKey] = void 0;
	}
	var allNativeEvents = /* @__PURE__ */ new Set(), registrationNameDependencies = {};
	function registerTwoPhaseEvent(registrationName, dependencies) {
		registerDirectEvent(registrationName, dependencies);
		registerDirectEvent(registrationName + "Capture", dependencies);
	}
	function registerDirectEvent(registrationName, dependencies) {
		registrationNameDependencies[registrationName] = dependencies;
		for (registrationName = 0; registrationName < dependencies.length; registrationName++) allNativeEvents.add(dependencies[registrationName]);
	}
	var VALID_ATTRIBUTE_NAME_REGEX = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), illegalAttributeNameCache = {}, validatedAttributeNameCache = {};
	function isAttributeNameSafe(attributeName) {
		if (hasOwnProperty.call(validatedAttributeNameCache, attributeName)) return !0;
		if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return !1;
		if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName)) return validatedAttributeNameCache[attributeName] = !0;
		illegalAttributeNameCache[attributeName] = !0;
		return !1;
	}
	var viewTransitionMutationContext = !1;
	function pushMutationContext() {
		var prev = viewTransitionMutationContext;
		viewTransitionMutationContext = !1;
		return prev;
	}
	function setValueForAttribute(node, name, value) {
		if (isAttributeNameSafe(name)) if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
					node.removeAttribute(name);
					return;
				case "boolean":
					var prefix$10 = name.toLowerCase().slice(0, 5);
					if ("data-" !== prefix$10 && "aria-" !== prefix$10) {
						node.removeAttribute(name);
						return;
					}
			}
			node.setAttribute(name, value);
		}
	}
	function setValueForKnownAttribute(node, name, value) {
		if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					node.removeAttribute(name);
					return;
			}
			node.setAttribute(name, value);
		}
	}
	function setValueForNamespacedAttribute(node, namespace, name, value) {
		if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					node.removeAttribute(name);
					return;
			}
			node.setAttributeNS(namespace, name, value);
		}
	}
	function getToStringValue(value) {
		switch (typeof value) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return value;
			case "object": return value;
			default: return "";
		}
	}
	function isCheckable(elem) {
		var type = elem.type;
		return (elem = elem.nodeName) && "input" === elem.toLowerCase() && ("checkbox" === type || "radio" === type);
	}
	function trackValueOnNode(node, valueField, currentValue) {
		var descriptor = Object.getOwnPropertyDescriptor(node.constructor.prototype, valueField);
		if (!node.hasOwnProperty(valueField) && "undefined" !== typeof descriptor && "function" === typeof descriptor.get && "function" === typeof descriptor.set) {
			var get = descriptor.get, set = descriptor.set;
			Object.defineProperty(node, valueField, {
				configurable: !0,
				get: function() {
					return get.call(this);
				},
				set: function(value) {
					currentValue = "" + value;
					set.call(this, value);
				}
			});
			Object.defineProperty(node, valueField, { enumerable: descriptor.enumerable });
			return {
				getValue: function() {
					return currentValue;
				},
				setValue: function(value) {
					currentValue = "" + value;
				},
				stopTracking: function() {
					node._valueTracker = null;
					delete node[valueField];
				}
			};
		}
	}
	function track(node) {
		if (!node._valueTracker) {
			var valueField = isCheckable(node) ? "checked" : "value";
			node._valueTracker = trackValueOnNode(node, valueField, "" + node[valueField]);
		}
	}
	function updateValueIfChanged(node) {
		if (!node) return !1;
		var tracker = node._valueTracker;
		if (!tracker) return !0;
		var lastValue = tracker.getValue();
		var value = "";
		node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value);
		node = value;
		return node !== lastValue ? (tracker.setValue(node), !0) : !1;
	}
	var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
	function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
		return value.replace(escapeSelectorAttributeValueInsideDoubleQuotesRegex, function(ch) {
			return "\\" + ch.charCodeAt(0).toString(16) + " ";
		});
	}
	function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
		element.name = "";
		null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type ? element.type = type : element.removeAttribute("type");
		if (null != value) if ("number" === type) {
			if (0 === value && "" === element.value || element.value != value) element.value = "" + getToStringValue(value);
		} else element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value));
		else "submit" !== type && "reset" !== type || element.removeAttribute("value");
		null != value ? "number" === type && element.value == value ? setDefaultValue(element, getToStringValue(element.value)) : setDefaultValue(element, getToStringValue(value)) : null != defaultValue ? setDefaultValue(element, getToStringValue(defaultValue)) : null != lastDefaultValue && element.removeAttribute("value");
		null == checked && null != defaultChecked && (element.defaultChecked = !!defaultChecked);
		null != checked && (element.checked = checked && "function" !== typeof checked && "symbol" !== typeof checked);
		null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
	}
	function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating) {
		null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type && (element.type = type);
		if (null != value || null != defaultValue) {
			if (!("submit" !== type && "reset" !== type || void 0 !== value && null !== value)) {
				track(element);
				return;
			}
			defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
			value = null != value ? "" + getToStringValue(value) : defaultValue;
			isHydrating || value === element.value || (element.value = value);
			element.defaultValue = value;
		}
		checked = null != checked ? checked : defaultChecked;
		checked = "function" !== typeof checked && "symbol" !== typeof checked && !!checked;
		element.checked = isHydrating ? element.checked : !!checked;
		element.defaultChecked = !!checked;
		null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name && (element.name = name);
		track(element);
	}
	function setDefaultValue(node, value) {
		node.defaultValue !== "" + value && (node.defaultValue = "" + value);
	}
	function updateOptions(node, multiple, propValue, setDefaultSelected) {
		node = node.options;
		if (multiple) {
			multiple = {};
			for (var i = 0; i < propValue.length; i++) multiple["$" + propValue[i]] = !0;
			for (propValue = 0; propValue < node.length; propValue++) i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = !0);
		} else {
			propValue = "" + getToStringValue(propValue);
			multiple = null;
			for (i = 0; i < node.length; i++) {
				if (node[i].value === propValue) {
					node[i].selected = !0;
					setDefaultSelected && (node[i].defaultSelected = !0);
					return;
				}
				null !== multiple || node[i].disabled || (multiple = node[i]);
			}
			null !== multiple && (multiple.selected = !0);
		}
	}
	function updateTextarea(element, value, defaultValue) {
		if (null != value && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), null == defaultValue)) {
			element.defaultValue !== value && (element.defaultValue = value);
			return;
		}
		element.defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
	}
	function initTextarea(element, value, defaultValue, children) {
		if (null == value) {
			if (null != children) {
				if (null != defaultValue) throw Error(formatProdErrorMessage(92));
				if (isArrayImpl(children)) {
					if (1 < children.length) throw Error(formatProdErrorMessage(93));
					children = children[0];
				}
				defaultValue = children;
			}
			defaultValue ??= "";
			value = defaultValue;
		}
		defaultValue = getToStringValue(value);
		element.defaultValue = defaultValue;
		children = element.textContent;
		children === defaultValue && "" !== children && null !== children && (element.value = children);
		track(element);
	}
	function setTextContent(node, text) {
		if (text) {
			var firstChild = node.firstChild;
			if (firstChild && firstChild === node.lastChild && 3 === firstChild.nodeType) {
				firstChild.nodeValue = text;
				return;
			}
		}
		node.textContent = text;
	}
	var unitlessNumbers = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function setValueForStyle(style, styleName, value) {
		var isCustomProperty = 0 === styleName.indexOf("--");
		null == value || "boolean" === typeof value || "" === value ? isCustomProperty ? style.setProperty(styleName, "") : "float" === styleName ? style.cssFloat = "" : style[styleName] = "" : isCustomProperty ? style.setProperty(styleName, value) : "number" !== typeof value || 0 === value || unitlessNumbers.has(styleName) ? "float" === styleName ? style.cssFloat = value : style[styleName] = ("" + value).trim() : style[styleName] = value + "px";
	}
	function setValueForStyles(node, styles, prevStyles) {
		if (null != styles && "object" !== typeof styles) throw Error(formatProdErrorMessage(62));
		node = node.style;
		if (null != prevStyles) {
			for (var styleName in prevStyles) !prevStyles.hasOwnProperty(styleName) || null != styles && styles.hasOwnProperty(styleName) || (0 === styleName.indexOf("--") ? node.setProperty(styleName, "") : "float" === styleName ? node.cssFloat = "" : node[styleName] = "", viewTransitionMutationContext = !0);
			for (var styleName$16 in styles) styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && (setValueForStyle(node, styleName$16, styleName), viewTransitionMutationContext = !0);
		} else for (var styleName$17 in styles) styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
	}
	function isCustomElement(tagName) {
		if (-1 === tagName.indexOf("-")) return !1;
		switch (tagName) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var aliases = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sanitizeURL(url) {
		return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
	}
	function noop$1() {}
	var currentReplayingEvent = null;
	function getEventTarget(nativeEvent) {
		nativeEvent = nativeEvent.target || nativeEvent.srcElement || window;
		nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement);
		return 3 === nativeEvent.nodeType ? nativeEvent.parentNode : nativeEvent;
	}
	var restoreTarget = null, restoreQueue = null;
	function restoreStateOfTarget(target) {
		var internalInstance = getInstanceFromNode(target);
		if (internalInstance && (target = internalInstance.stateNode)) {
			var props = target[internalPropsKey] || null;
			a: switch (target = internalInstance.stateNode, internalInstance.type) {
				case "input":
					updateInput(target, props.value, props.defaultValue, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name);
					internalInstance = props.name;
					if ("radio" === props.type && null != internalInstance) {
						for (props = target; props.parentNode;) props = props.parentNode;
						props = props.querySelectorAll("input[name=\"" + escapeSelectorAttributeValueInsideDoubleQuotes("" + internalInstance) + "\"][type=\"radio\"]");
						for (internalInstance = 0; internalInstance < props.length; internalInstance++) {
							var otherNode = props[internalInstance];
							if (otherNode !== target && otherNode.form === target.form) {
								var otherProps = otherNode[internalPropsKey] || null;
								if (!otherProps) throw Error(formatProdErrorMessage(90));
								updateInput(otherNode, otherProps.value, otherProps.defaultValue, otherProps.defaultValue, otherProps.checked, otherProps.defaultChecked, otherProps.type, otherProps.name);
							}
						}
						for (internalInstance = 0; internalInstance < props.length; internalInstance++) otherNode = props[internalInstance], otherNode.form === target.form && updateValueIfChanged(otherNode);
					}
					break a;
				case "textarea":
					updateTextarea(target, props.value, props.defaultValue);
					break a;
				case "select": internalInstance = props.value, null != internalInstance && updateOptions(target, !!props.multiple, internalInstance, !1);
			}
		}
	}
	var isInsideEventHandler = !1;
	function batchedUpdates$1(fn, a, b) {
		if (isInsideEventHandler) return fn(a, b);
		isInsideEventHandler = !0;
		try {
			return fn(a);
		} finally {
			if (isInsideEventHandler = !1, null !== restoreTarget || null !== restoreQueue) {
				if (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn)) for (a = 0; a < fn.length; a++) restoreStateOfTarget(fn[a]);
			}
		}
	}
	function getListener(inst, registrationName) {
		var stateNode = inst.stateNode;
		if (null === stateNode) return null;
		var props = stateNode[internalPropsKey] || null;
		if (null === props) return null;
		stateNode = props[registrationName];
		a: switch (registrationName) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(props = !props.disabled) || (inst = inst.type, props = !("button" === inst || "input" === inst || "select" === inst || "textarea" === inst));
				inst = !props;
				break a;
			default: inst = !1;
		}
		if (inst) return null;
		if (stateNode && "function" !== typeof stateNode) throw Error(formatProdErrorMessage(231, registrationName, typeof stateNode));
		return stateNode;
	}
	var canUseDOM = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), passiveBrowserEventsSupported = !1;
	if (canUseDOM) try {
		var options = {};
		Object.defineProperty(options, "passive", { get: function() {
			passiveBrowserEventsSupported = !0;
		} });
		window.addEventListener("test", options, options);
		window.removeEventListener("test", options, options);
	} catch (e) {
		passiveBrowserEventsSupported = !1;
	}
	var root = null, startText = null, fallbackText = null;
	function getData() {
		if (fallbackText) return fallbackText;
		var start, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
		for (start = 0; start < startLength && startValue[start] === endValue[start]; start++);
		var minEnd = startLength - start;
		for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++);
		return fallbackText = endValue.slice(start, 1 < end ? 1 - end : void 0);
	}
	function getEventCharCode(nativeEvent) {
		var keyCode = nativeEvent.keyCode;
		"charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, 0 === nativeEvent && 13 === keyCode && (nativeEvent = 13)) : nativeEvent = keyCode;
		10 === nativeEvent && (nativeEvent = 13);
		return 32 <= nativeEvent || 13 === nativeEvent ? nativeEvent : 0;
	}
	function functionThatReturnsTrue() {
		return !0;
	}
	function functionThatReturnsFalse() {
		return !1;
	}
	function createSyntheticEvent(Interface) {
		function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
			this._reactName = reactName;
			this._targetInst = targetInst;
			this.type = reactEventType;
			this.nativeEvent = nativeEvent;
			this.target = nativeEventTarget;
			this.currentTarget = null;
			for (var propName in Interface) Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
			this.isDefaultPrevented = (null != nativeEvent.defaultPrevented ? nativeEvent.defaultPrevented : !1 === nativeEvent.returnValue) ? functionThatReturnsTrue : functionThatReturnsFalse;
			this.isPropagationStopped = functionThatReturnsFalse;
			return this;
		}
		assign(SyntheticBaseEvent.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var event = this.nativeEvent;
				event && (event.preventDefault ? event.preventDefault() : "unknown" !== typeof event.returnValue && (event.returnValue = !1), this.isDefaultPrevented = functionThatReturnsTrue);
			},
			stopPropagation: function() {
				var event = this.nativeEvent;
				event && (event.stopPropagation ? event.stopPropagation() : "unknown" !== typeof event.cancelBubble && (event.cancelBubble = !0), this.isPropagationStopped = functionThatReturnsTrue);
			},
			persist: function() {},
			isPersistent: functionThatReturnsTrue
		});
		return SyntheticBaseEvent;
	}
	var EventInterface = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(event) {
			return event.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, SyntheticEvent = createSyntheticEvent(EventInterface), UIEventInterface = assign({}, EventInterface, {
		view: 0,
		detail: 0
	}), SyntheticUIEvent = createSyntheticEvent(UIEventInterface), lastMovementX, lastMovementY, lastMouseEvent, MouseEventInterface = assign({}, UIEventInterface, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: getEventModifierState,
		button: 0,
		buttons: 0,
		relatedTarget: function(event) {
			return void 0 === event.relatedTarget ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
		},
		movementX: function(event) {
			if ("movementX" in event) return event.movementX;
			event !== lastMouseEvent && (lastMouseEvent && "mousemove" === event.type ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event);
			return lastMovementX;
		},
		movementY: function(event) {
			return "movementY" in event ? event.movementY : lastMovementY;
		}
	}), SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface), SyntheticDragEvent = createSyntheticEvent(assign({}, MouseEventInterface, { dataTransfer: 0 })), SyntheticFocusEvent = createSyntheticEvent(assign({}, UIEventInterface, { relatedTarget: 0 })), SyntheticAnimationEvent = createSyntheticEvent(assign({}, EventInterface, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), SyntheticClipboardEvent = createSyntheticEvent(assign({}, EventInterface, { clipboardData: function(event) {
		return "clipboardData" in event ? event.clipboardData : window.clipboardData;
	} })), SyntheticCompositionEvent = createSyntheticEvent(assign({}, EventInterface, { data: 0 })), normalizeKey = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, translateToKey = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, modifierKeyToProp = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function modifierStateGetter(keyArg) {
		var nativeEvent = this.nativeEvent;
		return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : !1;
	}
	function getEventModifierState() {
		return modifierStateGetter;
	}
	var SyntheticKeyboardEvent = createSyntheticEvent(assign({}, UIEventInterface, {
		key: function(nativeEvent) {
			if (nativeEvent.key) {
				var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
				if ("Unidentified" !== key) return key;
			}
			return "keypress" === nativeEvent.type ? (nativeEvent = getEventCharCode(nativeEvent), 13 === nativeEvent ? "Enter" : String.fromCharCode(nativeEvent)) : "keydown" === nativeEvent.type || "keyup" === nativeEvent.type ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: getEventModifierState,
		charCode: function(event) {
			return "keypress" === event.type ? getEventCharCode(event) : 0;
		},
		keyCode: function(event) {
			return "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
		},
		which: function(event) {
			return "keypress" === event.type ? getEventCharCode(event) : "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
		}
	})), SyntheticPointerEvent = createSyntheticEvent(assign({}, MouseEventInterface, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), SyntheticSubmitEvent = createSyntheticEvent(assign({}, EventInterface, { submitter: 0 })), SyntheticTouchEvent = createSyntheticEvent(assign({}, UIEventInterface, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: getEventModifierState
	})), SyntheticTransitionEvent = createSyntheticEvent(assign({}, EventInterface, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), SyntheticWheelEvent = createSyntheticEvent(assign({}, MouseEventInterface, {
		deltaX: function(event) {
			return "deltaX" in event ? event.deltaX : "wheelDeltaX" in event ? -event.wheelDeltaX : 0;
		},
		deltaY: function(event) {
			return "deltaY" in event ? event.deltaY : "wheelDeltaY" in event ? -event.wheelDeltaY : "wheelDelta" in event ? -event.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), SyntheticToggleEvent = createSyntheticEvent(assign({}, EventInterface, {
		newState: 0,
		oldState: 0,
		source: 0
	})), END_KEYCODES = [
		9,
		13,
		27,
		32
	], canUseCompositionEvent = canUseDOM && "CompositionEvent" in window, documentMode = null;
	canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
	var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode, useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode), SPACEBAR_CHAR = String.fromCharCode(32), hasSpaceKeypress = !1;
	function isFallbackCompositionEnd(domEventName, nativeEvent) {
		switch (domEventName) {
			case "keyup": return -1 !== END_KEYCODES.indexOf(nativeEvent.keyCode);
			case "keydown": return 229 !== nativeEvent.keyCode;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function getDataFromCustomEvent(nativeEvent) {
		nativeEvent = nativeEvent.detail;
		return "object" === typeof nativeEvent && "data" in nativeEvent ? nativeEvent.data : null;
	}
	var isComposing = !1;
	function getNativeBeforeInputChars(domEventName, nativeEvent) {
		switch (domEventName) {
			case "compositionend": return getDataFromCustomEvent(nativeEvent);
			case "keypress":
				if (32 !== nativeEvent.which) return null;
				hasSpaceKeypress = !0;
				return SPACEBAR_CHAR;
			case "textInput": return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
			default: return null;
		}
	}
	function getFallbackBeforeInputChars(domEventName, nativeEvent) {
		if (isComposing) return "compositionend" === domEventName || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = !1, domEventName) : null;
		switch (domEventName) {
			case "paste": return null;
			case "keypress":
				if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
					if (nativeEvent.char && 1 < nativeEvent.char.length) return nativeEvent.char;
					if (nativeEvent.which) return String.fromCharCode(nativeEvent.which);
				}
				return null;
			case "compositionend": return useFallbackCompositionData && "ko" !== nativeEvent.locale ? null : nativeEvent.data;
			default: return null;
		}
	}
	var supportedInputTypes = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function isTextInputElement(elem) {
		var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
		return "input" === nodeName ? !!supportedInputTypes[elem.type] : "textarea" === nodeName ? !0 : !1;
	}
	function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
		restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
		inst = accumulateTwoPhaseListeners(inst, "onChange");
		0 < inst.length && (nativeEvent = new SyntheticEvent("onChange", "change", null, nativeEvent, target), dispatchQueue.push({
			event: nativeEvent,
			listeners: inst
		}));
	}
	var activeElement$1 = null, activeElementInst$1 = null;
	function runEventInBatch(dispatchQueue) {
		processDispatchQueue(dispatchQueue, 0);
	}
	function getInstIfValueChanged(targetInst) {
		if (updateValueIfChanged(getNodeFromInstance(targetInst))) return targetInst;
	}
	function getTargetInstForChangeEvent(domEventName, targetInst) {
		if ("change" === domEventName) return targetInst;
	}
	var isInputEventSupported = !1;
	if (canUseDOM) {
		var JSCompiler_inline_result$jscomp$318;
		if (canUseDOM) {
			var isSupported$jscomp$inline_474 = "oninput" in document;
			if (!isSupported$jscomp$inline_474) {
				var element$jscomp$inline_475 = document.createElement("div");
				element$jscomp$inline_475.setAttribute("oninput", "return;");
				isSupported$jscomp$inline_474 = "function" === typeof element$jscomp$inline_475.oninput;
			}
			JSCompiler_inline_result$jscomp$318 = isSupported$jscomp$inline_474;
		} else JSCompiler_inline_result$jscomp$318 = !1;
		isInputEventSupported = JSCompiler_inline_result$jscomp$318 && (!document.documentMode || 9 < document.documentMode);
	}
	function stopWatchingForValueChange() {
		activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
	}
	function handlePropertyChange(nativeEvent) {
		if ("value" === nativeEvent.propertyName && getInstIfValueChanged(activeElementInst$1)) {
			var dispatchQueue = [];
			createAndAccumulateChangeEvent(dispatchQueue, activeElementInst$1, nativeEvent, getEventTarget(nativeEvent));
			batchedUpdates$1(runEventInBatch, dispatchQueue);
		}
	}
	function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
		"focusin" === domEventName ? (stopWatchingForValueChange(), activeElement$1 = target, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : "focusout" === domEventName && stopWatchingForValueChange();
	}
	function getTargetInstForInputEventPolyfill(domEventName) {
		if ("selectionchange" === domEventName || "keyup" === domEventName || "keydown" === domEventName) return getInstIfValueChanged(activeElementInst$1);
	}
	function getTargetInstForClickEvent(domEventName, targetInst) {
		if ("click" === domEventName) return getInstIfValueChanged(targetInst);
	}
	function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
		if ("input" === domEventName || "change" === domEventName) return getInstIfValueChanged(targetInst);
	}
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	function shallowEqual(objA, objB) {
		if (objectIs(objA, objB)) return !0;
		if ("object" !== typeof objA || null === objA || "object" !== typeof objB || null === objB) return !1;
		var keysA = Object.keys(objA), keysB = Object.keys(objB);
		if (keysA.length !== keysB.length) return !1;
		for (keysB = 0; keysB < keysA.length; keysB++) {
			var currentKey = keysA[keysB];
			if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey])) return !1;
		}
		return !0;
	}
	function getActiveElement(doc) {
		doc = doc || ("undefined" !== typeof document ? document : void 0);
		if ("undefined" === typeof doc) return null;
		try {
			return doc.activeElement || doc.body;
		} catch (e$20) {
			return doc.body;
		}
	}
	function getLeafNode(node) {
		for (; node && node.firstChild;) node = node.firstChild;
		return node;
	}
	function getNodeForCharacterOffset(root, offset) {
		var node = getLeafNode(root);
		root = 0;
		for (var nodeEnd; node;) {
			if (3 === node.nodeType) {
				nodeEnd = root + node.textContent.length;
				if (root <= offset && nodeEnd >= offset) return {
					node,
					offset: offset - root
				};
				root = nodeEnd;
			}
			a: {
				for (; node;) {
					if (node.nextSibling) {
						node = node.nextSibling;
						break a;
					}
					node = node.parentNode;
				}
				node = void 0;
			}
			node = getLeafNode(node);
		}
	}
	function containsNode(outerNode, innerNode) {
		return outerNode && innerNode ? outerNode === innerNode ? !0 : outerNode && 3 === outerNode.nodeType ? !1 : innerNode && 3 === innerNode.nodeType ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : !1 : !1;
	}
	function getActiveElementDeep(containerInfo) {
		containerInfo = null != containerInfo && null != containerInfo.ownerDocument && null != containerInfo.ownerDocument.defaultView ? containerInfo.ownerDocument.defaultView : window;
		for (var element = getActiveElement(containerInfo.document); element instanceof containerInfo.HTMLIFrameElement;) {
			try {
				var JSCompiler_inline_result = "string" === typeof element.contentWindow.location.href;
			} catch (err) {
				JSCompiler_inline_result = !1;
			}
			if (JSCompiler_inline_result) containerInfo = element.contentWindow;
			else break;
			element = getActiveElement(containerInfo.document);
		}
		return element;
	}
	function hasSelectionCapabilities(elem) {
		var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
		return nodeName && ("input" === nodeName && ("text" === elem.type || "search" === elem.type || "tel" === elem.type || "url" === elem.type || "password" === elem.type) || "textarea" === nodeName || "true" === elem.contentEditable);
	}
	var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode, activeElement = null, activeElementInst = null, lastSelection = null, mouseDown = !1;
	function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
		var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : 9 === nativeEventTarget.nodeType ? nativeEventTarget : nativeEventTarget.ownerDocument;
		mouseDown || null == activeElement || activeElement !== getActiveElement(doc) || (doc = activeElement, "selectionStart" in doc && hasSelectionCapabilities(doc) ? doc = {
			start: doc.selectionStart,
			end: doc.selectionEnd
		} : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
			anchorNode: doc.anchorNode,
			anchorOffset: doc.anchorOffset,
			focusNode: doc.focusNode,
			focusOffset: doc.focusOffset
		}), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent("onSelect", "select", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
			event: nativeEvent,
			listeners: doc
		}), nativeEvent.target = activeElement)));
	}
	function makePrefixMap(styleProp, eventName) {
		var prefixes = {};
		prefixes[styleProp.toLowerCase()] = eventName.toLowerCase();
		prefixes["Webkit" + styleProp] = "webkit" + eventName;
		prefixes["Moz" + styleProp] = "moz" + eventName;
		return prefixes;
	}
	var vendorPrefixes = {
		animationend: makePrefixMap("Animation", "AnimationEnd"),
		animationiteration: makePrefixMap("Animation", "AnimationIteration"),
		animationstart: makePrefixMap("Animation", "AnimationStart"),
		transitionrun: makePrefixMap("Transition", "TransitionRun"),
		transitionstart: makePrefixMap("Transition", "TransitionStart"),
		transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
		transitionend: makePrefixMap("Transition", "TransitionEnd")
	}, prefixedEventNames = {}, style = {};
	canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
	function getVendorPrefixedEventName(eventName) {
		if (prefixedEventNames[eventName]) return prefixedEventNames[eventName];
		if (!vendorPrefixes[eventName]) return eventName;
		var prefixMap = vendorPrefixes[eventName], styleProp;
		for (styleProp in prefixMap) if (prefixMap.hasOwnProperty(styleProp) && styleProp in style) return prefixedEventNames[eventName] = prefixMap[styleProp];
		return eventName;
	}
	var ANIMATION_END = getVendorPrefixedEventName("animationend"), ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration"), ANIMATION_START = getVendorPrefixedEventName("animationstart"), TRANSITION_RUN = getVendorPrefixedEventName("transitionrun"), TRANSITION_START = getVendorPrefixedEventName("transitionstart"), TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel"), TRANSITION_END = getVendorPrefixedEventName("transitionend"), topLevelEventsToReactNames = /* @__PURE__ */ new Map(), simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	simpleEventPluginEvents.push("scrollEnd");
	function registerSimpleEvent(domEventName, reactName) {
		topLevelEventsToReactNames.set(domEventName, reactName);
		registerTwoPhaseEvent(reactName, [domEventName]);
	}
	var globalClientIdCounter$1 = 0;
	function getViewTransitionName(props, instance) {
		if (null != props.name && "auto" !== props.name) return props.name;
		if (null !== instance.autoName) return instance.autoName;
		props = pendingEffectsRoot.identifierPrefix;
		var globalClientId = globalClientIdCounter$1++;
		props = "_" + props + "t_" + globalClientId.toString(32) + "_";
		return instance.autoName = props;
	}
	function getClassNameByType(classByType) {
		if (null == classByType || "string" === typeof classByType) return classByType;
		var className = null, activeTypes = pendingTransitionTypes;
		if (null !== activeTypes) for (var i = 0; i < activeTypes.length; i++) {
			var match = classByType[activeTypes[i]];
			if (null != match) {
				if ("none" === match) return "none";
				className = null == className ? match : className + (" " + match);
			}
		}
		return null == className ? classByType.default : className;
	}
	function getViewTransitionClassName(defaultClass, eventClass) {
		defaultClass = getClassNameByType(defaultClass);
		eventClass = getClassNameByType(eventClass);
		return null == eventClass ? "auto" === defaultClass ? null : defaultClass : "auto" === eventClass ? null : eventClass;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	}, concurrentQueues = [], concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = 0;
	function finishQueueingConcurrentUpdates() {
		for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0; i < endIndex;) {
			var fiber = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var queue = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var update = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var lane = concurrentQueues[i];
			concurrentQueues[i++] = null;
			if (null !== queue && null !== update) {
				var pending = queue.pending;
				null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
				queue.pending = update;
			}
			0 !== lane && markUpdateLaneFromFiberToRoot(fiber, update, lane);
		}
	}
	function enqueueUpdate$1(fiber, queue, update, lane) {
		concurrentQueues[concurrentQueuesIndex++] = fiber;
		concurrentQueues[concurrentQueuesIndex++] = queue;
		concurrentQueues[concurrentQueuesIndex++] = update;
		concurrentQueues[concurrentQueuesIndex++] = lane;
		concurrentlyUpdatedLanes |= lane;
		fiber.lanes |= lane;
		fiber = fiber.alternate;
		null !== fiber && (fiber.lanes |= lane);
	}
	function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
		enqueueUpdate$1(fiber, queue, update, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function enqueueConcurrentRenderForLane(fiber, lane) {
		enqueueUpdate$1(fiber, null, null, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
		sourceFiber.lanes |= lane;
		var alternate = sourceFiber.alternate;
		null !== alternate && (alternate.lanes |= lane);
		for (var isHidden = !1, parent = sourceFiber.return; null !== parent;) parent.childLanes |= lane, alternate = parent.alternate, null !== alternate && (alternate.childLanes |= lane), 22 === parent.tag && (sourceFiber = parent.stateNode, null === sourceFiber || sourceFiber._visibility & 1 || (isHidden = !0)), sourceFiber = parent, parent = parent.return;
		return 3 === sourceFiber.tag ? (parent = sourceFiber.stateNode, isHidden && null !== update && (isHidden = 31 - clz32(lane), sourceFiber = parent.hiddenUpdates, alternate = sourceFiber[isHidden], null === alternate ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent) : null;
	}
	function getRootForUpdatedFiber(sourceFiber) {
		if (50 < nestedUpdateCount) throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage(185));
		for (var parent = sourceFiber.return; null !== parent;) sourceFiber = parent, parent = sourceFiber.return;
		return 3 === sourceFiber.tag ? sourceFiber.stateNode : null;
	}
	var emptyContextObject = {};
	function FiberNode(tag, pendingProps, key, mode) {
		this.tag = tag;
		this.key = key;
		this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
		this.index = 0;
		this.refCleanup = this.ref = null;
		this.pendingProps = pendingProps;
		this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
		this.mode = mode;
		this.subtreeFlags = this.flags = 0;
		this.deletions = null;
		this.childLanes = this.lanes = 0;
		this.alternate = null;
	}
	function createFiberImplClass(tag, pendingProps, key, mode) {
		return new FiberNode(tag, pendingProps, key, mode);
	}
	function shouldConstruct(Component) {
		Component = Component.prototype;
		return !(!Component || !Component.isReactComponent);
	}
	function createWorkInProgress(current, pendingProps) {
		var workInProgress = current.alternate;
		null === workInProgress ? (workInProgress = createFiberImplClass(current.tag, pendingProps, current.key, current.mode), workInProgress.elementType = current.elementType, workInProgress.type = current.type, workInProgress.stateNode = current.stateNode, workInProgress.alternate = current, current.alternate = workInProgress) : (workInProgress.pendingProps = pendingProps, workInProgress.type = current.type, workInProgress.flags = 0, workInProgress.subtreeFlags = 0, workInProgress.deletions = null);
		workInProgress.flags = current.flags & 0x47f00000;
		workInProgress.childLanes = current.childLanes;
		workInProgress.lanes = current.lanes;
		workInProgress.child = current.child;
		workInProgress.memoizedProps = current.memoizedProps;
		workInProgress.memoizedState = current.memoizedState;
		workInProgress.updateQueue = current.updateQueue;
		pendingProps = current.dependencies;
		workInProgress.dependencies = null === pendingProps ? null : {
			lanes: pendingProps.lanes,
			firstContext: pendingProps.firstContext
		};
		workInProgress.sibling = current.sibling;
		workInProgress.index = current.index;
		workInProgress.ref = current.ref;
		workInProgress.refCleanup = current.refCleanup;
		return workInProgress;
	}
	function resetWorkInProgress(workInProgress, renderLanes) {
		workInProgress.flags &= 0x47f00002;
		var current = workInProgress.alternate;
		null === current ? (workInProgress.childLanes = 0, workInProgress.lanes = renderLanes, workInProgress.child = null, workInProgress.subtreeFlags = 0, workInProgress.memoizedProps = null, workInProgress.memoizedState = null, workInProgress.updateQueue = null, workInProgress.dependencies = null, workInProgress.stateNode = null) : (workInProgress.childLanes = current.childLanes, workInProgress.lanes = current.lanes, workInProgress.child = current.child, workInProgress.subtreeFlags = 0, workInProgress.deletions = null, workInProgress.memoizedProps = current.memoizedProps, workInProgress.memoizedState = current.memoizedState, workInProgress.updateQueue = current.updateQueue, workInProgress.type = current.type, renderLanes = current.dependencies, workInProgress.dependencies = null === renderLanes ? null : {
			lanes: renderLanes.lanes,
			firstContext: renderLanes.firstContext
		});
		return workInProgress;
	}
	function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
		var fiberTag = 0;
		owner = type;
		if ("function" === typeof owner) shouldConstruct(owner) && (fiberTag = 1);
		else if ("string" === typeof owner) fiberTag = isHostHoistableType(type, pendingProps, contextStackCursor.current) ? 26 : "html" === type || "head" === type || "body" === type ? 27 : 5;
		else a: switch (owner) {
			case REACT_ACTIVITY_TYPE: return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
			case REACT_FRAGMENT_TYPE: return createFiberFromFragment(pendingProps.children, mode, lanes, key);
			case REACT_STRICT_MODE_TYPE:
				fiberTag = 8;
				mode |= 24;
				break;
			case REACT_PROFILER_TYPE: return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
			case REACT_SUSPENSE_TYPE: return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
			case REACT_SUSPENSE_LIST_TYPE: return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
			case REACT_LEGACY_HIDDEN_TYPE:
			case REACT_VIEW_TRANSITION_TYPE: return type = mode | 32, type = createFiberImplClass(30, pendingProps, key, type), type.elementType = REACT_VIEW_TRANSITION_TYPE, type.lanes = lanes, type.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, type;
			default:
				if ("object" === typeof owner && null !== owner) switch (owner.$$typeof) {
					case REACT_CONTEXT_TYPE:
						fiberTag = 10;
						break a;
					case REACT_CONSUMER_TYPE:
						fiberTag = 9;
						break a;
					case REACT_FORWARD_REF_TYPE:
						fiberTag = 11;
						break a;
					case REACT_MEMO_TYPE:
						fiberTag = 14;
						break a;
					case REACT_LAZY_TYPE:
						fiberTag = 16;
						owner = null;
						break a;
				}
				fiberTag = 29;
				pendingProps = Error(formatProdErrorMessage(130, null === type ? "null" : typeof type, ""));
				owner = null;
		}
		key = createFiberImplClass(fiberTag, pendingProps, key, mode);
		key.elementType = type;
		key.type = owner;
		key.lanes = lanes;
		return key;
	}
	function createFiberFromFragment(elements, mode, lanes, key) {
		elements = createFiberImplClass(7, elements, key, mode);
		elements.lanes = lanes;
		return elements;
	}
	function createFiberFromText(content, mode, lanes) {
		content = createFiberImplClass(6, content, null, mode);
		content.lanes = lanes;
		return content;
	}
	function createFiberFromDehydratedFragment(dehydratedNode) {
		var fiber = createFiberImplClass(18, null, null, 0);
		fiber.stateNode = dehydratedNode;
		return fiber;
	}
	function createFiberFromPortal(portal, mode, lanes) {
		mode = createFiberImplClass(4, null !== portal.children ? portal.children : [], portal.key, mode);
		mode.lanes = lanes;
		mode.stateNode = {
			containerInfo: portal.containerInfo,
			pendingChildren: null,
			implementation: portal.implementation
		};
		return mode;
	}
	var CapturedStacks = /* @__PURE__ */ new WeakMap();
	function createCapturedValueAtFiber(value, source) {
		if ("object" === typeof value && null !== value) {
			var existing = CapturedStacks.get(value);
			if (void 0 !== existing) return existing;
			source = {
				value,
				source,
				stack: getStackByFiberInDevAndProd(source)
			};
			CapturedStacks.set(value, source);
			return source;
		}
		return {
			value,
			source,
			stack: getStackByFiberInDevAndProd(source)
		};
	}
	var forkStack = [], forkStackIndex = 0, treeForkProvider = null, treeForkCount = 0, idStack = [], idStackIndex = 0, treeContextProvider = null, treeContextId = 1, treeContextOverflow = "";
	function pushTreeFork(workInProgress, totalChildren) {
		forkStack[forkStackIndex++] = treeForkCount;
		forkStack[forkStackIndex++] = treeForkProvider;
		treeForkProvider = workInProgress;
		treeForkCount = totalChildren;
	}
	function pushTreeId(workInProgress, totalChildren, index) {
		idStack[idStackIndex++] = treeContextId;
		idStack[idStackIndex++] = treeContextOverflow;
		idStack[idStackIndex++] = treeContextProvider;
		treeContextProvider = workInProgress;
		var baseIdWithLeadingBit = treeContextId;
		workInProgress = treeContextOverflow;
		var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
		baseIdWithLeadingBit &= ~(1 << baseLength);
		index += 1;
		var length = 32 - clz32(totalChildren) + baseLength;
		if (30 < length) {
			var numberOfOverflowBits = baseLength - baseLength % 5;
			length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
			baseIdWithLeadingBit >>= numberOfOverflowBits;
			baseLength -= numberOfOverflowBits;
			treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index << baseLength | baseIdWithLeadingBit;
			treeContextOverflow = length + workInProgress;
		} else treeContextId = 1 << length | index << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress;
	}
	function pushMaterializedTreeId(workInProgress) {
		null !== workInProgress.return && (pushTreeFork(workInProgress, 1), pushTreeId(workInProgress, 1, 0));
	}
	function popTreeContext(workInProgress) {
		for (; workInProgress === treeForkProvider;) treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
		for (; workInProgress === treeContextProvider;) treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
	}
	function restoreSuspendedTreeContext(workInProgress, suspendedContext) {
		idStack[idStackIndex++] = treeContextId;
		idStack[idStackIndex++] = treeContextOverflow;
		idStack[idStackIndex++] = treeContextProvider;
		treeContextId = suspendedContext.id;
		treeContextOverflow = suspendedContext.overflow;
		treeContextProvider = workInProgress;
	}
	var hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = !1, hydrationErrors = null, rootOrSingletonContext = !1, HydrationMismatchException = Error(formatProdErrorMessage(519));
	function throwOnHydrationMismatch(fiber) {
		queueHydrationError(createCapturedValueAtFiber(Error(formatProdErrorMessage(418, 1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML", "")), fiber));
		throw HydrationMismatchException;
	}
	function prepareToHydrateHostInstance(fiber) {
		var instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
		instance[internalInstanceKey] = fiber;
		instance[internalPropsKey] = props;
		switch (type) {
			case "dialog":
				listenToNonDelegatedEvent("cancel", instance);
				listenToNonDelegatedEvent("close", instance);
				break;
			case "iframe":
			case "object":
			case "embed":
				listenToNonDelegatedEvent("load", instance);
				break;
			case "video":
			case "audio":
				for (type = 0; type < mediaEventTypes.length; type++) listenToNonDelegatedEvent(mediaEventTypes[type], instance);
				break;
			case "source":
				listenToNonDelegatedEvent("error", instance);
				break;
			case "img":
			case "image":
			case "link":
				listenToNonDelegatedEvent("error", instance);
				listenToNonDelegatedEvent("load", instance);
				break;
			case "details":
				listenToNonDelegatedEvent("toggle", instance);
				break;
			case "input":
				listenToNonDelegatedEvent("invalid", instance);
				initInput(instance, props.value, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name, !0);
				break;
			case "select":
				listenToNonDelegatedEvent("invalid", instance);
				break;
			case "textarea": listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children);
		}
		type = props.children;
		"string" !== typeof type && "number" !== typeof type && "bigint" !== typeof type || instance.textContent === "" + type || !0 === props.suppressHydrationWarning || checkForUnmatchedText(instance.textContent, type) ? (null != props.popover && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), null != props.onScroll && listenToNonDelegatedEvent("scroll", instance), null != props.onScrollEnd && listenToNonDelegatedEvent("scrollend", instance), null != props.onClick && (instance.onclick = noop$1), instance = !0) : instance = !1;
		instance || throwOnHydrationMismatch(fiber, !0);
	}
	function popToNextHostParent(fiber) {
		for (hydrationParentFiber = fiber.return; hydrationParentFiber;) switch (hydrationParentFiber.tag) {
			case 5:
			case 31:
			case 13:
				rootOrSingletonContext = !1;
				return;
			case 27:
			case 3:
				rootOrSingletonContext = !0;
				return;
			default: hydrationParentFiber = hydrationParentFiber.return;
		}
	}
	function popHydrationState(fiber) {
		if (fiber !== hydrationParentFiber) return !1;
		if (!isHydrating) return popToNextHostParent(fiber), isHydrating = !0, !1;
		var tag = fiber.tag, JSCompiler_temp;
		if (JSCompiler_temp = 3 !== tag && 27 !== tag) {
			if (JSCompiler_temp = 5 === tag) JSCompiler_temp = fiber.type, JSCompiler_temp = !("form" !== JSCompiler_temp && "button" !== JSCompiler_temp) || shouldSetTextContent(fiber.type, fiber.memoizedProps);
			JSCompiler_temp = !JSCompiler_temp;
		}
		JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber);
		popToNextHostParent(fiber);
		if (13 === tag) {
			fiber = fiber.memoizedState;
			fiber = null !== fiber ? fiber.dehydrated : null;
			if (!fiber) throw Error(formatProdErrorMessage(317));
			nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
		} else if (31 === tag) {
			fiber = fiber.memoizedState;
			fiber = null !== fiber ? fiber.dehydrated : null;
			if (!fiber) throw Error(formatProdErrorMessage(317));
			nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
		} else 27 === tag ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
		return !0;
	}
	function resetHydrationState() {
		nextHydratableInstance = hydrationParentFiber = null;
		isHydrating = !1;
	}
	function upgradeHydrationErrorsToRecoverable() {
		var queuedErrors = hydrationErrors;
		null !== queuedErrors && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, queuedErrors), hydrationErrors = null);
		return queuedErrors;
	}
	function queueHydrationError(error) {
		null === hydrationErrors ? hydrationErrors = [error] : hydrationErrors.push(error);
	}
	var valueCursor = createCursor(null), currentlyRenderingFiber$1 = null, lastContextDependency = null;
	function pushProvider(providerFiber, context, nextValue) {
		push(valueCursor, context._currentValue);
		context._currentValue = nextValue;
	}
	function popProvider(context) {
		context._currentValue = valueCursor.current;
		pop(valueCursor);
	}
	function scheduleContextWorkOnParentPath(parent, renderLanes, propagationRoot) {
		for (; null !== parent;) {
			var alternate = parent.alternate;
			(parent.childLanes & renderLanes) !== renderLanes ? (parent.childLanes |= renderLanes, null !== alternate && (alternate.childLanes |= renderLanes)) : null !== alternate && (alternate.childLanes & renderLanes) !== renderLanes && (alternate.childLanes |= renderLanes);
			if (parent === propagationRoot) break;
			parent = parent.return;
		}
	}
	function propagateContextChanges(workInProgress, contexts, renderLanes, forcePropagateEntireTree) {
		var fiber = workInProgress.child;
		null !== fiber && (fiber.return = workInProgress);
		for (; null !== fiber;) {
			var list = fiber.dependencies;
			if (null !== list) {
				var nextFiber = fiber.child;
				list = list.firstContext;
				a: for (; null !== list;) {
					var dependency = list;
					list = fiber;
					for (var i = 0; i < contexts.length; i++) if (dependency.context === contexts[i]) {
						list.lanes |= renderLanes;
						dependency = list.alternate;
						null !== dependency && (dependency.lanes |= renderLanes);
						scheduleContextWorkOnParentPath(list.return, renderLanes, workInProgress);
						forcePropagateEntireTree || (nextFiber = null);
						break a;
					}
					list = dependency.next;
				}
			} else if (18 === fiber.tag) {
				nextFiber = fiber.return;
				if (null === nextFiber) throw Error(formatProdErrorMessage(341));
				nextFiber.lanes |= renderLanes;
				list = nextFiber.alternate;
				null !== list && (list.lanes |= renderLanes);
				scheduleContextWorkOnParentPath(nextFiber, renderLanes, workInProgress);
				nextFiber = null;
			} else 13 === fiber.tag && null !== fiber.memoizedState && null === fiber.memoizedState.dehydrated ? (fiber.lanes |= renderLanes, nextFiber = fiber.alternate, null !== nextFiber && (nextFiber.lanes |= renderLanes), scheduleContextWorkOnParentPath(fiber.return, renderLanes, workInProgress), nextFiber = fiber.child, nextFiber = null !== nextFiber ? nextFiber.sibling : null) : nextFiber = fiber.child;
			if (null !== nextFiber) nextFiber.return = fiber;
			else for (nextFiber = fiber; null !== nextFiber;) {
				if (nextFiber === workInProgress) {
					nextFiber = null;
					break;
				}
				fiber = nextFiber.sibling;
				if (null !== fiber) {
					fiber.return = nextFiber.return;
					nextFiber = fiber;
					break;
				}
				nextFiber = nextFiber.return;
			}
			fiber = nextFiber;
		}
	}
	function propagateParentContextChanges(current, workInProgress, renderLanes, forcePropagateEntireTree) {
		current = null;
		for (var parent = workInProgress, isInsidePropagationBailout = !1; null !== parent;) {
			if (!isInsidePropagationBailout) {
				if (0 !== (parent.flags & 524288)) isInsidePropagationBailout = !0;
				else if (0 !== (parent.flags & 262144)) break;
			}
			if (10 === parent.tag) {
				var currentParent = parent.alternate;
				if (null === currentParent) throw Error(formatProdErrorMessage(387));
				currentParent = currentParent.memoizedProps;
				if (null !== currentParent) {
					var context = parent.type;
					objectIs(parent.pendingProps.value, currentParent.value) || (null !== current ? current.push(context) : current = [context]);
				}
			} else if (parent === hostTransitionProviderCursor.current) {
				currentParent = parent.alternate;
				if (null === currentParent) throw Error(formatProdErrorMessage(387));
				currentParent.memoizedState.memoizedState !== parent.memoizedState.memoizedState && (null !== current ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
			}
			parent = parent.return;
		}
		null !== current && propagateContextChanges(workInProgress, current, renderLanes, forcePropagateEntireTree);
		workInProgress.flags |= 262144;
		return null !== current;
	}
	function checkIfContextChanged(currentDependencies) {
		for (currentDependencies = currentDependencies.firstContext; null !== currentDependencies;) {
			if (!objectIs(currentDependencies.context._currentValue, currentDependencies.memoizedValue)) return !0;
			currentDependencies = currentDependencies.next;
		}
		return !1;
	}
	function prepareToReadContext(workInProgress) {
		currentlyRenderingFiber$1 = workInProgress;
		lastContextDependency = null;
		workInProgress = workInProgress.dependencies;
		null !== workInProgress && (workInProgress.firstContext = null);
	}
	function readContext(context) {
		return readContextForConsumer(currentlyRenderingFiber$1, context);
	}
	function readContextDuringReconciliation(consumer, context) {
		null === currentlyRenderingFiber$1 && prepareToReadContext(consumer);
		return readContextForConsumer(consumer, context);
	}
	function readContextForConsumer(consumer, context) {
		var value = context._currentValue;
		context = {
			context,
			memoizedValue: value,
			next: null
		};
		if (null === lastContextDependency) {
			if (null === consumer) throw Error(formatProdErrorMessage(308));
			lastContextDependency = context;
			consumer.dependencies = {
				lanes: 0,
				firstContext: context
			};
			consumer.flags |= 524288;
		} else lastContextDependency = lastContextDependency.next = context;
		return value;
	}
	var AbortControllerLocal = "undefined" !== typeof AbortController ? AbortController : function() {
		var listeners = [], signal = this.signal = {
			aborted: !1,
			addEventListener: function(type, listener) {
				listeners.push(listener);
			}
		};
		this.abort = function() {
			signal.aborted = !0;
			listeners.forEach(function(listener) {
				return listener();
			});
		};
	}, scheduleCallback$2 = Scheduler.unstable_scheduleCallback, NormalPriority = Scheduler.unstable_NormalPriority, CacheContext = {
		$$typeof: REACT_CONTEXT_TYPE,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function createCache() {
		return {
			controller: new AbortControllerLocal(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function releaseCache(cache) {
		cache.refCount--;
		0 === cache.refCount && scheduleCallback$2(NormalPriority, function() {
			cache.controller.abort();
		});
	}
	function queueTransitionTypes(root, transitionTypes) {
		if (0 !== (root.pendingLanes & 4194048)) {
			var queued = root.transitionTypes;
			null === queued && (queued = root.transitionTypes = []);
			for (root = 0; root < transitionTypes.length; root++) {
				var transitionType = transitionTypes[root];
				-1 === queued.indexOf(transitionType) && queued.push(transitionType);
			}
		}
	}
	var entangledTransitionTypes = null;
	function claimQueuedTransitionTypes(root) {
		var claimed = root.transitionTypes;
		root.transitionTypes = null;
		return claimed;
	}
	var currentEntangledListeners = null, currentEntangledPendingCount = 0, currentEntangledLane = 0, currentEntangledActionThenable = null;
	function entangleAsyncAction(transition, thenable) {
		if (null === currentEntangledListeners) {
			var entangledListeners = currentEntangledListeners = [];
			currentEntangledPendingCount = 0;
			currentEntangledLane = requestTransitionLane();
			currentEntangledActionThenable = {
				status: "pending",
				value: void 0,
				then: function(resolve) {
					entangledListeners.push(resolve);
				}
			};
		}
		currentEntangledPendingCount++;
		thenable.then(pingEngtangledActionScope, pingEngtangledActionScope);
		return thenable;
	}
	function pingEngtangledActionScope() {
		if (0 === --currentEntangledPendingCount && (entangledTransitionTypes = null, null !== currentEntangledListeners)) {
			null !== currentEntangledActionThenable && (currentEntangledActionThenable.status = "fulfilled");
			var listeners = currentEntangledListeners;
			currentEntangledListeners = null;
			currentEntangledLane = 0;
			currentEntangledActionThenable = null;
			for (var i = 0; i < listeners.length; i++) (0, listeners[i])();
		}
	}
	function chainThenableValue(thenable, result) {
		var listeners = [], thenableWithOverride = {
			status: "pending",
			value: null,
			reason: null,
			then: function(resolve) {
				listeners.push(resolve);
			}
		};
		thenable.then(function() {
			thenableWithOverride.status = "fulfilled";
			thenableWithOverride.value = result;
			for (var i = 0; i < listeners.length; i++) (0, listeners[i])(result);
		}, function(error) {
			thenableWithOverride.status = "rejected";
			thenableWithOverride.reason = error;
			for (error = 0; error < listeners.length; error++) (0, listeners[error])(void 0);
		});
		return thenableWithOverride;
	}
	var prevOnStartTransitionFinish = ReactSharedInternals.S;
	ReactSharedInternals.S = function(transition, returnValue) {
		globalMostRecentTransitionTime = now();
		"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && entangleAsyncAction(transition, returnValue);
		if (null !== entangledTransitionTypes) for (var root$28 = firstScheduledRoot; null !== root$28;) queueTransitionTypes(root$28, entangledTransitionTypes), root$28 = root$28.next;
		root$28 = transition.types;
		if (null !== root$28) {
			for (var root$29 = firstScheduledRoot; null !== root$29;) queueTransitionTypes(root$29, root$28), root$29 = root$29.next;
			if (0 !== currentEntangledLane) {
				root$29 = entangledTransitionTypes;
				null === root$29 && (root$29 = entangledTransitionTypes = []);
				for (var i = 0; i < root$28.length; i++) {
					var transitionType = root$28[i];
					-1 === root$29.indexOf(transitionType) && root$29.push(transitionType);
				}
			}
		}
		null !== prevOnStartTransitionFinish && prevOnStartTransitionFinish(transition, returnValue);
	};
	var resumedCache = createCursor(null);
	function peekCacheFromPool() {
		var cacheResumedFromPreviousRender = resumedCache.current;
		return null !== cacheResumedFromPreviousRender ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
	}
	function pushTransition(offscreenWorkInProgress, prevCachePool) {
		null === prevCachePool ? push(resumedCache, resumedCache.current) : push(resumedCache, prevCachePool.pool);
	}
	function getSuspendedCache() {
		var cacheFromPool = peekCacheFromPool();
		return null === cacheFromPool ? null : {
			parent: CacheContext._currentValue,
			pool: cacheFromPool
		};
	}
	var SuspenseException = Error(formatProdErrorMessage(460)), SuspenseyCommitException = Error(formatProdErrorMessage(474)), SuspenseActionException = Error(formatProdErrorMessage(542)), noopSuspenseyCommitThenable = { then: function() {} };
	function isThenableResolved(thenable) {
		thenable = thenable.status;
		return "fulfilled" === thenable || "rejected" === thenable;
	}
	function trackUsedThenable(thenableState, thenable, index) {
		index = thenableState[index];
		void 0 === index ? thenableState.push(thenable) : index !== thenable && (thenable.then(noop$1, noop$1), thenable = index);
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected":
				thenableState = thenable.reason;
				checkIfUseWrappedInAsyncCatch(thenableState);
				if (void 0 === thenableState && !("reason" in thenable)) throw Error(formatProdErrorMessage(600));
				throw thenableState;
			default:
				if ("string" === typeof thenable.status) thenable.then(noop$1, noop$1);
				else {
					thenableState = workInProgressRoot;
					if (null !== thenableState && 100 < thenableState.shellSuspendCounter) throw Error(formatProdErrorMessage(482));
					thenableState = thenable;
					thenableState.status = "pending";
					thenableState.then(function(fulfilledValue) {
						if ("pending" === thenable.status) {
							var fulfilledThenable = thenable;
							fulfilledThenable.status = "fulfilled";
							fulfilledThenable.value = fulfilledValue;
						}
					}, function(error) {
						if ("pending" === thenable.status) {
							var rejectedThenable = thenable;
							rejectedThenable.status = "rejected";
							rejectedThenable.reason = error;
						}
					});
				}
				switch (thenable.status) {
					case "fulfilled": return thenable.value;
					case "rejected": throw thenableState = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState), thenableState;
				}
				suspendedThenable = thenable;
				throw SuspenseException;
		}
	}
	function resolveLazy(lazyType) {
		try {
			return (0, lazyType._init)(lazyType._payload);
		} catch (x) {
			if (null !== x && "object" === typeof x && "function" === typeof x.then) throw suspendedThenable = x, SuspenseException;
			throw x;
		}
	}
	var suspendedThenable = null;
	function getSuspendedThenable() {
		if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
		var thenable = suspendedThenable;
		suspendedThenable = null;
		return thenable;
	}
	function checkIfUseWrappedInAsyncCatch(rejectedReason) {
		if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException) throw Error(formatProdErrorMessage(483));
	}
	var thenableState$1 = null, thenableIndexCounter$1 = 0;
	function unwrapThenable(thenable) {
		var index = thenableIndexCounter$1;
		thenableIndexCounter$1 += 1;
		null === thenableState$1 && (thenableState$1 = []);
		return trackUsedThenable(thenableState$1, thenable, index);
	}
	function coerceRef(workInProgress, element) {
		element = element.props.ref;
		workInProgress.ref = void 0 !== element ? element : null;
	}
	function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
		if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE) throw Error(formatProdErrorMessage(525));
		returnFiber = Object.prototype.toString.call(newChild);
		throw Error(formatProdErrorMessage(31, "[object Object]" === returnFiber ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber));
	}
	function createChildReconciler(shouldTrackSideEffects) {
		function deleteChild(returnFiber, childToDelete) {
			if (shouldTrackSideEffects) {
				var deletions = returnFiber.deletions;
				null === deletions ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
			}
		}
		function deleteRemainingChildren(returnFiber, currentFirstChild) {
			if (!shouldTrackSideEffects) return null;
			for (; null !== currentFirstChild;) deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
			return null;
		}
		function mapRemainingChildren(currentFirstChild) {
			for (var existingChildren = /* @__PURE__ */ new Map(); null !== currentFirstChild;) null === currentFirstChild.key ? existingChildren.set(currentFirstChild.index, currentFirstChild) : existingChildren.set(currentFirstChild.key, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
			return existingChildren;
		}
		function useFiber(fiber, pendingProps) {
			fiber = createWorkInProgress(fiber, pendingProps);
			fiber.index = 0;
			fiber.sibling = null;
			return fiber;
		}
		function placeChild(newFiber, lastPlacedIndex, newIndex) {
			newFiber.index = newIndex;
			if (!shouldTrackSideEffects) return newFiber.flags |= 1048576, lastPlacedIndex;
			newIndex = newFiber.alternate;
			if (null !== newIndex) return newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 2, lastPlacedIndex) : newIndex;
			newFiber.flags |= 0x8000002;
			return lastPlacedIndex;
		}
		function placeSingleChild(newFiber) {
			shouldTrackSideEffects && null === newFiber.alternate && (newFiber.flags |= 0x8000002);
			return newFiber;
		}
		function updateTextNode(returnFiber, current, textContent, lanes) {
			if (null === current || 6 !== current.tag) return current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current;
			current = useFiber(current, textContent);
			current.return = returnFiber;
			return current;
		}
		function updateElement(returnFiber, current, element, lanes) {
			var elementType = element.type;
			if (elementType === REACT_FRAGMENT_TYPE) return returnFiber = updateFragment(returnFiber, current, element.props.children, lanes, element.key), coerceRef(returnFiber, element), returnFiber;
			if (null !== current && (current.elementType === elementType || "object" === typeof elementType && null !== elementType && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type)) return current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current;
			current = createFiberFromTypeAndProps(element.type, element.key, element.props, null, returnFiber.mode, lanes);
			coerceRef(current, element);
			current.return = returnFiber;
			return current;
		}
		function updatePortal(returnFiber, current, portal, lanes) {
			if (null === current || 4 !== current.tag || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation) return current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current;
			current = useFiber(current, portal.children || []);
			current.return = returnFiber;
			return current;
		}
		function updateFragment(returnFiber, current, fragment, lanes, key) {
			if (null === current || 7 !== current.tag) return current = createFiberFromFragment(fragment, returnFiber.mode, lanes, key), current.return = returnFiber, current;
			current = useFiber(current, fragment);
			current.return = returnFiber;
			return current;
		}
		function createChild(returnFiber, newChild, lanes) {
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return newChild = createFiberFromText("" + newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
					case REACT_PORTAL_TYPE: return newChild = createFiberFromPortal(newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), createChild(returnFiber, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return newChild = createFiberFromFragment(newChild, returnFiber.mode, lanes, null), newChild.return = returnFiber, newChild;
				if ("function" === typeof newChild.then) return createChild(returnFiber, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return createChild(returnFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function updateSlot(returnFiber, oldFiber, newChild, lanes) {
			var key = null !== oldFiber ? oldFiber.key : null;
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return null !== key ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
					case REACT_PORTAL_TYPE: return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), updateSlot(returnFiber, oldFiber, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return null !== key ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
				if ("function" === typeof newChild.then) return updateSlot(returnFiber, oldFiber, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return updateSlot(returnFiber, oldFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return existingChildren = existingChildren.get(null === newChild.key ? newIdx : newChild.key) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
					case REACT_PORTAL_TYPE: return existingChildren = existingChildren.get(null === newChild.key ? newIdx : newChild.key) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
				if ("function" === typeof newChild.then) return updateFromMap(existingChildren, returnFiber, newIdx, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return updateFromMap(existingChildren, returnFiber, newIdx, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
			for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null; null !== oldFiber && newIdx < newChildren.length; newIdx++) {
				oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
				var newFiber = updateSlot(returnFiber, oldFiber, newChildren[newIdx], lanes);
				if (null === newFiber) {
					null === oldFiber && (oldFiber = nextOldFiber);
					break;
				}
				shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
				currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
				null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
				previousNewFiber = newFiber;
				oldFiber = nextOldFiber;
			}
			if (newIdx === newChildren.length) return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
			if (null === oldFiber) {
				for (; newIdx < newChildren.length; newIdx++) oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), null !== oldFiber && (currentFirstChild = placeChild(oldFiber, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
				isHydrating && pushTreeFork(returnFiber, newIdx);
				return resultingFirstChild;
			}
			for (oldFiber = mapRemainingChildren(oldFiber); newIdx < newChildren.length; newIdx++) nextOldFiber = updateFromMap(oldFiber, returnFiber, newIdx, newChildren[newIdx], lanes), null !== nextOldFiber && (shouldTrackSideEffects && (newFiber = nextOldFiber.alternate, null !== newFiber && oldFiber.delete(null === newFiber.key ? newIdx : newFiber.key)), currentFirstChild = placeChild(nextOldFiber, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
			shouldTrackSideEffects && oldFiber.forEach(function(child) {
				return deleteChild(returnFiber, child);
			});
			isHydrating && pushTreeFork(returnFiber, newIdx);
			return resultingFirstChild;
		}
		function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
			if (null == newChildren) throw Error(formatProdErrorMessage(151));
			for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next(); null !== oldFiber && !step.done; newIdx++, step = newChildren.next()) {
				oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
				var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
				if (null === newFiber) {
					null === oldFiber && (oldFiber = nextOldFiber);
					break;
				}
				shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
				currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
				null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
				previousNewFiber = newFiber;
				oldFiber = nextOldFiber;
			}
			if (step.done) return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
			if (null === oldFiber) {
				for (; !step.done; newIdx++, step = newChildren.next()) step = createChild(returnFiber, step.value, lanes), null !== step && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
				isHydrating && pushTreeFork(returnFiber, newIdx);
				return resultingFirstChild;
			}
			for (oldFiber = mapRemainingChildren(oldFiber); !step.done; newIdx++, step = newChildren.next()) step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), null !== step && (shouldTrackSideEffects && (nextOldFiber = step.alternate, null !== nextOldFiber && oldFiber.delete(null === nextOldFiber.key ? newIdx : nextOldFiber.key)), currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
			shouldTrackSideEffects && oldFiber.forEach(function(child) {
				return deleteChild(returnFiber, child);
			});
			isHydrating && pushTreeFork(returnFiber, newIdx);
			return resultingFirstChild;
		}
		function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
			"object" === typeof newChild && null !== newChild && newChild.type === REACT_FRAGMENT_TYPE && null === newChild.key && void 0 === newChild.props.ref && (newChild = newChild.props.children);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE:
						a: {
							for (var key = newChild.key; null !== currentFirstChild;) {
								if (currentFirstChild.key === key) {
									key = newChild.type;
									if (key === REACT_FRAGMENT_TYPE) {
										if (7 === currentFirstChild.tag) {
											deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
											lanes = useFiber(currentFirstChild, newChild.props.children);
											coerceRef(lanes, newChild);
											lanes.return = returnFiber;
											returnFiber = lanes;
											break a;
										}
									} else if (currentFirstChild.elementType === key || "object" === typeof key && null !== key && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
										deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
										lanes = useFiber(currentFirstChild, newChild.props);
										coerceRef(lanes, newChild);
										lanes.return = returnFiber;
										returnFiber = lanes;
										break a;
									}
									deleteRemainingChildren(returnFiber, currentFirstChild);
									break;
								} else deleteChild(returnFiber, currentFirstChild);
								currentFirstChild = currentFirstChild.sibling;
							}
							newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(newChild.props.children, returnFiber.mode, lanes, newChild.key), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
						}
						return placeSingleChild(returnFiber);
					case REACT_PORTAL_TYPE:
						a: {
							for (key = newChild.key; null !== currentFirstChild;) {
								if (currentFirstChild.key === key) if (4 === currentFirstChild.tag && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
									deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
									lanes = useFiber(currentFirstChild, newChild.children || []);
									lanes.return = returnFiber;
									returnFiber = lanes;
									break a;
								} else {
									deleteRemainingChildren(returnFiber, currentFirstChild);
									break;
								}
								else deleteChild(returnFiber, currentFirstChild);
								currentFirstChild = currentFirstChild.sibling;
							}
							lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes);
							lanes.return = returnFiber;
							returnFiber = lanes;
						}
						return placeSingleChild(returnFiber);
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
				}
				if (isArrayImpl(newChild)) return reconcileChildrenArray(returnFiber, currentFirstChild, newChild, lanes);
				if (getIteratorFn(newChild)) {
					key = getIteratorFn(newChild);
					if ("function" !== typeof key) throw Error(formatProdErrorMessage(150));
					newChild = key.call(newChild);
					return reconcileChildrenIterator(returnFiber, currentFirstChild, newChild, lanes);
				}
				if ("function" === typeof newChild.then) return reconcileChildFibersImpl(returnFiber, currentFirstChild, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return reconcileChildFibersImpl(returnFiber, currentFirstChild, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return "string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild ? (newChild = "" + newChild, null !== currentFirstChild && 6 === currentFirstChild.tag ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
		}
		return function(returnFiber, currentFirstChild, newChild, lanes) {
			try {
				thenableIndexCounter$1 = 0;
				var firstChildFiber = reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
				thenableState$1 = null;
				return firstChildFiber;
			} catch (x) {
				if (x === SuspenseException || x === SuspenseActionException) throw x;
				var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
				fiber.lanes = lanes;
				fiber.return = returnFiber;
				return fiber;
			}
		};
	}
	var reconcileChildFibers = createChildReconciler(!0), mountChildFibers = createChildReconciler(!1), hasForceUpdate = !1;
	function initializeUpdateQueue(fiber) {
		fiber.updateQueue = {
			baseState: fiber.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function cloneUpdateQueue(current, workInProgress) {
		current = current.updateQueue;
		workInProgress.updateQueue === current && (workInProgress.updateQueue = {
			baseState: current.baseState,
			firstBaseUpdate: current.firstBaseUpdate,
			lastBaseUpdate: current.lastBaseUpdate,
			shared: current.shared,
			callbacks: null
		});
	}
	function createUpdate(lane) {
		return {
			lane,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function enqueueUpdate(fiber, update, lane) {
		var updateQueue = fiber.updateQueue;
		if (null === updateQueue) return null;
		updateQueue = updateQueue.shared;
		if (0 !== (executionContext & 2)) {
			var pending = updateQueue.pending;
			null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
			updateQueue.pending = update;
			update = getRootForUpdatedFiber(fiber);
			markUpdateLaneFromFiberToRoot(fiber, null, lane);
			return update;
		}
		enqueueUpdate$1(fiber, updateQueue, update, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function entangleTransitions(root, fiber, lane) {
		fiber = fiber.updateQueue;
		if (null !== fiber && (fiber = fiber.shared, 0 !== (lane & 4194048))) {
			var queueLanes = fiber.lanes;
			queueLanes &= root.pendingLanes;
			lane |= queueLanes;
			fiber.lanes = lane;
			markRootEntangled(root, lane);
		}
	}
	function enqueueCapturedUpdate(workInProgress, capturedUpdate) {
		var queue = workInProgress.updateQueue, current = workInProgress.alternate;
		if (null !== current && (current = current.updateQueue, queue === current)) {
			var newFirst = null, newLast = null;
			queue = queue.firstBaseUpdate;
			if (null !== queue) {
				do {
					var clone = {
						lane: queue.lane,
						tag: queue.tag,
						payload: queue.payload,
						callback: null,
						next: null
					};
					null === newLast ? newFirst = newLast = clone : newLast = newLast.next = clone;
					queue = queue.next;
				} while (null !== queue);
				null === newLast ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
			} else newFirst = newLast = capturedUpdate;
			queue = {
				baseState: current.baseState,
				firstBaseUpdate: newFirst,
				lastBaseUpdate: newLast,
				shared: current.shared,
				callbacks: current.callbacks
			};
			workInProgress.updateQueue = queue;
			return;
		}
		workInProgress = queue.lastBaseUpdate;
		null === workInProgress ? queue.firstBaseUpdate = capturedUpdate : workInProgress.next = capturedUpdate;
		queue.lastBaseUpdate = capturedUpdate;
	}
	var didReadFromEntangledAsyncAction = !1;
	function suspendIfUpdateReadFromEntangledAsyncAction() {
		if (didReadFromEntangledAsyncAction) {
			var entangledActionThenable = currentEntangledActionThenable;
			if (null !== entangledActionThenable) throw entangledActionThenable;
		}
	}
	function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes) {
		didReadFromEntangledAsyncAction = !1;
		var queue = workInProgress$jscomp$0.updateQueue;
		hasForceUpdate = !1;
		var firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
		if (null !== pendingQueue) {
			queue.shared.pending = null;
			var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
			lastPendingUpdate.next = null;
			null === lastBaseUpdate ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate;
			lastBaseUpdate = lastPendingUpdate;
			var current = workInProgress$jscomp$0.alternate;
			null !== current && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (null === pendingQueue ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
		}
		if (null !== firstBaseUpdate) {
			var newState = queue.baseState;
			lastBaseUpdate = 0;
			current = firstPendingUpdate = lastPendingUpdate = null;
			pendingQueue = firstBaseUpdate;
			do {
				var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
				if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
					0 !== updateLane && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = !0);
					null !== current && (current = current.next = {
						lane: 0,
						tag: pendingQueue.tag,
						payload: pendingQueue.payload,
						callback: null,
						next: null
					});
					a: {
						var workInProgress = workInProgress$jscomp$0, update = pendingQueue;
						updateLane = props;
						var instance = instance$jscomp$0;
						switch (update.tag) {
							case 1:
								workInProgress = update.payload;
								if ("function" === typeof workInProgress) {
									newState = workInProgress.call(instance, newState, updateLane);
									break a;
								}
								newState = workInProgress;
								break a;
							case 3: workInProgress.flags = workInProgress.flags & -65537 | 128;
							case 0:
								workInProgress = update.payload;
								updateLane = "function" === typeof workInProgress ? workInProgress.call(instance, newState, updateLane) : workInProgress;
								if (null === updateLane || void 0 === updateLane) break a;
								newState = assign({}, newState, updateLane);
								break a;
							case 2: hasForceUpdate = !0;
						}
					}
					updateLane = pendingQueue.callback;
					null !== updateLane && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, null === isHiddenUpdate ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
				} else isHiddenUpdate = {
					lane: updateLane,
					tag: pendingQueue.tag,
					payload: pendingQueue.payload,
					callback: pendingQueue.callback,
					next: null
				}, null === current ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
				pendingQueue = pendingQueue.next;
				if (null === pendingQueue) if (pendingQueue = queue.shared.pending, null === pendingQueue) break;
				else isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
			} while (1);
			null === current && (lastPendingUpdate = newState);
			queue.baseState = lastPendingUpdate;
			queue.firstBaseUpdate = firstPendingUpdate;
			queue.lastBaseUpdate = current;
			null === firstBaseUpdate && (queue.shared.lanes = 0);
			workInProgressRootSkippedLanes |= lastBaseUpdate;
			workInProgress$jscomp$0.lanes = lastBaseUpdate;
			workInProgress$jscomp$0.memoizedState = newState;
		}
	}
	function callCallback(callback, context) {
		if ("function" !== typeof callback) throw Error(formatProdErrorMessage(191, callback));
		callback.call(context);
	}
	function commitCallbacks(updateQueue, context) {
		var callbacks = updateQueue.callbacks;
		if (null !== callbacks) for (updateQueue.callbacks = null, updateQueue = 0; updateQueue < callbacks.length; updateQueue++) callCallback(callbacks[updateQueue], context);
	}
	var currentTreeHiddenStackCursor = createCursor(null), prevEntangledRenderLanesCursor = createCursor(0);
	function pushHiddenContext(fiber, context) {
		fiber = entangledRenderLanes;
		push(prevEntangledRenderLanesCursor, fiber);
		push(currentTreeHiddenStackCursor, context);
		entangledRenderLanes = fiber | context.baseLanes;
	}
	function reuseHiddenContextOnStack() {
		push(prevEntangledRenderLanesCursor, entangledRenderLanes);
		push(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
	}
	function popHiddenContext() {
		entangledRenderLanes = prevEntangledRenderLanesCursor.current;
		pop(currentTreeHiddenStackCursor);
		pop(prevEntangledRenderLanesCursor);
	}
	var suspenseHandlerStackCursor = createCursor(null), shellBoundary = null;
	function pushPrimaryTreeSuspenseHandler(handler) {
		var current = handler.alternate;
		push(suspenseStackCursor, suspenseStackCursor.current & 1);
		push(suspenseHandlerStackCursor, handler);
		null === shellBoundary && (null === current || null !== currentTreeHiddenStackCursor.current ? shellBoundary = handler : null !== current.memoizedState && (shellBoundary = handler));
	}
	function pushDehydratedActivitySuspenseHandler(fiber) {
		push(suspenseStackCursor, suspenseStackCursor.current);
		push(suspenseHandlerStackCursor, fiber);
		null === shellBoundary && (shellBoundary = fiber);
	}
	function pushOffscreenSuspenseHandler(fiber) {
		22 === fiber.tag ? (push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), null === shellBoundary && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack();
	}
	function reuseSuspenseHandlerOnStack() {
		push(suspenseStackCursor, suspenseStackCursor.current);
		push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
	}
	function popSuspenseHandler(fiber) {
		pop(suspenseHandlerStackCursor);
		shellBoundary === fiber && (shellBoundary = null);
		pop(suspenseStackCursor);
	}
	var suspenseStackCursor = createCursor(0);
	function pushSuspenseListContext(fiber, newContext) {
		push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
		push(suspenseStackCursor, newContext);
	}
	function popSuspenseListContext(fiber) {
		pop(suspenseStackCursor);
		pop(suspenseHandlerStackCursor);
		shellBoundary === fiber && (shellBoundary = null);
	}
	function findFirstSuspended(row) {
		for (var node = row; null !== node;) {
			if (13 === node.tag) {
				var state = node.memoizedState;
				if (null !== state && (state = state.dehydrated, null === state || isSuspenseInstancePending(state) || isSuspenseInstanceFallback(state))) return node;
			} else if (19 === node.tag && "independent" !== node.memoizedProps.revealOrder) {
				if (0 !== (node.flags & 128)) return node;
			} else if (null !== node.child) {
				node.child.return = node;
				node = node.child;
				continue;
			}
			if (node === row) break;
			for (; null === node.sibling;) {
				if (null === node.return || node.return === row) return null;
				node = node.return;
			}
			node.sibling.return = node.return;
			node = node.sibling;
		}
		return null;
	}
	var renderLanes = 0, currentlyRenderingFiber = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = !1, didScheduleRenderPhaseUpdateDuringThisPass = !1, shouldDoubleInvokeUserFnsInHooksDEV = !1, localIdCounter = 0, thenableIndexCounter = 0, thenableState = null, globalClientIdCounter = 0;
	function throwInvalidHookError() {
		throw Error(formatProdErrorMessage(321));
	}
	function areHookInputsEqual(nextDeps, prevDeps) {
		if (null === prevDeps) return !1;
		for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++) if (!objectIs(nextDeps[i], prevDeps[i])) return !1;
		return !0;
	}
	function renderWithHooks(current, workInProgress, Component, props, secondArg, nextRenderLanes) {
		renderLanes = nextRenderLanes;
		currentlyRenderingFiber = workInProgress;
		workInProgress.memoizedState = null;
		workInProgress.updateQueue = null;
		workInProgress.lanes = 0;
		ReactSharedInternals.H = null === current || null === current.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
		shouldDoubleInvokeUserFnsInHooksDEV = !1;
		nextRenderLanes = Component(props, secondArg);
		shouldDoubleInvokeUserFnsInHooksDEV = !1;
		didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(workInProgress, Component, props, secondArg));
		finishRenderingHooks(current);
		return nextRenderLanes;
	}
	function finishRenderingHooks(current) {
		ReactSharedInternals.H = ContextOnlyDispatcher;
		var didRenderTooFewHooks = null !== currentHook && null !== currentHook.next;
		renderLanes = 0;
		workInProgressHook = currentHook = currentlyRenderingFiber = null;
		didScheduleRenderPhaseUpdate = !1;
		thenableIndexCounter = 0;
		thenableState = null;
		if (didRenderTooFewHooks) throw Error(formatProdErrorMessage(300));
		null === current || didReceiveUpdate || (current = current.dependencies, null !== current && checkIfContextChanged(current) && (didReceiveUpdate = !0));
	}
	function renderWithHooksAgain(workInProgress, Component, props, secondArg) {
		currentlyRenderingFiber = workInProgress;
		var numberOfReRenders = 0;
		do {
			didScheduleRenderPhaseUpdateDuringThisPass && (thenableState = null);
			thenableIndexCounter = 0;
			didScheduleRenderPhaseUpdateDuringThisPass = !1;
			if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
			numberOfReRenders += 1;
			workInProgressHook = currentHook = null;
			if (null != workInProgress.updateQueue) {
				var children = workInProgress.updateQueue;
				children.lastEffect = null;
				children.events = null;
				children.stores = null;
				null != children.memoCache && (children.memoCache.index = 0);
			}
			ReactSharedInternals.H = HooksDispatcherOnRerender;
			children = Component(props, secondArg);
		} while (didScheduleRenderPhaseUpdateDuringThisPass);
		return children;
	}
	function TransitionAwareHostComponent() {
		var dispatcher = ReactSharedInternals.H, maybeThenable = dispatcher.useState()[0];
		maybeThenable = "function" === typeof maybeThenable.then ? useThenable(maybeThenable) : maybeThenable;
		dispatcher = dispatcher.useState()[0];
		(null !== currentHook ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024);
		return maybeThenable;
	}
	function checkDidRenderIdHook() {
		var didRenderIdHook = 0 !== localIdCounter;
		localIdCounter = 0;
		return didRenderIdHook;
	}
	function bailoutHooks(current, workInProgress, lanes) {
		workInProgress.updateQueue = current.updateQueue;
		workInProgress.flags &= -2053;
		current.lanes &= ~lanes;
	}
	function resetHooksOnUnwind(workInProgress) {
		if (didScheduleRenderPhaseUpdate) {
			for (workInProgress = workInProgress.memoizedState; null !== workInProgress;) {
				var queue = workInProgress.queue;
				null !== queue && (queue.pending = null);
				workInProgress = workInProgress.next;
			}
			didScheduleRenderPhaseUpdate = !1;
		}
		renderLanes = 0;
		workInProgressHook = currentHook = currentlyRenderingFiber = null;
		didScheduleRenderPhaseUpdateDuringThisPass = !1;
		thenableIndexCounter = localIdCounter = 0;
		thenableState = null;
	}
	function mountWorkInProgressHook() {
		var hook = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook;
		return workInProgressHook;
	}
	function updateWorkInProgressHook() {
		if (null === currentHook) {
			var nextCurrentHook = currentlyRenderingFiber.alternate;
			nextCurrentHook = null !== nextCurrentHook ? nextCurrentHook.memoizedState : null;
		} else nextCurrentHook = currentHook.next;
		var nextWorkInProgressHook = null === workInProgressHook ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
		if (null !== nextWorkInProgressHook) workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
		else {
			if (null === nextCurrentHook) {
				if (null === currentlyRenderingFiber.alternate) throw Error(formatProdErrorMessage(467));
				throw Error(formatProdErrorMessage(310));
			}
			currentHook = nextCurrentHook;
			nextCurrentHook = {
				memoizedState: currentHook.memoizedState,
				baseState: currentHook.baseState,
				baseQueue: currentHook.baseQueue,
				queue: currentHook.queue,
				next: null
			};
			null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
		}
		return workInProgressHook;
	}
	function createFunctionComponentUpdateQueue() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function useThenable(thenable) {
		var index = thenableIndexCounter;
		thenableIndexCounter += 1;
		null === thenableState && (thenableState = []);
		thenable = trackUsedThenable(thenableState, thenable, index);
		index = currentlyRenderingFiber;
		null === (null === workInProgressHook ? index.memoizedState : workInProgressHook.next) && (index = index.alternate, ReactSharedInternals.H = null === index || null === index.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate);
		return thenable;
	}
	function use(usable) {
		if (null !== usable && "object" === typeof usable) {
			if ("function" === typeof usable.then) return useThenable(usable);
			if (usable.$$typeof === REACT_RECOVERABLE_TYPE) return;
			if (usable.$$typeof === REACT_CONTEXT_TYPE) return readContext(usable);
		}
		throw Error(formatProdErrorMessage(438, String(usable)));
	}
	function useMemoCache(size) {
		var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
		null !== updateQueue && (memoCache = updateQueue.memoCache);
		if (null == memoCache) {
			var current = currentlyRenderingFiber.alternate;
			null !== current && (current = current.updateQueue, null !== current && (current = current.memoCache, null != current && (memoCache = {
				data: current.data.map(function(array) {
					return array.slice();
				}),
				index: 0
			})));
		}
		memoCache ??= {
			data: [],
			index: 0
		};
		null === updateQueue && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue);
		updateQueue.memoCache = memoCache;
		updateQueue = memoCache.data[memoCache.index];
		if (void 0 === updateQueue) for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0; current < size; current++) updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
		memoCache.index++;
		return updateQueue;
	}
	function basicStateReducer(state, action) {
		return "function" === typeof action ? action(state) : action;
	}
	function updateReducer(reducer) {
		return updateReducerImpl(updateWorkInProgressHook(), currentHook, reducer);
	}
	function updateReducerImpl(hook, current, reducer) {
		var queue = hook.queue;
		if (null === queue) throw Error(formatProdErrorMessage(311));
		queue.lastRenderedReducer = reducer;
		var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
		if (null !== pendingQueue) {
			if (null !== baseQueue) {
				var baseFirst = baseQueue.next;
				baseQueue.next = pendingQueue.next;
				pendingQueue.next = baseFirst;
			}
			current.baseQueue = baseQueue = pendingQueue;
			queue.pending = null;
		}
		pendingQueue = hook.baseState;
		if (null === baseQueue) hook.memoizedState = pendingQueue;
		else {
			current = baseQueue.next;
			var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$64 = !1;
			do {
				var updateLane = update.lane & -536870913;
				if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
					var revertLane = update.revertLane;
					if (0 === revertLane) null !== newBaseQueueLast && (newBaseQueueLast = newBaseQueueLast.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: update.action,
						hasEagerState: update.hasEagerState,
						eagerState: update.eagerState,
						next: null
					}), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = !0);
					else if ((renderLanes & revertLane) === revertLane) {
						update = update.next;
						revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = !0);
						continue;
					} else updateLane = {
						lane: 0,
						revertLane: update.revertLane,
						gesture: null,
						action: update.action,
						hasEagerState: update.hasEagerState,
						eagerState: update.eagerState,
						next: null
					}, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
					updateLane = update.action;
					shouldDoubleInvokeUserFnsInHooksDEV && reducer(pendingQueue, updateLane);
					pendingQueue = update.hasEagerState ? update.eagerState : reducer(pendingQueue, updateLane);
				} else revertLane = {
					lane: updateLane,
					revertLane: update.revertLane,
					gesture: update.gesture,
					action: update.action,
					hasEagerState: update.hasEagerState,
					eagerState: update.eagerState,
					next: null
				}, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
				update = update.next;
			} while (null !== update && update !== current);
			null === newBaseQueueLast ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst;
			if (!objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = !0, didReadFromEntangledAsyncAction$64 && (reducer = currentEntangledActionThenable, null !== reducer))) throw reducer;
			hook.memoizedState = pendingQueue;
			hook.baseState = baseFirst;
			hook.baseQueue = newBaseQueueLast;
			queue.lastRenderedState = pendingQueue;
		}
		null === baseQueue && (queue.lanes = 0);
		return [hook.memoizedState, queue.dispatch];
	}
	function rerenderReducer(reducer) {
		var hook = updateWorkInProgressHook(), queue = hook.queue;
		if (null === queue) throw Error(formatProdErrorMessage(311));
		queue.lastRenderedReducer = reducer;
		var dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
		if (null !== lastRenderPhaseUpdate) {
			queue.pending = null;
			var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
			do
				newState = reducer(newState, update.action), update = update.next;
			while (update !== lastRenderPhaseUpdate);
			objectIs(newState, hook.memoizedState) || (didReceiveUpdate = !0);
			hook.memoizedState = newState;
			null === hook.baseQueue && (hook.baseState = newState);
			queue.lastRenderedState = newState;
		}
		return [newState, dispatch];
	}
	function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
		var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
		if (isHydrating$jscomp$0) {
			if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
			getServerSnapshot = getServerSnapshot();
		} else getServerSnapshot = getSnapshot();
		var snapshotChanged = !objectIs((currentHook || hook).memoizedState, getServerSnapshot);
		snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = !0);
		hook = hook.queue;
		updateEffect(subscribeToStore.bind(null, fiber, hook, subscribe), [subscribe]);
		subscribe = hook.getSnapshot !== getSnapshot || snapshotChanged || null !== workInProgressHook && 0 !== (workInProgressHook.memoizedState.tag & 1);
		pushSimpleEffect(subscribe ? 9 : 8, { destroy: void 0 }, updateStoreInstance.bind(null, fiber, hook, getServerSnapshot, getSnapshot), null);
		if (subscribe) {
			fiber.flags |= 2048;
			if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
			isHydrating$jscomp$0 || 0 !== (renderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
		}
		return getServerSnapshot;
	}
	function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
		fiber.flags |= 16384;
		fiber = {
			getSnapshot,
			value: renderedSnapshot
		};
		getSnapshot = currentlyRenderingFiber.updateQueue;
		null === getSnapshot ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, null === renderedSnapshot ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
	}
	function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
		inst.value = nextSnapshot;
		inst.getSnapshot = getSnapshot;
		checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
	}
	function subscribeToStore(fiber, inst, subscribe) {
		return subscribe(function() {
			checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
		});
	}
	function checkIfSnapshotChanged(inst) {
		var latestGetSnapshot = inst.getSnapshot;
		inst = inst.value;
		try {
			var nextValue = latestGetSnapshot();
			return !objectIs(inst, nextValue);
		} catch (error) {
			return !0;
		}
	}
	function forceStoreRerender(fiber) {
		var root = enqueueConcurrentRenderForLane(fiber, 2);
		null !== root && scheduleUpdateOnFiber(root, fiber, 2);
	}
	function mountStateImpl(initialState) {
		var hook = mountWorkInProgressHook();
		if ("function" === typeof initialState) {
			var initialStateInitializer = initialState;
			initialState = initialStateInitializer();
			if (shouldDoubleInvokeUserFnsInHooksDEV) {
				setIsStrictModeForDevtools(!0);
				try {
					initialStateInitializer();
				} finally {
					setIsStrictModeForDevtools(!1);
				}
			}
		}
		hook.memoizedState = hook.baseState = initialState;
		hook.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: basicStateReducer,
			lastRenderedState: initialState
		};
		return hook;
	}
	function updateOptimisticImpl(hook, current, passthrough, reducer) {
		hook.baseState = passthrough;
		return updateReducerImpl(hook, currentHook, "function" === typeof reducer ? reducer : basicStateReducer);
	}
	function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
		if (isRenderPhaseUpdate(fiber)) throw Error(formatProdErrorMessage(485));
		fiber = actionQueue.action;
		if (null !== fiber) {
			var actionNode = {
				payload,
				action: fiber,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(listener) {
					actionNode.listeners.push(listener);
				}
			};
			null !== ReactSharedInternals.T ? setPendingState(!0) : actionNode.isTransition = !1;
			setState(actionNode);
			setPendingState = actionQueue.pending;
			null === setPendingState ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
		}
	}
	function runActionStateAction(actionQueue, node) {
		var action = node.action, payload = node.payload, prevState = actionQueue.state;
		if (node.isTransition) {
			var prevTransition = ReactSharedInternals.T, currentTransition = {};
			currentTransition.types = null !== prevTransition ? prevTransition.types : null;
			ReactSharedInternals.T = currentTransition;
			try {
				var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals.S;
				null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
				handleActionReturnValue(actionQueue, node, returnValue);
			} catch (error) {
				onActionError(actionQueue, node, error);
			} finally {
				null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
			}
		} else try {
			prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
		} catch (error$70) {
			onActionError(actionQueue, node, error$70);
		}
	}
	function handleActionReturnValue(actionQueue, node, returnValue) {
		null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then ? returnValue.then(function(nextState) {
			onActionSuccess(actionQueue, node, nextState);
		}, function(error) {
			return onActionError(actionQueue, node, error);
		}) : onActionSuccess(actionQueue, node, returnValue);
	}
	function onActionSuccess(actionQueue, actionNode, nextState) {
		actionNode.status = "fulfilled";
		actionNode.value = nextState;
		notifyActionListeners(actionNode);
		actionQueue.state = nextState;
		actionNode = actionQueue.pending;
		null !== actionNode && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
	}
	function onActionError(actionQueue, actionNode, error) {
		var last = actionQueue.pending;
		actionQueue.pending = null;
		if (null !== last) {
			last = last.next;
			do
				actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
			while (actionNode !== last);
		}
		actionQueue.action = null;
	}
	function notifyActionListeners(actionNode) {
		actionNode = actionNode.listeners;
		for (var i = 0; i < actionNode.length; i++) (0, actionNode[i])();
	}
	function actionStateReducer(oldState, newState) {
		return newState;
	}
	function mountActionState(action, initialStateProp) {
		if (isHydrating) {
			var ssrFormState = workInProgressRoot.formState;
			if (null !== ssrFormState) {
				a: {
					var JSCompiler_inline_result = currentlyRenderingFiber;
					if (isHydrating) {
						if (nextHydratableInstance) {
							b: {
								var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance;
								for (var inRootOrSingleton = rootOrSingletonContext; 8 !== JSCompiler_inline_result$jscomp$0.nodeType;) {
									if (!inRootOrSingleton) {
										JSCompiler_inline_result$jscomp$0 = null;
										break b;
									}
									JSCompiler_inline_result$jscomp$0 = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
									if (null === JSCompiler_inline_result$jscomp$0) {
										JSCompiler_inline_result$jscomp$0 = null;
										break b;
									}
								}
								inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data;
								JSCompiler_inline_result$jscomp$0 = "F!" === inRootOrSingleton || "F" === inRootOrSingleton ? JSCompiler_inline_result$jscomp$0 : null;
							}
							if (JSCompiler_inline_result$jscomp$0) {
								nextHydratableInstance = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
								JSCompiler_inline_result = "F!" === JSCompiler_inline_result$jscomp$0.data;
								break a;
							}
						}
						throwOnHydrationMismatch(JSCompiler_inline_result);
					}
					JSCompiler_inline_result = !1;
				}
				JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
			}
		}
		ssrFormState = mountWorkInProgressHook();
		ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp;
		JSCompiler_inline_result = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: actionStateReducer,
			lastRenderedState: initialStateProp
		};
		ssrFormState.queue = JSCompiler_inline_result;
		ssrFormState = dispatchSetState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result);
		JSCompiler_inline_result.dispatch = ssrFormState;
		JSCompiler_inline_result = mountStateImpl(!1);
		inRootOrSingleton = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, !1, JSCompiler_inline_result.queue);
		JSCompiler_inline_result = mountWorkInProgressHook();
		JSCompiler_inline_result$jscomp$0 = {
			state: initialStateProp,
			dispatch: null,
			action,
			pending: null
		};
		JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0;
		ssrFormState = dispatchActionState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result$jscomp$0, inRootOrSingleton, ssrFormState);
		JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState;
		JSCompiler_inline_result.memoizedState = action;
		return [
			initialStateProp,
			ssrFormState,
			!1
		];
	}
	function updateActionState(action) {
		return updateActionStateImpl(updateWorkInProgressHook(), currentHook, action);
	}
	function updateActionStateImpl(stateHook, currentStateHook, action) {
		currentStateHook = updateReducerImpl(stateHook, currentStateHook, actionStateReducer)[0];
		stateHook = updateReducer(basicStateReducer)[0];
		if ("object" === typeof currentStateHook && null !== currentStateHook && "function" === typeof currentStateHook.then) try {
			var state = useThenable(currentStateHook);
		} catch (x) {
			if (x === SuspenseException) throw SuspenseActionException;
			throw x;
		}
		else state = currentStateHook;
		currentStateHook = updateWorkInProgressHook();
		var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
		action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(9, { destroy: void 0 }, actionStateActionEffect.bind(null, actionQueue, action), null));
		return [
			state,
			dispatch,
			stateHook
		];
	}
	function actionStateActionEffect(actionQueue, action) {
		actionQueue.action = action;
	}
	function rerenderActionState(action) {
		var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
		if (null !== currentStateHook) return updateActionStateImpl(stateHook, currentStateHook, action);
		updateWorkInProgressHook();
		stateHook = stateHook.memoizedState;
		currentStateHook = updateWorkInProgressHook();
		var dispatch = currentStateHook.queue.dispatch;
		currentStateHook.memoizedState = action;
		return [
			stateHook,
			dispatch,
			!1
		];
	}
	function pushSimpleEffect(tag, inst, create, deps) {
		tag = {
			tag,
			create,
			deps,
			inst,
			next: null
		};
		inst = currentlyRenderingFiber.updateQueue;
		null === inst && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst);
		create = inst.lastEffect;
		null === create ? inst.lastEffect = tag.next = tag : (deps = create.next, create.next = tag, tag.next = deps, inst.lastEffect = tag);
		return tag;
	}
	function updateRef() {
		return updateWorkInProgressHook().memoizedState;
	}
	function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
		var hook = mountWorkInProgressHook();
		currentlyRenderingFiber.flags |= fiberFlags;
		hook.memoizedState = pushSimpleEffect(1 | hookFlags, { destroy: void 0 }, create, void 0 === deps ? null : deps);
	}
	function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var inst = hook.memoizedState.inst;
		null !== currentHook && null !== deps && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(1 | hookFlags, inst, create, deps));
	}
	function mountEffect(create, deps) {
		mountEffectImpl(8390656, 8, create, deps);
	}
	function updateEffect(create, deps) {
		updateEffectImpl(2048, 8, create, deps);
	}
	function useEffectEventImpl(payload) {
		currentlyRenderingFiber.flags |= 4;
		var componentUpdateQueue = currentlyRenderingFiber.updateQueue;
		if (null === componentUpdateQueue) componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
		else {
			var events = componentUpdateQueue.events;
			null === events ? componentUpdateQueue.events = [payload] : events.push(payload);
		}
	}
	function updateEvent(callback) {
		var ref = updateWorkInProgressHook().memoizedState;
		useEffectEventImpl({
			ref,
			nextImpl: callback
		});
		return function() {
			if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
			return ref.impl.apply(void 0, arguments);
		};
	}
	function updateInsertionEffect(create, deps) {
		return updateEffectImpl(4, 2, create, deps);
	}
	function updateLayoutEffect(create, deps) {
		return updateEffectImpl(4, 4, create, deps);
	}
	function imperativeHandleEffect(create, ref) {
		if ("function" === typeof ref) {
			create = create();
			var refCleanup = ref(create);
			return function() {
				"function" === typeof refCleanup ? refCleanup() : ref(null);
			};
		}
		if (null !== ref && void 0 !== ref) return create = create(), ref.current = create, function() {
			ref.current = null;
		};
	}
	function updateImperativeHandle(ref, create, deps) {
		deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
		updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
	}
	function mountDebugValue() {}
	function updateCallback(callback, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var prevState = hook.memoizedState;
		if (null !== deps && areHookInputsEqual(deps, prevState[1])) return prevState[0];
		hook.memoizedState = [callback, deps];
		return callback;
	}
	function updateMemo(nextCreate, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var prevState = hook.memoizedState;
		if (null !== deps && areHookInputsEqual(deps, prevState[1])) return prevState[0];
		prevState = nextCreate();
		if (shouldDoubleInvokeUserFnsInHooksDEV) {
			setIsStrictModeForDevtools(!0);
			try {
				nextCreate();
			} finally {
				setIsStrictModeForDevtools(!1);
			}
		}
		hook.memoizedState = [prevState, deps];
		return prevState;
	}
	function mountDeferredValueImpl(hook, value, initialValue) {
		if (void 0 === initialValue || 0 !== (renderLanes & 0x40000000) && 0 === (workInProgressRootRenderLanes & 261930)) return hook.memoizedState = value;
		hook.memoizedState = initialValue;
		hook = requestDeferredLane();
		currentlyRenderingFiber.lanes |= hook;
		workInProgressRootSkippedLanes |= hook;
		return initialValue;
	}
	function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
		if (objectIs(value, prevValue)) return value;
		if (null !== currentTreeHiddenStackCursor.current) return hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = !0), hook;
		if (0 === (renderLanes & 106) || 0 !== (renderLanes & 0x40000000) && 0 === (workInProgressRootRenderLanes & 261930)) return didReceiveUpdate = !0, hook.memoizedState = value;
		hook = requestDeferredLane();
		currentlyRenderingFiber.lanes |= hook;
		workInProgressRootSkippedLanes |= hook;
		return prevValue;
	}
	function startTransition(fiber, queue, pendingState, finishedState, callback) {
		var previousPriority = ReactDOMSharedInternals.p;
		ReactDOMSharedInternals.p = 0 !== previousPriority && 8 > previousPriority ? previousPriority : 8;
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		dispatchOptimisticSetState(fiber, !1, queue, pendingState);
		try {
			var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			if (null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then) dispatchSetStateInternal(fiber, queue, chainThenableValue(returnValue, finishedState), requestUpdateLane(fiber));
			else dispatchSetStateInternal(fiber, queue, finishedState, requestUpdateLane(fiber));
		} catch (error) {
			dispatchSetStateInternal(fiber, queue, {
				then: function() {},
				status: "rejected",
				reason: error
			}, requestUpdateLane());
		} finally {
			ReactDOMSharedInternals.p = previousPriority, null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function noop() {}
	function startHostTransition(formFiber, pendingState, action, formData) {
		if (5 !== formFiber.tag) throw Error(formatProdErrorMessage(476));
		startTransition(formFiber, ensureFormComponentIsStateful(formFiber).queue, pendingState, sharedNotPendingObject, null === action ? noop : function() {
			requestFormReset$1(formFiber);
			return action(formData);
		});
	}
	function ensureFormComponentIsStateful(formFiber) {
		var existingStateHook = formFiber.memoizedState;
		if (null !== existingStateHook) return existingStateHook;
		existingStateHook = {
			memoizedState: sharedNotPendingObject,
			baseState: sharedNotPendingObject,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: basicStateReducer,
				lastRenderedState: sharedNotPendingObject
			},
			next: null
		};
		var initialResetState = {};
		existingStateHook.next = {
			memoizedState: initialResetState,
			baseState: initialResetState,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: basicStateReducer,
				lastRenderedState: initialResetState
			},
			next: null
		};
		formFiber.memoizedState = existingStateHook;
		formFiber = formFiber.alternate;
		null !== formFiber && (formFiber.memoizedState = existingStateHook);
		return existingStateHook;
	}
	function requestFormReset$1(formFiber) {
		var stateHook = ensureFormComponentIsStateful(formFiber);
		null === stateHook.next && (stateHook = formFiber.alternate.memoizedState);
		dispatchSetStateInternal(formFiber, stateHook.next.queue, {}, requestUpdateLane());
	}
	function useHostTransitionStatus() {
		return readContext(HostTransitionContext);
	}
	function updateId() {
		return updateWorkInProgressHook().memoizedState;
	}
	function updateRefresh() {
		return updateWorkInProgressHook().memoizedState;
	}
	function refreshCache(fiber) {
		for (var provider = fiber.return; null !== provider;) {
			switch (provider.tag) {
				case 24:
				case 3:
					var lane = requestUpdateLane();
					fiber = createUpdate(lane);
					var root$73 = enqueueUpdate(provider, fiber, lane);
					null !== root$73 && (scheduleUpdateOnFiber(root$73, provider, lane), entangleTransitions(root$73, provider, lane));
					provider = { cache: createCache() };
					fiber.payload = provider;
					return;
			}
			provider = provider.return;
		}
	}
	function dispatchReducerAction(fiber, queue, action) {
		var lane = requestUpdateLane();
		action = {
			lane,
			revertLane: 0,
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), null !== action && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
	}
	function dispatchSetState(fiber, queue, action) {
		dispatchSetStateInternal(fiber, queue, action, requestUpdateLane());
	}
	function dispatchSetStateInternal(fiber, queue, action, lane) {
		var update = {
			lane,
			revertLane: 0,
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (isRenderPhaseUpdate(fiber)) enqueueRenderPhaseUpdate(queue, update);
		else {
			var alternate = fiber.alternate;
			if (0 === fiber.lanes && (null === alternate || 0 === alternate.lanes) && (alternate = queue.lastRenderedReducer, null !== alternate)) try {
				var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
				update.hasEagerState = !0;
				update.eagerState = eagerState;
				if (objectIs(eagerState, currentState)) return enqueueUpdate$1(fiber, queue, update, 0), null === workInProgressRoot && finishQueueingConcurrentUpdates(), !1;
			} catch (error) {}
			action = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
			if (null !== action) return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), !0;
		}
		return !1;
	}
	function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
		action = {
			lane: 2,
			revertLane: requestTransitionLane(),
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (isRenderPhaseUpdate(fiber)) {
			if (throwIfDuringRender) throw Error(formatProdErrorMessage(479));
		} else throwIfDuringRender = enqueueConcurrentHookUpdate(fiber, queue, action, 2), null !== throwIfDuringRender && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
	}
	function isRenderPhaseUpdate(fiber) {
		var alternate = fiber.alternate;
		return fiber === currentlyRenderingFiber || null !== alternate && alternate === currentlyRenderingFiber;
	}
	function enqueueRenderPhaseUpdate(queue, update) {
		didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = !0;
		var pending = queue.pending;
		null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
		queue.pending = update;
	}
	function entangleTransitionUpdate(root, queue, lane) {
		if (0 !== (lane & 4194048)) {
			var queueLanes = queue.lanes;
			queueLanes &= root.pendingLanes;
			lane |= queueLanes;
			queue.lanes = lane;
			markRootEntangled(root, lane);
		}
	}
	var ContextOnlyDispatcher = {
		readContext,
		use,
		useCallback: throwInvalidHookError,
		useContext: throwInvalidHookError,
		useEffect: throwInvalidHookError,
		useImperativeHandle: throwInvalidHookError,
		useLayoutEffect: throwInvalidHookError,
		useInsertionEffect: throwInvalidHookError,
		useMemo: throwInvalidHookError,
		useReducer: throwInvalidHookError,
		useRef: throwInvalidHookError,
		useState: throwInvalidHookError,
		useDebugValue: throwInvalidHookError,
		useDeferredValue: throwInvalidHookError,
		useTransition: throwInvalidHookError,
		useSyncExternalStore: throwInvalidHookError,
		useId: throwInvalidHookError,
		useHostTransitionStatus: throwInvalidHookError,
		useFormState: throwInvalidHookError,
		useActionState: throwInvalidHookError,
		useOptimistic: throwInvalidHookError,
		useMemoCache: throwInvalidHookError,
		useCacheRefresh: throwInvalidHookError,
		useEffectEvent: throwInvalidHookError
	}, HooksDispatcherOnMount = {
		readContext,
		use,
		useCallback: function(callback, deps) {
			mountWorkInProgressHook().memoizedState = [callback, void 0 === deps ? null : deps];
			return callback;
		},
		useContext: readContext,
		useEffect: mountEffect,
		useImperativeHandle: function(ref, create, deps) {
			deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
			mountEffectImpl(4194308, 4, imperativeHandleEffect.bind(null, create, ref), deps);
		},
		useLayoutEffect: function(create, deps) {
			return mountEffectImpl(4194308, 4, create, deps);
		},
		useInsertionEffect: function(create, deps) {
			mountEffectImpl(4, 2, create, deps);
		},
		useMemo: function(nextCreate, deps) {
			var hook = mountWorkInProgressHook();
			deps = void 0 === deps ? null : deps;
			var nextValue = nextCreate();
			if (shouldDoubleInvokeUserFnsInHooksDEV) {
				setIsStrictModeForDevtools(!0);
				try {
					nextCreate();
				} finally {
					setIsStrictModeForDevtools(!1);
				}
			}
			hook.memoizedState = [nextValue, deps];
			return nextValue;
		},
		useReducer: function(reducer, initialArg, init) {
			var hook = mountWorkInProgressHook();
			if (void 0 !== init) {
				var initialState = init(initialArg);
				if (shouldDoubleInvokeUserFnsInHooksDEV) {
					setIsStrictModeForDevtools(!0);
					try {
						init(initialArg);
					} finally {
						setIsStrictModeForDevtools(!1);
					}
				}
			} else initialState = initialArg;
			hook.memoizedState = hook.baseState = initialState;
			reducer = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: reducer,
				lastRenderedState: initialState
			};
			hook.queue = reducer;
			reducer = reducer.dispatch = dispatchReducerAction.bind(null, currentlyRenderingFiber, reducer);
			return [hook.memoizedState, reducer];
		},
		useRef: function(initialValue) {
			var hook = mountWorkInProgressHook();
			initialValue = { current: initialValue };
			return hook.memoizedState = initialValue;
		},
		useState: function(initialState) {
			initialState = mountStateImpl(initialState);
			var queue = initialState.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
			queue.dispatch = dispatch;
			return [initialState.memoizedState, dispatch];
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			return mountDeferredValueImpl(mountWorkInProgressHook(), value, initialValue);
		},
		useTransition: function() {
			var stateHook = mountStateImpl(!1);
			stateHook = startTransition.bind(null, currentlyRenderingFiber, stateHook.queue, !0, !1);
			mountWorkInProgressHook().memoizedState = stateHook;
			return [!1, stateHook];
		},
		useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
			var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
			if (isHydrating) {
				if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
				getServerSnapshot = getServerSnapshot();
			} else {
				getServerSnapshot = getSnapshot();
				if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
				0 !== (workInProgressRootRenderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
			}
			hook.memoizedState = getServerSnapshot;
			var inst = {
				value: getServerSnapshot,
				getSnapshot
			};
			hook.queue = inst;
			mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [subscribe]);
			fiber.flags |= 2048;
			pushSimpleEffect(9, { destroy: void 0 }, updateStoreInstance.bind(null, fiber, inst, getServerSnapshot, getSnapshot), null);
			return getServerSnapshot;
		},
		useId: function() {
			var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
			if (isHydrating) {
				var JSCompiler_inline_result = treeContextOverflow;
				var idWithLeadingBit = treeContextId;
				JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result;
				identifierPrefix = "_" + identifierPrefix + "R_" + JSCompiler_inline_result;
				JSCompiler_inline_result = localIdCounter++;
				0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32));
				identifierPrefix += "_";
			} else JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "_" + identifierPrefix + "r_" + JSCompiler_inline_result.toString(32) + "_";
			return hook.memoizedState = identifierPrefix;
		},
		useHostTransitionStatus,
		useFormState: mountActionState,
		useActionState: mountActionState,
		useOptimistic: function(passthrough) {
			var hook = mountWorkInProgressHook();
			hook.memoizedState = hook.baseState = passthrough;
			var queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			hook.queue = queue;
			hook = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, !0, queue);
			queue.dispatch = hook;
			return [passthrough, hook];
		},
		useMemoCache,
		useCacheRefresh: function() {
			return mountWorkInProgressHook().memoizedState = refreshCache.bind(null, currentlyRenderingFiber);
		},
		useEffectEvent: function(callback) {
			var hook = mountWorkInProgressHook(), ref = { impl: callback };
			hook.memoizedState = ref;
			return function() {
				if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
				return ref.impl.apply(void 0, arguments);
			};
		}
	}, HooksDispatcherOnUpdate = {
		readContext,
		use,
		useCallback: updateCallback,
		useContext: readContext,
		useEffect: updateEffect,
		useImperativeHandle: updateImperativeHandle,
		useInsertionEffect: updateInsertionEffect,
		useLayoutEffect: updateLayoutEffect,
		useMemo: updateMemo,
		useReducer: updateReducer,
		useRef: updateRef,
		useState: function() {
			return updateReducer(basicStateReducer);
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			return updateDeferredValueImpl(updateWorkInProgressHook(), currentHook.memoizedState, value, initialValue);
		},
		useTransition: function() {
			var booleanOrThenable = updateReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
			return ["boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable), start];
		},
		useSyncExternalStore: updateSyncExternalStore,
		useId: updateId,
		useHostTransitionStatus,
		useFormState: updateActionState,
		useActionState: updateActionState,
		useOptimistic: function(passthrough, reducer) {
			return updateOptimisticImpl(updateWorkInProgressHook(), currentHook, passthrough, reducer);
		},
		useMemoCache,
		useCacheRefresh: updateRefresh,
		useEffectEvent: updateEvent
	}, HooksDispatcherOnRerender = {
		readContext,
		use,
		useCallback: updateCallback,
		useContext: readContext,
		useEffect: updateEffect,
		useImperativeHandle: updateImperativeHandle,
		useInsertionEffect: updateInsertionEffect,
		useLayoutEffect: updateLayoutEffect,
		useMemo: updateMemo,
		useReducer: rerenderReducer,
		useRef: updateRef,
		useState: function() {
			return rerenderReducer(basicStateReducer);
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			var hook = updateWorkInProgressHook();
			return null === currentHook ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(hook, currentHook.memoizedState, value, initialValue);
		},
		useTransition: function() {
			var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
			return ["boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable), start];
		},
		useSyncExternalStore: updateSyncExternalStore,
		useId: updateId,
		useHostTransitionStatus,
		useFormState: rerenderActionState,
		useActionState: rerenderActionState,
		useOptimistic: function(passthrough, reducer) {
			var hook = updateWorkInProgressHook();
			if (null !== currentHook) return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
			hook.baseState = passthrough;
			return [passthrough, hook.queue.dispatch];
		},
		useMemoCache,
		useCacheRefresh: updateRefresh,
		useEffectEvent: updateEvent
	};
	function applyDerivedStateFromProps(workInProgress, ctor, getDerivedStateFromProps, nextProps) {
		ctor = workInProgress.memoizedState;
		getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor);
		getDerivedStateFromProps = null === getDerivedStateFromProps || void 0 === getDerivedStateFromProps ? ctor : assign({}, ctor, getDerivedStateFromProps);
		workInProgress.memoizedState = getDerivedStateFromProps;
		0 === workInProgress.lanes && (workInProgress.updateQueue.baseState = getDerivedStateFromProps);
	}
	var classComponentUpdater = {
		enqueueSetState: function(inst, payload, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.payload = payload;
			void 0 !== callback && null !== callback && (update.callback = callback);
			payload = enqueueUpdate(inst, update, lane);
			null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
		},
		enqueueReplaceState: function(inst, payload, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.tag = 1;
			update.payload = payload;
			void 0 !== callback && null !== callback && (update.callback = callback);
			payload = enqueueUpdate(inst, update, lane);
			null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
		},
		enqueueForceUpdate: function(inst, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.tag = 2;
			void 0 !== callback && null !== callback && (update.callback = callback);
			callback = enqueueUpdate(inst, update, lane);
			null !== callback && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
		}
	};
	function checkShouldComponentUpdate(workInProgress, ctor, oldProps, newProps, oldState, newState, nextContext) {
		workInProgress = workInProgress.stateNode;
		return "function" === typeof workInProgress.shouldComponentUpdate ? workInProgress.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : !0;
	}
	function callComponentWillReceiveProps(workInProgress, instance, newProps, nextContext) {
		workInProgress = instance.state;
		"function" === typeof instance.componentWillReceiveProps && instance.componentWillReceiveProps(newProps, nextContext);
		"function" === typeof instance.UNSAFE_componentWillReceiveProps && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext);
		instance.state !== workInProgress && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
	}
	function resolveClassComponentProps(Component, baseProps) {
		var newProps = baseProps;
		if ("ref" in baseProps) {
			newProps = {};
			for (var propName in baseProps) "ref" !== propName && (newProps[propName] = baseProps[propName]);
		}
		if (Component = Component.defaultProps) {
			newProps === baseProps && (newProps = assign({}, newProps));
			for (var propName$77 in Component) void 0 === newProps[propName$77] && (newProps[propName$77] = Component[propName$77]);
		}
		return newProps;
	}
	function defaultOnUncaughtError(error) {
		reportGlobalError(error);
	}
	function defaultOnCaughtError(error) {
		console.error(error);
	}
	function defaultOnRecoverableError(error) {
		reportGlobalError(error);
	}
	function logUncaughtError(root, errorInfo) {
		try {
			(0, root.onUncaughtError)(errorInfo.value, { componentStack: errorInfo.stack });
		} catch (e$78) {
			setTimeout(function() {
				throw e$78;
			});
		}
	}
	function logCaughtError(root, boundary, errorInfo) {
		try {
			(0, root.onCaughtError)(errorInfo.value, {
				componentStack: errorInfo.stack,
				errorBoundary: 1 === boundary.tag ? boundary.stateNode : null
			});
		} catch (e$79) {
			setTimeout(function() {
				throw e$79;
			});
		}
	}
	function createRootErrorUpdate(root, errorInfo, lane) {
		lane = createUpdate(lane);
		lane.tag = 3;
		lane.payload = { element: null };
		lane.callback = function() {
			logUncaughtError(root, errorInfo);
		};
		return lane;
	}
	function createClassErrorUpdate(lane) {
		lane = createUpdate(lane);
		lane.tag = 3;
		return lane;
	}
	function initializeClassErrorUpdate(update, root, fiber, errorInfo) {
		var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
		if ("function" === typeof getDerivedStateFromError) {
			var error = errorInfo.value;
			update.payload = function() {
				return getDerivedStateFromError(error);
			};
			update.callback = function() {
				logCaughtError(root, fiber, errorInfo);
			};
		}
		var inst = fiber.stateNode;
		null !== inst && "function" === typeof inst.componentDidCatch && (update.callback = function() {
			logCaughtError(root, fiber, errorInfo);
			"function" !== typeof getDerivedStateFromError && (null === legacyErrorBoundariesThatAlreadyFailed ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
			var stack = errorInfo.stack;
			this.componentDidCatch(errorInfo.value, { componentStack: null !== stack ? stack : "" });
		});
	}
	function throwException(root, returnFiber, sourceFiber, value, rootRenderLanes) {
		sourceFiber.flags |= 32768;
		if (null !== value && "object" === typeof value && "function" === typeof value.then) {
			returnFiber = sourceFiber.alternate;
			null !== returnFiber && propagateParentContextChanges(returnFiber, sourceFiber, rootRenderLanes, !0);
			sourceFiber = suspenseHandlerStackCursor.current;
			if (null !== sourceFiber) {
				switch (sourceFiber.tag) {
					case 31:
					case 13:
					case 19: return null === shellBoundary ? renderDidSuspendDelayIfPossible() : null === sourceFiber.alternate && 0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? sourceFiber.updateQueue = /* @__PURE__ */ new Set([value]) : returnFiber.add(value), attachPingListener(root, value, rootRenderLanes)), !1;
					case 22: return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? (returnFiber = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([value])
					}, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, null === sourceFiber ? returnFiber.retryQueue = /* @__PURE__ */ new Set([value]) : sourceFiber.add(value)), attachPingListener(root, value, rootRenderLanes)), !1;
				}
				throw Error(formatProdErrorMessage(435, sourceFiber.tag));
			}
			attachPingListener(root, value, rootRenderLanes);
			renderDidSuspendDelayIfPossible();
			return !1;
		}
		if (isHydrating) return returnFiber = suspenseHandlerStackCursor.current, null !== returnFiber ? (0 === (returnFiber.flags & 65536) && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root = Error(formatProdErrorMessage(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage(423), { cause: value }), queueHydrationError(createCapturedValueAtFiber(returnFiber, sourceFiber))), root = root.current.alternate, root.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(root.stateNode, value, rootRenderLanes), enqueueCapturedUpdate(root, rootRenderLanes), 4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2)), !1;
		var wrapperError = Error(formatProdErrorMessage(520), { cause: value });
		wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber);
		null === workInProgressRootConcurrentErrors ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError);
		4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2);
		if (null === returnFiber) return !0;
		value = createCapturedValueAtFiber(value, sourceFiber);
		sourceFiber = returnFiber;
		do {
			switch (sourceFiber.tag) {
				case 3: return sourceFiber.flags |= 65536, root = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root, root = createRootErrorUpdate(sourceFiber.stateNode, value, root), enqueueCapturedUpdate(sourceFiber, root), !1;
				case 1:
					returnFiber = sourceFiber.type;
					wrapperError = sourceFiber.stateNode;
					if (0 === (sourceFiber.flags & 128) && ("function" === typeof returnFiber.getDerivedStateFromError || null !== wrapperError && "function" === typeof wrapperError.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError)))) return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(rootRenderLanes, root, sourceFiber, value), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), !1;
					break;
				case 22: if (null !== sourceFiber.memoizedState) return sourceFiber.flags |= 65536, !1;
			}
			sourceFiber = sourceFiber.return;
		} while (null !== sourceFiber);
		return !1;
	}
	var SelectiveHydrationException = Error(formatProdErrorMessage(461)), didReceiveUpdate = !1;
	function reconcileChildren(current, workInProgress, nextChildren, renderLanes) {
		workInProgress.child = null === current ? mountChildFibers(workInProgress, null, nextChildren, renderLanes) : reconcileChildFibers(workInProgress, current.child, nextChildren, renderLanes);
	}
	function updateForwardRef(current, workInProgress, Component, nextProps, renderLanes) {
		Component = Component.render;
		var ref = workInProgress.ref;
		if ("ref" in nextProps) {
			var propsWithoutRef = {};
			for (var key in nextProps) "ref" !== key && (propsWithoutRef[key] = nextProps[key]);
		} else propsWithoutRef = nextProps;
		prepareToReadContext(workInProgress);
		nextProps = renderWithHooks(current, workInProgress, Component, propsWithoutRef, ref, renderLanes);
		key = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && key && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, nextProps, renderLanes);
		return workInProgress.child;
	}
	function updateMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
		if (null === current) {
			var type = Component.type;
			if ("function" === typeof type && !shouldConstruct(type) && void 0 === type.defaultProps && null === Component.compare) return workInProgress.tag = 15, workInProgress.type = type, updateSimpleMemoComponent(current, workInProgress, type, nextProps, renderLanes);
			current = createFiberFromTypeAndProps(Component.type, null, nextProps, workInProgress, workInProgress.mode, renderLanes);
			current.ref = workInProgress.ref;
			current.return = workInProgress;
			return workInProgress.child = current;
		}
		type = current.child;
		if (!checkScheduledUpdateOrContext(current, renderLanes)) {
			var prevProps = type.memoizedProps;
			Component = Component.compare;
			Component = null !== Component ? Component : shallowEqual;
			if (Component(prevProps, nextProps) && current.ref === workInProgress.ref) return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		}
		workInProgress.flags |= 1;
		current = createWorkInProgress(type, nextProps);
		current.ref = workInProgress.ref;
		current.return = workInProgress;
		return workInProgress.child = current;
	}
	function updateSimpleMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
		if (null !== current) {
			var prevProps = current.memoizedProps;
			if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress.ref) if (didReceiveUpdate = !1, workInProgress.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes)) 0 !== (current.flags & 131072) && (didReceiveUpdate = !0);
			else return workInProgress.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		}
		return updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes);
	}
	function updateOffscreenComponent(current, workInProgress, renderLanes, nextProps) {
		var nextChildren = nextProps.children, prevState = null !== current ? current.memoizedState : null;
		null === current && null === workInProgress.stateNode && (workInProgress.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		});
		if ("hidden" === nextProps.mode) {
			if (0 !== (workInProgress.flags & 128)) {
				prevState = null !== prevState ? prevState.baseLanes | renderLanes : renderLanes;
				if (null !== current) {
					nextProps = workInProgress.child = current.child;
					for (nextChildren = 0; null !== nextProps;) nextChildren = nextChildren | nextProps.lanes | nextProps.childLanes, nextProps = nextProps.sibling;
					nextProps = nextChildren & ~prevState;
				} else nextProps = 0, workInProgress.child = null;
				return deferHiddenOffscreenComponent(current, workInProgress, prevState, renderLanes, nextProps);
			}
			if (0 !== (renderLanes & 536870912)) workInProgress.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, null !== current && pushTransition(workInProgress, null !== prevState ? prevState.cachePool : null), null !== prevState ? pushHiddenContext(workInProgress, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress);
			else return nextProps = workInProgress.lanes = 536870912, deferHiddenOffscreenComponent(current, workInProgress, null !== prevState ? prevState.baseLanes | renderLanes : renderLanes, renderLanes, nextProps);
		} else null !== prevState ? (pushTransition(workInProgress, prevState.cachePool), pushHiddenContext(workInProgress, prevState), reuseSuspenseHandlerOnStack(), workInProgress.memoizedState = null) : (null !== current && pushTransition(workInProgress, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack());
		reconcileChildren(current, workInProgress, nextChildren, renderLanes);
		return workInProgress.child;
	}
	function bailoutOffscreenComponent(current, workInProgress) {
		null !== current && 22 === current.tag || null !== workInProgress.stateNode || (workInProgress.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		});
		return workInProgress.sibling;
	}
	function deferHiddenOffscreenComponent(current, workInProgress, nextBaseLanes, renderLanes, remainingChildLanes) {
		var JSCompiler_inline_result = peekCacheFromPool();
		JSCompiler_inline_result = null === JSCompiler_inline_result ? null : {
			parent: CacheContext._currentValue,
			pool: JSCompiler_inline_result
		};
		workInProgress.memoizedState = {
			baseLanes: nextBaseLanes,
			cachePool: JSCompiler_inline_result
		};
		null !== current && pushTransition(workInProgress, null);
		reuseHiddenContextOnStack();
		pushOffscreenSuspenseHandler(workInProgress);
		null !== current && propagateParentContextChanges(current, workInProgress, renderLanes, !0);
		workInProgress.childLanes = remainingChildLanes;
		return null;
	}
	function mountActivityChildren(workInProgress, nextProps) {
		nextProps = mountWorkInProgressOffscreenFiber({
			mode: nextProps.mode,
			children: nextProps.children
		}, workInProgress.mode);
		nextProps.ref = workInProgress.ref;
		workInProgress.child = nextProps;
		nextProps.return = workInProgress;
		return nextProps;
	}
	function retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes) {
		reconcileChildFibers(workInProgress, current.child, null, renderLanes);
		current = mountActivityChildren(workInProgress, workInProgress.pendingProps);
		current.flags |= 2;
		popSuspenseHandler(workInProgress);
		workInProgress.memoizedState = null;
		return current;
	}
	function updateActivityComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, didSuspend = 0 !== (workInProgress.flags & 128);
		workInProgress.flags &= -129;
		if (null === current) {
			if (isHydrating) {
				if ("hidden" === nextProps.mode) return current = mountActivityChildren(workInProgress, nextProps), workInProgress.lanes = 536870912, current.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, bailoutOffscreenComponent(null, current);
				pushDehydratedActivitySuspenseHandler(workInProgress);
				(current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = null !== current && "&" === current.data ? current : null, null !== current && (workInProgress.memoizedState = {
					dehydrated: current,
					treeContext: null !== treeContextProvider ? {
						id: treeContextId,
						overflow: treeContextOverflow
					} : null,
					retryLane: 536870912,
					hydrationErrors: null
				}, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
				if (null === current) throw throwOnHydrationMismatch(workInProgress);
				workInProgress.lanes = 536870912;
				return null;
			}
			return mountActivityChildren(workInProgress, nextProps);
		}
		var prevState = current.memoizedState;
		if (null !== prevState) {
			var dehydrated = prevState.dehydrated;
			pushDehydratedActivitySuspenseHandler(workInProgress);
			if (didSuspend) if (workInProgress.flags & 256) workInProgress.flags &= -257, workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
			else if (null !== workInProgress.memoizedState) workInProgress.child = current.child, workInProgress.flags |= 128, workInProgress = null;
			else throw Error(formatProdErrorMessage(558));
			else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, !1), didSuspend = 0 !== (renderLanes & current.childLanes), didReceiveUpdate || didSuspend) {
				if (null === currentTreeHiddenStackCursor.current) {
					nextProps = workInProgressRoot;
					if (null !== nextProps && (dehydrated = getBumpedLaneForHydration(nextProps, renderLanes), 0 !== dehydrated && dehydrated !== prevState.retryLane)) throw prevState.retryLane = dehydrated, enqueueConcurrentRenderForLane(current, dehydrated), scheduleUpdateOnFiber(nextProps, current, dehydrated), SelectiveHydrationException;
					renderDidSuspendDelayIfPossible();
				}
				workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
			} else current = prevState.treeContext, nextHydratableInstance = getNextHydratable(dehydrated.nextSibling), hydrationParentFiber = workInProgress, isHydrating = !0, hydrationErrors = null, rootOrSingletonContext = !1, null !== current && restoreSuspendedTreeContext(workInProgress, current), workInProgress = mountActivityChildren(workInProgress, nextProps), workInProgress.flags |= 0x8001000;
			return workInProgress;
		}
		current = createWorkInProgress(current.child, {
			mode: nextProps.mode,
			children: nextProps.children
		});
		current.ref = workInProgress.ref;
		workInProgress.child = current;
		current.return = workInProgress;
		return current;
	}
	function markRef(current, workInProgress) {
		var ref = workInProgress.ref;
		if (null === ref) null !== current && null !== current.ref && (workInProgress.flags |= 4194816);
		else {
			if ("function" !== typeof ref && "object" !== typeof ref) throw Error(formatProdErrorMessage(284));
			if (null === current || current.ref !== ref) workInProgress.flags |= 4194816;
		}
	}
	function updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes) {
		prepareToReadContext(workInProgress);
		Component = renderWithHooks(current, workInProgress, Component, nextProps, void 0, renderLanes);
		nextProps = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && nextProps && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, Component, renderLanes);
		return workInProgress.child;
	}
	function replayFunctionComponent(current, workInProgress, nextProps, Component, secondArg, renderLanes) {
		prepareToReadContext(workInProgress);
		workInProgress.updateQueue = null;
		nextProps = renderWithHooksAgain(workInProgress, Component, nextProps, secondArg);
		finishRenderingHooks(current);
		Component = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && Component && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, nextProps, renderLanes);
		return workInProgress.child;
	}
	function updateClassComponent(current, workInProgress, Component, nextProps, renderLanes) {
		prepareToReadContext(workInProgress);
		if (null === workInProgress.stateNode) {
			var context = emptyContextObject, contextType = Component.contextType;
			"object" === typeof contextType && null !== contextType && (context = readContext(contextType));
			context = new Component(nextProps, context);
			workInProgress.memoizedState = null !== context.state && void 0 !== context.state ? context.state : null;
			context.updater = classComponentUpdater;
			workInProgress.stateNode = context;
			context._reactInternals = workInProgress;
			context = workInProgress.stateNode;
			context.props = nextProps;
			context.state = workInProgress.memoizedState;
			context.refs = {};
			initializeUpdateQueue(workInProgress);
			contextType = Component.contextType;
			context.context = "object" === typeof contextType && null !== contextType ? readContext(contextType) : emptyContextObject;
			context.state = workInProgress.memoizedState;
			contextType = Component.getDerivedStateFromProps;
			"function" === typeof contextType && (applyDerivedStateFromProps(workInProgress, Component, contextType, nextProps), context.state = workInProgress.memoizedState);
			"function" === typeof Component.getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || (contextType = context.state, "function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress, nextProps, context, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress.memoizedState);
			"function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308);
			nextProps = !0;
		} else if (null === current) {
			context = workInProgress.stateNode;
			var unresolvedOldProps = workInProgress.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
			context.props = oldProps;
			var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
			contextType = emptyContextObject;
			"object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 && (contextType = readContext(contextType$jscomp$0));
			var getDerivedStateFromProps = Component.getDerivedStateFromProps;
			contextType$jscomp$0 = "function" === typeof getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate;
			unresolvedOldProps = workInProgress.pendingProps !== unresolvedOldProps;
			contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(workInProgress, context, nextProps, contextType);
			hasForceUpdate = !1;
			var oldState = workInProgress.memoizedState;
			context.state = oldState;
			processUpdateQueue(workInProgress, nextProps, context, renderLanes);
			suspendIfUpdateReadFromEntangledAsyncAction();
			oldContext = workInProgress.memoizedState;
			unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? ("function" === typeof getDerivedStateFromProps && (applyDerivedStateFromProps(workInProgress, Component, getDerivedStateFromProps, nextProps), oldContext = workInProgress.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, oldProps, nextProps, oldState, oldContext, contextType)) ? (contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || ("function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount()), "function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308)) : ("function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : ("function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308), nextProps = !1);
		} else {
			context = workInProgress.stateNode;
			cloneUpdateQueue(current, workInProgress);
			contextType = workInProgress.memoizedProps;
			contextType$jscomp$0 = resolveClassComponentProps(Component, contextType);
			context.props = contextType$jscomp$0;
			getDerivedStateFromProps = workInProgress.pendingProps;
			oldState = context.context;
			oldContext = Component.contextType;
			oldProps = emptyContextObject;
			"object" === typeof oldContext && null !== oldContext && (oldProps = readContext(oldContext));
			unresolvedOldProps = Component.getDerivedStateFromProps;
			(oldContext = "function" === typeof unresolvedOldProps || "function" === typeof context.getSnapshotBeforeUpdate) || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(workInProgress, context, nextProps, oldProps);
			hasForceUpdate = !1;
			oldState = workInProgress.memoizedState;
			context.state = oldState;
			processUpdateQueue(workInProgress, nextProps, context, renderLanes);
			suspendIfUpdateReadFromEntangledAsyncAction();
			var newState = workInProgress.memoizedState;
			contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies) ? ("function" === typeof unresolvedOldProps && (applyDerivedStateFromProps(workInProgress, Component, unresolvedOldProps, nextProps), newState = workInProgress.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, contextType$jscomp$0, nextProps, oldState, newState, oldProps) || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies)) ? (oldContext || "function" !== typeof context.UNSAFE_componentWillUpdate && "function" !== typeof context.componentWillUpdate || ("function" === typeof context.componentWillUpdate && context.componentWillUpdate(nextProps, newState, oldProps), "function" === typeof context.UNSAFE_componentWillUpdate && context.UNSAFE_componentWillUpdate(nextProps, newState, oldProps)), "function" === typeof context.componentDidUpdate && (workInProgress.flags |= 4), "function" === typeof context.getSnapshotBeforeUpdate && (workInProgress.flags |= 1024)) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), nextProps = !1);
		}
		context = nextProps;
		markRef(current, workInProgress);
		nextProps = 0 !== (workInProgress.flags & 128);
		context || nextProps ? (context = workInProgress.stateNode, Component = nextProps && "function" !== typeof Component.getDerivedStateFromError ? null : context.render(), workInProgress.flags |= 1, null !== current && nextProps ? (workInProgress.child = reconcileChildFibers(workInProgress, current.child, null, renderLanes), workInProgress.child = reconcileChildFibers(workInProgress, null, Component, renderLanes)) : reconcileChildren(current, workInProgress, Component, renderLanes), workInProgress.memoizedState = context.state, current = workInProgress.child) : current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		return current;
	}
	function mountHostRootWithoutHydrating(current, workInProgress, nextChildren, renderLanes) {
		resetHydrationState();
		workInProgress.flags |= 256;
		reconcileChildren(current, workInProgress, nextChildren, renderLanes);
		return workInProgress.child;
	}
	var SUSPENDED_MARKER = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function mountSuspenseOffscreenState(renderLanes) {
		return {
			baseLanes: renderLanes,
			cachePool: getSuspendedCache()
		};
	}
	function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes) {
		current = null !== current ? current.childLanes & ~renderLanes : 0;
		primaryTreeDidDefer && (current |= workInProgressDeferredLane);
		return current;
	}
	function updateSuspenseComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, showFallback = !1, didSuspend = 0 !== (workInProgress.flags & 128), JSCompiler_temp;
		(JSCompiler_temp = didSuspend) || (JSCompiler_temp = null !== current && null === current.memoizedState ? !1 : 0 !== (suspenseStackCursor.current & 2));
		JSCompiler_temp && (showFallback = !0, workInProgress.flags &= -129);
		JSCompiler_temp = 0 !== (workInProgress.flags & 32);
		workInProgress.flags &= -33;
		if (null === current) {
			if (isHydrating) {
				showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress) : reuseSuspenseHandlerOnStack();
				(current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = null !== current && "&" !== current.data ? current : null, null !== current && (workInProgress.memoizedState = {
					dehydrated: current,
					treeContext: null !== treeContextProvider ? {
						id: treeContextId,
						overflow: treeContextOverflow
					} : null,
					retryLane: 536870912,
					hydrationErrors: null
				}, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
				if (null === current) throw throwOnHydrationMismatch(workInProgress);
				isSuspenseInstanceFallback(current) ? workInProgress.lanes = 32 : workInProgress.lanes = 536870912;
				return null;
			}
			didSuspend = nextProps.children;
			nextProps = nextProps.fallback;
			if (showFallback) return reuseSuspenseHandlerOnStack(), showFallback = workInProgress.mode, didSuspend = mountWorkInProgressOffscreenFiber({
				mode: "hidden",
				children: didSuspend
			}, showFallback), nextProps = createFiberFromFragment(nextProps, showFallback, renderLanes, null), didSuspend.return = workInProgress, nextProps.return = workInProgress, didSuspend.sibling = nextProps, workInProgress.child = didSuspend, nextProps = workInProgress.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes), nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, nextProps);
			pushPrimaryTreeSuspenseHandler(workInProgress);
			return mountSuspensePrimaryChildren(workInProgress, didSuspend);
		}
		var prevState = current.memoizedState;
		if (null !== prevState) {
			var dehydrated$96 = prevState.dehydrated;
			if (null !== dehydrated$96) return updateDehydratedSuspenseComponent(current, workInProgress, didSuspend, JSCompiler_temp, nextProps, dehydrated$96, prevState, renderLanes);
		}
		if (showFallback) return reuseSuspenseHandlerOnStack(), showFallback = nextProps.fallback, didSuspend = workInProgress.mode, prevState = current.child, dehydrated$96 = prevState.sibling, nextProps = createWorkInProgress(prevState, {
			mode: "hidden",
			children: nextProps.children
		}), nextProps.subtreeFlags = prevState.subtreeFlags & 0x47f00000, null !== dehydrated$96 ? showFallback = createWorkInProgress(dehydrated$96, showFallback) : (showFallback = createFiberFromFragment(showFallback, didSuspend, renderLanes, null), showFallback.flags |= 2), showFallback.return = workInProgress, nextProps.return = workInProgress, nextProps.sibling = showFallback, workInProgress.child = nextProps, bailoutOffscreenComponent(null, nextProps), nextProps = workInProgress.child, showFallback = current.child.memoizedState, null === showFallback ? showFallback = mountSuspenseOffscreenState(renderLanes) : (didSuspend = showFallback.cachePool, null !== didSuspend ? (prevState = CacheContext._currentValue, didSuspend = didSuspend.parent !== prevState ? {
			parent: prevState,
			pool: prevState
		} : didSuspend) : didSuspend = getSuspendedCache(), showFallback = {
			baseLanes: showFallback.baseLanes | renderLanes,
			cachePool: didSuspend
		}), nextProps.memoizedState = showFallback, nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current.child, nextProps);
		pushPrimaryTreeSuspenseHandler(workInProgress);
		renderLanes = current.child;
		current = renderLanes.sibling;
		renderLanes = createWorkInProgress(renderLanes, {
			mode: "visible",
			children: nextProps.children
		});
		renderLanes.return = workInProgress;
		renderLanes.sibling = null;
		null !== current && (JSCompiler_temp = workInProgress.deletions, null === JSCompiler_temp ? (workInProgress.deletions = [current], workInProgress.flags |= 16) : JSCompiler_temp.push(current));
		workInProgress.child = renderLanes;
		workInProgress.memoizedState = null;
		return renderLanes;
	}
	function mountSuspensePrimaryChildren(workInProgress, primaryChildren) {
		primaryChildren = mountWorkInProgressOffscreenFiber({
			mode: "visible",
			children: primaryChildren
		}, workInProgress.mode);
		primaryChildren.return = workInProgress;
		return workInProgress.child = primaryChildren;
	}
	function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
		offscreenProps = createFiberImplClass(22, offscreenProps, null, mode);
		offscreenProps.lanes = 0;
		return offscreenProps;
	}
	function retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes) {
		reconcileChildFibers(workInProgress, current.child, null, renderLanes);
		current = mountSuspensePrimaryChildren(workInProgress, workInProgress.pendingProps.children);
		current.flags |= 2;
		workInProgress.memoizedState = null;
		return current;
	}
	function updateDehydratedSuspenseComponent(current, workInProgress, didSuspend, didPrimaryChildrenDefer, nextProps, suspenseInstance, suspenseState, renderLanes) {
		if (didSuspend) {
			if (workInProgress.flags & 256) return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags &= -257, retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
			if (null !== workInProgress.memoizedState) return reuseSuspenseHandlerOnStack(), workInProgress.child = current.child, workInProgress.flags |= 128, null;
			reuseSuspenseHandlerOnStack();
			suspenseInstance = nextProps.fallback;
			suspenseState = workInProgress.mode;
			nextProps = mountWorkInProgressOffscreenFiber({
				mode: "visible",
				children: nextProps.children
			}, suspenseState);
			suspenseInstance = createFiberFromFragment(suspenseInstance, suspenseState, renderLanes, null);
			suspenseInstance.flags |= 2;
			nextProps.return = workInProgress;
			suspenseInstance.return = workInProgress;
			nextProps.sibling = suspenseInstance;
			workInProgress.child = nextProps;
			reconcileChildFibers(workInProgress, current.child, null, renderLanes);
			nextProps = workInProgress.child;
			nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes);
			nextProps.childLanes = getRemainingWorkInPrimaryTree(current, didPrimaryChildrenDefer, renderLanes);
			workInProgress.memoizedState = SUSPENDED_MARKER;
			return bailoutOffscreenComponent(null, nextProps);
		}
		pushPrimaryTreeSuspenseHandler(workInProgress);
		if (isSuspenseInstanceFallback(suspenseInstance)) {
			didPrimaryChildrenDefer = suspenseInstance.nextSibling && suspenseInstance.nextSibling.dataset;
			if (didPrimaryChildrenDefer) var digest = didPrimaryChildrenDefer.dgst;
			didPrimaryChildrenDefer = digest;
			"" !== didPrimaryChildrenDefer && (nextProps = Error(formatProdErrorMessage(419)), nextProps.stack = "", nextProps.digest = didPrimaryChildrenDefer, queueHydrationError({
				value: nextProps,
				source: null,
				stack: null
			}));
			return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
		}
		didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, !1);
		didPrimaryChildrenDefer = 0 !== (renderLanes & current.childLanes);
		if (didReceiveUpdate || didPrimaryChildrenDefer) {
			if (null !== currentTreeHiddenStackCursor.current) return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
			didPrimaryChildrenDefer = workInProgressRoot;
			if (null !== didPrimaryChildrenDefer && (nextProps = getBumpedLaneForHydration(didPrimaryChildrenDefer, renderLanes), 0 !== nextProps && nextProps !== suspenseState.retryLane)) throw suspenseState.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(didPrimaryChildrenDefer, current, nextProps), SelectiveHydrationException;
			isSuspenseInstancePending(suspenseInstance) || renderDidSuspendDelayIfPossible();
			return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
		}
		if (isSuspenseInstancePending(suspenseInstance)) return workInProgress.flags |= 192, workInProgress.child = current.child, null;
		current = suspenseState.treeContext;
		nextHydratableInstance = getNextHydratable(suspenseInstance.nextSibling);
		hydrationParentFiber = workInProgress;
		isHydrating = !0;
		hydrationErrors = null;
		rootOrSingletonContext = !1;
		null !== current && restoreSuspendedTreeContext(workInProgress, current);
		workInProgress = mountSuspensePrimaryChildren(workInProgress, nextProps.children);
		workInProgress.flags |= 0x8001000;
		return workInProgress;
	}
	function scheduleSuspenseWorkOnFiber(fiber, renderLanes, propagationRoot) {
		fiber.lanes |= renderLanes;
		var alternate = fiber.alternate;
		null !== alternate && (alternate.lanes |= renderLanes);
		scheduleContextWorkOnParentPath(fiber.return, renderLanes, propagationRoot);
	}
	function findLastContentRow(firstChild) {
		for (var lastContentRow = null; null !== firstChild;) {
			var currentRow = firstChild.alternate;
			null !== currentRow && null === findFirstSuspended(currentRow) && (lastContentRow = firstChild);
			firstChild = firstChild.sibling;
		}
		return lastContentRow;
	}
	function initSuspenseListRenderState(workInProgress, isBackwards, tail, lastContentRow, tailMode, treeForkCount) {
		var renderState = workInProgress.memoizedState;
		null === renderState ? workInProgress.memoizedState = {
			isBackwards,
			rendering: null,
			renderingStartTime: 0,
			last: lastContentRow,
			tail,
			tailMode,
			treeForkCount
		} : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount);
	}
	function reverseChildren(fiber) {
		var row = fiber.child;
		for (fiber.child = null; null !== row;) {
			var nextRow = row.sibling;
			row.sibling = fiber.child;
			fiber.child = row;
			row = nextRow;
		}
	}
	function updateSuspenseListComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
		nextProps = nextProps.children;
		var suspenseContext = suspenseStackCursor.current;
		if (workInProgress.flags & 128) return pushSuspenseListContext(workInProgress, suspenseContext), null;
		var shouldForceFallback = 0 !== (suspenseContext & 2);
		shouldForceFallback ? (suspenseContext = suspenseContext & 1 | 2, workInProgress.flags |= 128) : suspenseContext &= 1;
		pushSuspenseListContext(workInProgress, suspenseContext);
		"backwards" === revealOrder && null !== current ? (reverseChildren(current), reconcileChildren(current, workInProgress, nextProps, renderLanes), reverseChildren(current)) : reconcileChildren(current, workInProgress, nextProps, renderLanes);
		nextProps = isHydrating ? treeForkCount : 0;
		if (!shouldForceFallback && null !== current && 0 !== (current.flags & 128)) a: for (current = workInProgress.child; null !== current;) {
			if (13 === current.tag) null !== current.memoizedState && scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
			else if (19 === current.tag) scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
			else if (null !== current.child) {
				current.child.return = current;
				current = current.child;
				continue;
			}
			if (current === workInProgress) break a;
			for (; null === current.sibling;) {
				if (null === current.return || current.return === workInProgress) break a;
				current = current.return;
			}
			current.sibling.return = current.return;
			current = current.sibling;
		}
		switch (revealOrder) {
			case "backwards":
				renderLanes = findLastContentRow(workInProgress.child);
				null === renderLanes ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null, reverseChildren(workInProgress));
				initSuspenseListRenderState(workInProgress, !0, revealOrder, null, tailMode, nextProps);
				break;
			case "unstable_legacy-backwards":
				renderLanes = null;
				revealOrder = workInProgress.child;
				for (workInProgress.child = null; null !== revealOrder;) {
					current = revealOrder.alternate;
					if (null !== current && null === findFirstSuspended(current)) {
						workInProgress.child = revealOrder;
						break;
					}
					current = revealOrder.sibling;
					revealOrder.sibling = renderLanes;
					renderLanes = revealOrder;
					revealOrder = current;
				}
				initSuspenseListRenderState(workInProgress, !0, renderLanes, null, tailMode, nextProps);
				break;
			case "together":
				initSuspenseListRenderState(workInProgress, !1, null, null, void 0, nextProps);
				break;
			case "independent":
				workInProgress.memoizedState = null;
				break;
			default: renderLanes = findLastContentRow(workInProgress.child), null === renderLanes ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null), initSuspenseListRenderState(workInProgress, !1, revealOrder, renderLanes, tailMode, nextProps);
		}
		return workInProgress.child;
	}
	function updateContextProvider(current, workInProgress, renderLanes) {
		var newProps = workInProgress.pendingProps;
		pushProvider(workInProgress, workInProgress.type, newProps.value);
		reconcileChildren(current, workInProgress, newProps.children, renderLanes);
		return workInProgress.child;
	}
	function bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes) {
		null !== current && (workInProgress.dependencies = current.dependencies);
		workInProgressRootSkippedLanes |= workInProgress.lanes;
		if (0 === (renderLanes & workInProgress.childLanes)) if (null !== current) {
			if (propagateParentContextChanges(current, workInProgress, renderLanes, !1), 0 === (renderLanes & workInProgress.childLanes)) return null;
		} else return null;
		if (null !== current && workInProgress.child !== current.child) throw Error(formatProdErrorMessage(153));
		if (null !== workInProgress.child) {
			current = workInProgress.child;
			renderLanes = createWorkInProgress(current, current.pendingProps);
			workInProgress.child = renderLanes;
			for (renderLanes.return = workInProgress; null !== current.sibling;) current = current.sibling, renderLanes = renderLanes.sibling = createWorkInProgress(current, current.pendingProps), renderLanes.return = workInProgress;
			renderLanes.sibling = null;
		}
		return workInProgress.child;
	}
	function checkScheduledUpdateOrContext(current, renderLanes) {
		if (0 !== (current.lanes & renderLanes)) return !0;
		current = current.dependencies;
		return null !== current && checkIfContextChanged(current) ? !0 : !1;
	}
	function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes) {
		switch (workInProgress.tag) {
			case 3:
				pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
				pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
				resetHydrationState();
				break;
			case 27:
			case 5:
				pushHostContext(workInProgress);
				break;
			case 4:
				pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
				break;
			case 10:
				pushProvider(workInProgress, workInProgress.type, workInProgress.memoizedProps.value);
				break;
			case 31:
				if (null !== workInProgress.memoizedState) return workInProgress.flags |= 128, pushDehydratedActivitySuspenseHandler(workInProgress), null;
				break;
			case 13:
				var state$108 = workInProgress.memoizedState;
				if (null !== state$108) {
					if (null !== state$108.dehydrated) return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags |= 128, null;
					state$108 = propagateParentContextChanges(current, workInProgress, renderLanes, !1);
					var primaryChildLanes = workInProgress.child.childLanes;
					if (state$108 || 0 !== (renderLanes & primaryChildLanes)) return updateSuspenseComponent(current, workInProgress, renderLanes);
					pushPrimaryTreeSuspenseHandler(workInProgress);
					current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
					return null !== current ? current.sibling : null;
				}
				pushPrimaryTreeSuspenseHandler(workInProgress);
				break;
			case 19:
				if (workInProgress.flags & 128) return updateSuspenseListComponent(current, workInProgress, renderLanes);
				primaryChildLanes = 0 !== (current.flags & 128);
				state$108 = 0 !== (renderLanes & workInProgress.childLanes);
				state$108 || (propagateParentContextChanges(current, workInProgress, renderLanes, !1), state$108 = 0 !== (renderLanes & workInProgress.childLanes));
				if (primaryChildLanes) {
					if (state$108) return updateSuspenseListComponent(current, workInProgress, renderLanes);
					workInProgress.flags |= 128;
				}
				primaryChildLanes = workInProgress.memoizedState;
				null !== primaryChildLanes && (primaryChildLanes.rendering = null, primaryChildLanes.tail = null, primaryChildLanes.lastEffect = null);
				pushSuspenseListContext(workInProgress, suspenseStackCursor.current);
				if (state$108) break;
				else return null;
			case 22: return workInProgress.lanes = 0, updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
			case 24: pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
		}
		return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
	}
	function beginWork(current, workInProgress, renderLanes) {
		if (null !== current) if (current.memoizedProps !== workInProgress.pendingProps) didReceiveUpdate = !0;
		else {
			if (!checkScheduledUpdateOrContext(current, renderLanes) && 0 === (workInProgress.flags & 128)) return didReceiveUpdate = !1, attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes);
			didReceiveUpdate = 0 !== (current.flags & 131072) ? !0 : !1;
		}
		else didReceiveUpdate = !1, isHydrating && 0 !== (workInProgress.flags & 1048576) && pushTreeId(workInProgress, treeForkCount, workInProgress.index);
		workInProgress.lanes = 0;
		switch (workInProgress.tag) {
			case 16:
				a: {
					var props = workInProgress.pendingProps;
					current = resolveLazy(workInProgress.elementType);
					workInProgress.type = current;
					if ("function" === typeof current) shouldConstruct(current) ? (props = resolveClassComponentProps(current, props), workInProgress.tag = 1, workInProgress = updateClassComponent(null, workInProgress, current, props, renderLanes)) : (workInProgress.tag = 0, workInProgress = updateFunctionComponent(null, workInProgress, current, props, renderLanes));
					else {
						if (void 0 !== current && null !== current) {
							var $$typeof = current.$$typeof;
							if ($$typeof === REACT_FORWARD_REF_TYPE) {
								workInProgress.tag = 11;
								workInProgress = updateForwardRef(null, workInProgress, current, props, renderLanes);
								break a;
							} else if ($$typeof === REACT_MEMO_TYPE) {
								workInProgress.tag = 14;
								workInProgress = updateMemoComponent(null, workInProgress, current, props, renderLanes);
								break a;
							} else if ($$typeof === REACT_CONTEXT_TYPE) {
								workInProgress.tag = 10;
								workInProgress.type = current;
								workInProgress = updateContextProvider(null, workInProgress, renderLanes);
								break a;
							}
						}
						workInProgress = getComponentNameFromType(current) || current;
						throw Error(formatProdErrorMessage(306, workInProgress, ""));
					}
				}
				return workInProgress;
			case 0: return updateFunctionComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 1: return props = workInProgress.type, $$typeof = resolveClassComponentProps(props, workInProgress.pendingProps), updateClassComponent(current, workInProgress, props, $$typeof, renderLanes);
			case 3:
				a: {
					pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
					if (null === current) throw Error(formatProdErrorMessage(387));
					props = workInProgress.pendingProps;
					var prevState = workInProgress.memoizedState;
					$$typeof = prevState.element;
					cloneUpdateQueue(current, workInProgress);
					processUpdateQueue(workInProgress, props, null, renderLanes);
					var nextState = workInProgress.memoizedState;
					props = nextState.cache;
					pushProvider(workInProgress, CacheContext, props);
					props !== prevState.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, !0);
					suspendIfUpdateReadFromEntangledAsyncAction();
					props = nextState.element;
					if (prevState.isDehydrated) if (prevState = {
						element: props,
						isDehydrated: !1,
						cache: nextState.cache
					}, workInProgress.updateQueue.baseState = prevState, workInProgress.memoizedState = prevState, workInProgress.flags & 256) {
						workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
						break a;
					} else if (props !== $$typeof) {
						$$typeof = createCapturedValueAtFiber(Error(formatProdErrorMessage(424)), workInProgress);
						queueHydrationError($$typeof);
						workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
						break a;
					} else {
						current = workInProgress.stateNode.containerInfo;
						switch (current.nodeType) {
							case 9:
								current = current.body;
								break;
							default: current = "HTML" === current.nodeName ? current.ownerDocument.body : current;
						}
						nextHydratableInstance = getNextHydratable(current.firstChild);
						hydrationParentFiber = workInProgress;
						isHydrating = !0;
						hydrationErrors = null;
						rootOrSingletonContext = !0;
						renderLanes = mountChildFibers(workInProgress, null, props, renderLanes);
						for (workInProgress.child = renderLanes; renderLanes;) renderLanes.flags = renderLanes.flags & -3 | 0x8001000, renderLanes = renderLanes.sibling;
					}
					else {
						resetHydrationState();
						if (props === $$typeof) {
							workInProgress = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
							break a;
						}
						reconcileChildren(current, workInProgress, props, renderLanes);
					}
					workInProgress = workInProgress.child;
				}
				return workInProgress;
			case 26: return markRef(current, workInProgress), null === current ? (renderLanes = getResource(workInProgress.type, null, workInProgress.pendingProps, null)) ? workInProgress.memoizedState = renderLanes : isHydrating || (workInProgress.stateNode = createHoistableInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current, workInProgress)) : workInProgress.memoizedState = getResource(workInProgress.type, current.memoizedProps, workInProgress.pendingProps, current.memoizedState), null;
			case 27: return pushHostContext(workInProgress), null === current && isHydrating && (props = workInProgress.stateNode = resolveSingletonInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current), hydrationParentFiber = workInProgress, rootOrSingletonContext = !0, $$typeof = nextHydratableInstance, isSingletonScope(workInProgress.type) ? (previousHydratableOnEnteringScopedSingleton = $$typeof, nextHydratableInstance = getNextHydratable(props.firstChild)) : nextHydratableInstance = $$typeof), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), markRef(current, workInProgress), null === current && (workInProgress.flags |= 4194304), workInProgress.child;
			case 5:
				if (null === current && isHydrating) {
					if ($$typeof = props = nextHydratableInstance) props = canHydrateInstance(props, workInProgress.type, workInProgress.pendingProps, rootOrSingletonContext), null !== props ? (workInProgress.stateNode = props, hydrationParentFiber = workInProgress, nextHydratableInstance = getNextHydratable(props.firstChild), rootOrSingletonContext = !1, $$typeof = !0) : $$typeof = !1;
					$$typeof || throwOnHydrationMismatch(workInProgress);
				}
				pushHostContext(workInProgress);
				$$typeof = workInProgress.type;
				prevState = workInProgress.pendingProps;
				nextState = null !== current ? current.memoizedProps : null;
				props = prevState.children;
				shouldSetTextContent($$typeof, prevState) ? props = null : null !== nextState && shouldSetTextContent($$typeof, nextState) && (workInProgress.flags |= 32);
				null !== workInProgress.memoizedState && ($$typeof = renderWithHooks(current, workInProgress, TransitionAwareHostComponent, null, null, renderLanes), HostTransitionContext._currentValue = $$typeof);
				markRef(current, workInProgress);
				reconcileChildren(current, workInProgress, props, renderLanes);
				return workInProgress.child;
			case 6:
				if (null === current && isHydrating) {
					if (current = renderLanes = nextHydratableInstance) renderLanes = canHydrateTextInstance(renderLanes, workInProgress.pendingProps, rootOrSingletonContext), null !== renderLanes ? (workInProgress.stateNode = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null, current = !0) : current = !1;
					current || throwOnHydrationMismatch(workInProgress);
				}
				return null;
			case 13: return updateSuspenseComponent(current, workInProgress, renderLanes);
			case 4: return pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo), props = workInProgress.pendingProps, null === current ? workInProgress.child = reconcileChildFibers(workInProgress, null, props, renderLanes) : reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 11: return updateForwardRef(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 7: return props = workInProgress.pendingProps, markRef(current, workInProgress), reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 8: return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 12: return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 10: return updateContextProvider(current, workInProgress, renderLanes);
			case 9: return $$typeof = workInProgress.type._context, props = workInProgress.pendingProps.children, prepareToReadContext(workInProgress), $$typeof = readContext($$typeof), props = props($$typeof), workInProgress.flags |= 1, reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 14: return updateMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 15: return updateSimpleMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 19: return updateSuspenseListComponent(current, workInProgress, renderLanes);
			case 31: return updateActivityComponent(current, workInProgress, renderLanes);
			case 22: return updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
			case 24: return prepareToReadContext(workInProgress), props = readContext(CacheContext), null === current ? ($$typeof = peekCacheFromPool(), null === $$typeof && ($$typeof = workInProgressRoot, prevState = createCache(), $$typeof.pooledCache = prevState, prevState.refCount++, null !== prevState && ($$typeof.pooledCacheLanes |= renderLanes), $$typeof = prevState), workInProgress.memoizedState = {
				parent: props,
				cache: $$typeof
			}, initializeUpdateQueue(workInProgress), pushProvider(workInProgress, CacheContext, $$typeof)) : (0 !== (current.lanes & renderLanes) && (cloneUpdateQueue(current, workInProgress), processUpdateQueue(workInProgress, null, null, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction()), $$typeof = current.memoizedState, prevState = workInProgress.memoizedState, $$typeof.parent !== props ? ($$typeof = {
				parent: props,
				cache: props
			}, workInProgress.memoizedState = $$typeof, 0 === workInProgress.lanes && (workInProgress.memoizedState = workInProgress.updateQueue.baseState = $$typeof), pushProvider(workInProgress, CacheContext, props)) : (props = prevState.cache, pushProvider(workInProgress, CacheContext, props), props !== $$typeof.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, !0))), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 30: return null === workInProgress.stateNode && (workInProgress.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), props = workInProgress.pendingProps, null != props.name && "auto" !== props.name ? workInProgress.flags |= null === current ? 18882560 : 18874368 : isHydrating && pushMaterializedTreeId(workInProgress), null !== current && current.memoizedProps.name !== props.name ? workInProgress.flags |= 4194816 : markRef(current, workInProgress), reconcileChildren(current, workInProgress, props.children, renderLanes), workInProgress.child;
			case 29: throw workInProgress.pendingProps;
		}
		throw Error(formatProdErrorMessage(156, workInProgress.tag));
	}
	function markUpdate(workInProgress) {
		workInProgress.flags |= 4;
	}
	function preloadInstanceAndSuspendIfNeeded(workInProgress, type, oldProps, newProps, renderLanes) {
		var JSCompiler_temp;
		if (JSCompiler_temp = 0 !== (workInProgress.mode & 32)) JSCompiler_temp = null === oldProps ? maySuspendCommit(type, newProps) : maySuspendCommit(type, newProps) && (newProps.src !== oldProps.src || newProps.srcSet !== oldProps.srcSet);
		if (JSCompiler_temp) {
			if (workInProgress.flags |= 16777216, (renderLanes & 335544128) === renderLanes) if (workInProgress.stateNode.complete) workInProgress.flags |= 8192;
			else if (shouldRemainOnPreviousScreen()) workInProgress.flags |= 8192;
			else throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
		} else workInProgress.flags &= -16777217;
	}
	function preloadResourceAndSuspendIfNeeded(workInProgress, resource) {
		if ("stylesheet" !== resource.type || 0 !== (resource.state.loading & 4)) workInProgress.flags &= -16777217;
		else if (workInProgress.flags |= 16777216, !preloadResource(resource)) if (shouldRemainOnPreviousScreen()) workInProgress.flags |= 8192;
		else throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
	}
	function scheduleRetryEffect(workInProgress, retryQueue) {
		null !== retryQueue && (workInProgress.flags |= 4);
		workInProgress.flags & 16384 && (retryQueue = 22 !== workInProgress.tag ? claimNextRetryLane() : 536870912, workInProgress.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
	}
	function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
		if (!isHydrating) switch (renderState.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var tailNode = renderState.tail, lastTailNode = null; null !== tailNode;) null !== tailNode.alternate && (lastTailNode = tailNode), tailNode = tailNode.sibling;
				null === lastTailNode ? hasRenderedATailFallback || null === renderState.tail ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode.sibling = null;
				break;
			default:
				hasRenderedATailFallback = renderState.tail;
				for (tailNode = null; null !== hasRenderedATailFallback;) null !== hasRenderedATailFallback.alternate && (tailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
				null === tailNode ? renderState.tail = null : tailNode.sibling = null;
		}
	}
	function bubbleProperties(completedWork) {
		var didBailout = null !== completedWork.alternate && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
		if (didBailout) for (var child$113 = completedWork.child; null !== child$113;) newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags & 0x47f00000, subtreeFlags |= child$113.flags & 0x47f00000, child$113.return = completedWork, child$113 = child$113.sibling;
		else for (child$113 = completedWork.child; null !== child$113;) newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags, subtreeFlags |= child$113.flags, child$113.return = completedWork, child$113 = child$113.sibling;
		completedWork.subtreeFlags |= subtreeFlags;
		completedWork.childLanes = newChildLanes;
		return didBailout;
	}
	function completeWork(current, workInProgress, renderLanes) {
		var newProps = workInProgress.pendingProps;
		popTreeContext(workInProgress);
		switch (workInProgress.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return bubbleProperties(workInProgress), null;
			case 1: return bubbleProperties(workInProgress), null;
			case 3:
				renderLanes = workInProgress.stateNode;
				newProps = null;
				null !== current && (newProps = current.memoizedState.cache);
				workInProgress.memoizedState.cache !== newProps && (workInProgress.flags |= 2048);
				popProvider(CacheContext);
				popHostContainer();
				renderLanes.pendingContext && (renderLanes.context = renderLanes.pendingContext, renderLanes.pendingContext = null);
				if (null === current || null === current.child) popHydrationState(workInProgress) ? markUpdate(workInProgress) : null === current || current.memoizedState.isDehydrated && 0 === (workInProgress.flags & 256) || (workInProgress.flags |= 1024, upgradeHydrationErrorsToRecoverable());
				bubbleProperties(workInProgress);
				return null;
			case 26:
				var type = workInProgress.type, nextResource = workInProgress.memoizedState;
				null === current ? (markUpdate(workInProgress), null !== nextResource ? (bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, null, newProps, renderLanes))) : nextResource ? nextResource !== current.memoizedState ? (markUpdate(workInProgress), bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), workInProgress.flags &= -16777217) : (current = current.memoizedProps, current !== newProps && markUpdate(workInProgress), bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, current, newProps, renderLanes));
				return null;
			case 27:
				popHostContext(workInProgress);
				renderLanes = rootInstanceStackCursor.current;
				type = workInProgress.type;
				if (null !== current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if (!newProps) {
						if (null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
						bubbleProperties(workInProgress);
						workInProgress.subtreeFlags &= -33554433;
						return null;
					}
					current = contextStackCursor.current;
					popHydrationState(workInProgress) ? prepareToHydrateHostInstance(workInProgress, current) : (current = resolveSingletonInstance(type, newProps, renderLanes), workInProgress.stateNode = current, markUpdate(workInProgress));
				}
				bubbleProperties(workInProgress);
				workInProgress.subtreeFlags &= -33554433;
				return null;
			case 5:
				popHostContext(workInProgress);
				type = workInProgress.type;
				if (null !== current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if (!newProps) {
						if (null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
						bubbleProperties(workInProgress);
						workInProgress.subtreeFlags &= -33554433;
						return null;
					}
					nextResource = contextStackCursor.current;
					if (popHydrationState(workInProgress)) prepareToHydrateHostInstance(workInProgress, nextResource);
					else {
						var ownerDocument = getOwnerDocumentFromRootContainer(rootInstanceStackCursor.current);
						switch (nextResource) {
							case 1:
								nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
								break;
							case 2:
								nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
								break;
							default: switch (type) {
								case "svg":
									nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
									break;
								case "math":
									nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
									break;
								case "script":
									nextResource = ownerDocument.createElement("div");
									nextResource.innerHTML = "<script><\/script>";
									nextResource = nextResource.removeChild(nextResource.firstChild);
									break;
								case "select":
									nextResource = "string" === typeof newProps.is ? ownerDocument.createElement("select", { is: newProps.is }) : ownerDocument.createElement("select");
									newProps.multiple ? nextResource.multiple = !0 : newProps.size && (nextResource.size = newProps.size);
									break;
								default: nextResource = "string" === typeof newProps.is ? ownerDocument.createElement(type, { is: newProps.is }) : ownerDocument.createElement(type);
							}
						}
						nextResource[internalInstanceKey] = workInProgress;
						nextResource[internalPropsKey] = newProps;
						a: for (ownerDocument = workInProgress.child; null !== ownerDocument;) {
							if (5 === ownerDocument.tag || 6 === ownerDocument.tag) nextResource.appendChild(ownerDocument.stateNode);
							else if (4 !== ownerDocument.tag && 27 !== ownerDocument.tag && null !== ownerDocument.child) {
								ownerDocument.child.return = ownerDocument;
								ownerDocument = ownerDocument.child;
								continue;
							}
							if (ownerDocument === workInProgress) break a;
							for (; null === ownerDocument.sibling;) {
								if (null === ownerDocument.return || ownerDocument.return === workInProgress) break a;
								ownerDocument = ownerDocument.return;
							}
							ownerDocument.sibling.return = ownerDocument.return;
							ownerDocument = ownerDocument.sibling;
						}
						workInProgress.stateNode = nextResource;
						a: switch (setInitialProperties(nextResource, type, newProps), type) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								newProps = !!newProps.autoFocus;
								break a;
							case "img":
								newProps = !0;
								break a;
							default: newProps = !1;
						}
						newProps && markUpdate(workInProgress);
					}
				}
				bubbleProperties(workInProgress);
				workInProgress.subtreeFlags &= -33554433;
				preloadInstanceAndSuspendIfNeeded(workInProgress, workInProgress.type, null === current ? null : current.memoizedProps, workInProgress.pendingProps, renderLanes);
				return null;
			case 6:
				if (current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if ("string" !== typeof newProps && null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
					current = rootInstanceStackCursor.current;
					if (popHydrationState(workInProgress)) {
						current = workInProgress.stateNode;
						renderLanes = workInProgress.memoizedProps;
						newProps = null;
						type = hydrationParentFiber;
						if (null !== type) switch (type.tag) {
							case 27:
							case 5: newProps = type.memoizedProps;
						}
						current[internalInstanceKey] = workInProgress;
						current = current.nodeValue === renderLanes || null !== newProps && !0 === newProps.suppressHydrationWarning || checkForUnmatchedText(current.nodeValue, renderLanes) ? !0 : !1;
						current || throwOnHydrationMismatch(workInProgress, !0);
					} else current = getOwnerDocumentFromRootContainer(current).createTextNode(newProps), current[internalInstanceKey] = workInProgress, workInProgress.stateNode = current;
				}
				bubbleProperties(workInProgress);
				return null;
			case 31:
				renderLanes = workInProgress.memoizedState;
				if (null === current || null !== current.memoizedState) {
					newProps = popHydrationState(workInProgress);
					if (null !== renderLanes) {
						if (null === current) {
							if (!newProps) throw Error(formatProdErrorMessage(318));
							current = workInProgress.memoizedState;
							current = null !== current ? current.dehydrated : null;
							if (!current) throw Error(formatProdErrorMessage(557));
							current[internalInstanceKey] = workInProgress;
						} else resetHydrationState(), 0 === (workInProgress.flags & 128) && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
						bubbleProperties(workInProgress);
						current = !1;
					} else renderLanes = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = renderLanes), current = !0;
					if (!current) {
						if (workInProgress.flags & 256) return popSuspenseHandler(workInProgress), workInProgress;
						popSuspenseHandler(workInProgress);
						return null;
					}
					if (0 !== (workInProgress.flags & 128)) throw Error(formatProdErrorMessage(558));
				}
				bubbleProperties(workInProgress);
				return null;
			case 13:
				newProps = workInProgress.memoizedState;
				if (null === current || null !== current.memoizedState && null !== current.memoizedState.dehydrated) {
					type = popHydrationState(workInProgress);
					if (null !== newProps && null !== newProps.dehydrated) {
						if (null === current) {
							if (!type) throw Error(formatProdErrorMessage(318));
							type = workInProgress.memoizedState;
							type = null !== type ? type.dehydrated : null;
							if (!type) throw Error(formatProdErrorMessage(317));
							type[internalInstanceKey] = workInProgress;
						} else resetHydrationState(), 0 === (workInProgress.flags & 128) && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
						bubbleProperties(workInProgress);
						type = !1;
					} else type = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = type), type = !0;
					if (!type) {
						if (workInProgress.flags & 256) return popSuspenseHandler(workInProgress), workInProgress;
						popSuspenseHandler(workInProgress);
						return null;
					}
				}
				popSuspenseHandler(workInProgress);
				if (0 !== (workInProgress.flags & 128)) return workInProgress.lanes = renderLanes, workInProgress;
				renderLanes = null !== newProps;
				current = null !== current && null !== current.memoizedState;
				renderLanes && (newProps = workInProgress.child, type = null, null !== newProps.alternate && null !== newProps.alternate.memoizedState && null !== newProps.alternate.memoizedState.cachePool && (type = newProps.alternate.memoizedState.cachePool.pool), nextResource = null, null !== newProps.memoizedState && null !== newProps.memoizedState.cachePool && (nextResource = newProps.memoizedState.cachePool.pool), nextResource !== type && (newProps.flags |= 2048));
				renderLanes !== current && renderLanes && (workInProgress.child.flags |= 8192);
				scheduleRetryEffect(workInProgress, workInProgress.updateQueue);
				bubbleProperties(workInProgress);
				return null;
			case 4: return popHostContainer(), null === current && listenToAllSupportedEvents(workInProgress.stateNode.containerInfo), workInProgress.flags |= 67108864, bubbleProperties(workInProgress), null;
			case 10: return popProvider(workInProgress.type), bubbleProperties(workInProgress), null;
			case 19:
				popSuspenseListContext(workInProgress);
				newProps = workInProgress.memoizedState;
				if (null === newProps) return bubbleProperties(workInProgress), null;
				type = 0 !== (workInProgress.flags & 128);
				nextResource = newProps.rendering;
				if (null === nextResource) if (type) cutOffTailIfNeeded(newProps, !1);
				else {
					if (0 !== workInProgressRootExitStatus || null !== current && 0 !== (current.flags & 128)) for (current = workInProgress.child; null !== current;) {
						nextResource = findFirstSuspended(current);
						if (null !== nextResource) {
							workInProgress.flags |= 128;
							cutOffTailIfNeeded(newProps, !1);
							current = nextResource.updateQueue;
							workInProgress.updateQueue = current;
							scheduleRetryEffect(workInProgress, current);
							workInProgress.subtreeFlags = 0;
							current = renderLanes;
							for (renderLanes = workInProgress.child; null !== renderLanes;) resetWorkInProgress(renderLanes, current), renderLanes = renderLanes.sibling;
							pushSuspenseListContext(workInProgress, suspenseStackCursor.current & 1 | 2);
							isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
							return workInProgress.child;
						}
						current = current.sibling;
					}
					null !== newProps.tail && now() > workInProgressRootRenderTargetTime && (workInProgress.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress.lanes = 4194304);
				}
				else {
					if (!type) if (current = findFirstSuspended(nextResource), null !== current) {
						if (workInProgress.flags |= 128, type = !0, current = current.updateQueue, workInProgress.updateQueue = current, scheduleRetryEffect(workInProgress, current), cutOffTailIfNeeded(newProps, !0), null === newProps.tail && "collapsed" !== newProps.tailMode && "visible" !== newProps.tailMode && !nextResource.alternate && !isHydrating) return bubbleProperties(workInProgress), null;
					} else 2 * now() - newProps.renderingStartTime > workInProgressRootRenderTargetTime && 536870912 !== renderLanes && (workInProgress.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress.lanes = 4194304);
					newProps.isBackwards ? (nextResource.sibling = workInProgress.child, workInProgress.child = nextResource) : (current = newProps.last, null !== current ? current.sibling = nextResource : workInProgress.child = nextResource, newProps.last = nextResource);
				}
				if (null !== newProps.tail) {
					current = newProps.tail;
					a: {
						for (renderLanes = current; null !== renderLanes;) {
							if (null !== renderLanes.alternate) {
								renderLanes = !1;
								break a;
							}
							renderLanes = renderLanes.sibling;
						}
						renderLanes = !0;
					}
					newProps.rendering = current;
					newProps.tail = current.sibling;
					newProps.renderingStartTime = now();
					current.sibling = null;
					nextResource = suspenseStackCursor.current;
					nextResource = type ? nextResource & 1 | 2 : nextResource & 1;
					"visible" === newProps.tailMode || "collapsed" === newProps.tailMode || !renderLanes || isHydrating ? pushSuspenseListContext(workInProgress, nextResource) : (renderLanes = nextResource, push(suspenseHandlerStackCursor, workInProgress), push(suspenseStackCursor, renderLanes), null === shellBoundary && (shellBoundary = workInProgress));
					isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
					return current;
				}
				bubbleProperties(workInProgress);
				return null;
			case 22:
			case 23: return popSuspenseHandler(workInProgress), popHiddenContext(), newProps = null !== workInProgress.memoizedState, null !== current ? null !== current.memoizedState !== newProps && (workInProgress.flags |= 8192) : newProps && (workInProgress.flags |= 8192), newProps ? 0 !== (renderLanes & 536870912) && 0 === (workInProgress.flags & 128) && (bubbleProperties(workInProgress), workInProgress.subtreeFlags & 6 && (workInProgress.flags |= 8192)) : bubbleProperties(workInProgress), renderLanes = workInProgress.updateQueue, null !== renderLanes && scheduleRetryEffect(workInProgress, renderLanes.retryQueue), renderLanes = null, null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (renderLanes = current.memoizedState.cachePool.pool), newProps = null, null !== workInProgress.memoizedState && null !== workInProgress.memoizedState.cachePool && (newProps = workInProgress.memoizedState.cachePool.pool), newProps !== renderLanes && (workInProgress.flags |= 2048), null !== current && pop(resumedCache), null;
			case 24: return renderLanes = null, null !== current && (renderLanes = current.memoizedState.cache), workInProgress.memoizedState.cache !== renderLanes && (workInProgress.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress), null;
			case 25: return null;
			case 30: return workInProgress.flags |= 33554432, bubbleProperties(workInProgress), null;
		}
		throw Error(formatProdErrorMessage(156, workInProgress.tag));
	}
	function unwindWork(current, workInProgress) {
		popTreeContext(workInProgress);
		switch (workInProgress.tag) {
			case 1: return current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 3: return popProvider(CacheContext), popHostContainer(), current = workInProgress.flags, 0 !== (current & 65536) && 0 === (current & 128) ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 26:
			case 27:
			case 5: return popHostContext(workInProgress), null;
			case 31:
				if (null !== workInProgress.memoizedState) {
					popSuspenseHandler(workInProgress);
					if (null === workInProgress.alternate) throw Error(formatProdErrorMessage(340));
					resetHydrationState();
				}
				current = workInProgress.flags;
				return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 13:
				popSuspenseHandler(workInProgress);
				current = workInProgress.memoizedState;
				if (null !== current && null !== current.dehydrated) {
					if (null === workInProgress.alternate) throw Error(formatProdErrorMessage(340));
					resetHydrationState();
				}
				current = workInProgress.flags;
				return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 19: return popSuspenseListContext(workInProgress), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, current = workInProgress.memoizedState, null !== current && (current.rendering = null, current.tail = null), workInProgress.flags |= 4, workInProgress) : null;
			case 4: return popHostContainer(), null;
			case 10: return popProvider(workInProgress.type), null;
			case 22:
			case 23: return popSuspenseHandler(workInProgress), popHiddenContext(), null !== current && pop(resumedCache), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 24: return popProvider(CacheContext), null;
			case 25: return null;
			default: return null;
		}
	}
	function unwindInterruptedWork(current, interruptedWork) {
		popTreeContext(interruptedWork);
		switch (interruptedWork.tag) {
			case 3:
				popProvider(CacheContext);
				popHostContainer();
				break;
			case 26:
			case 27:
			case 5:
				popHostContext(interruptedWork);
				break;
			case 4:
				popHostContainer();
				break;
			case 31:
				null !== interruptedWork.memoizedState && popSuspenseHandler(interruptedWork);
				break;
			case 13:
				popSuspenseHandler(interruptedWork);
				break;
			case 19:
				popSuspenseListContext(interruptedWork);
				break;
			case 10:
				popProvider(interruptedWork.type);
				break;
			case 22:
			case 23:
				popSuspenseHandler(interruptedWork);
				popHiddenContext();
				null !== current && pop(resumedCache);
				break;
			case 24: popProvider(CacheContext);
		}
	}
	function commitHookEffectListMount(flags, finishedWork) {
		try {
			var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
			if (null !== lastEffect) {
				var firstEffect = lastEffect.next;
				updateQueue = firstEffect;
				do {
					if ((updateQueue.tag & flags) === flags) {
						lastEffect = void 0;
						var create = updateQueue.create, inst = updateQueue.inst;
						lastEffect = create();
						inst.destroy = lastEffect;
					}
					updateQueue = updateQueue.next;
				} while (updateQueue !== firstEffect);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
		try {
			var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
			if (null !== lastEffect) {
				var firstEffect = lastEffect.next;
				updateQueue = firstEffect;
				do {
					if ((updateQueue.tag & flags) === flags) {
						var inst = updateQueue.inst, destroy = inst.destroy;
						if (void 0 !== destroy) {
							inst.destroy = void 0;
							lastEffect = finishedWork;
							var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
							try {
								destroy_();
							} catch (error) {
								captureCommitPhaseError(lastEffect, nearestMountedAncestor, error);
							}
						}
					}
					updateQueue = updateQueue.next;
				} while (updateQueue !== firstEffect);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitClassCallbacks(finishedWork) {
		var updateQueue = finishedWork.updateQueue;
		if (null !== updateQueue) {
			var instance = finishedWork.stateNode;
			try {
				commitCallbacks(updateQueue, instance);
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
		}
	}
	function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
		instance.props = resolveClassComponentProps(current.type, current.memoizedProps);
		instance.state = current.memoizedState;
		try {
			instance.componentWillUnmount();
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		}
	}
	function safelyAttachRef(current, nearestMountedAncestor) {
		try {
			var ref = current.ref;
			if (null !== ref) {
				switch (current.tag) {
					case 26:
					case 27:
					case 5:
						var instanceToUse = current.stateNode;
						break;
					case 30:
						var instance = current.stateNode, name = getViewTransitionName(current.memoizedProps, instance);
						if (null === instance.ref || instance.ref.name !== name) instance.ref = createViewTransitionInstance(name);
						instanceToUse = instance.ref;
						break;
					case 7:
						if (null === current.stateNode) {
							var fragmentInstance = new FragmentInstance(current);
							traverseVisibleInstancesAndTextInstances(current.child, !1, addFragmentHandleToFiber, fragmentInstance, void 0, void 0);
							current.stateNode = fragmentInstance;
						}
						instanceToUse = current.stateNode;
						break;
					default: instanceToUse = current.stateNode;
				}
				"function" === typeof ref ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
			}
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		}
	}
	function safelyDetachRef(current, nearestMountedAncestor) {
		var ref = current.ref, refCleanup = current.refCleanup;
		if (null !== ref) if ("function" === typeof refCleanup) try {
			refCleanup();
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		} finally {
			current.refCleanup = null, current = current.alternate, null != current && (current.refCleanup = null);
		}
		else if ("function" === typeof ref) try {
			ref(null);
		} catch (error$148) {
			captureCommitPhaseError(current, nearestMountedAncestor, error$148);
		}
		else ref.current = null;
	}
	function commitNewChildToFragmentInstances(fiber, parentFragmentInstances) {
		if ((5 === fiber.tag || 27 === fiber.tag || 6 === fiber.tag) && null === fiber.alternate && null !== parentFragmentInstances) for (var i = 0; i < parentFragmentInstances.length; i++) commitNewChildToFragmentInstance(fiber.stateNode, parentFragmentInstances[i]);
	}
	function commitFragmentInstanceInsertionEffects(fiber) {
		for (var parent = fiber.return; null !== parent;) {
			isFragmentInstanceParent(parent) && commitNewChildToFragmentInstance(fiber.stateNode, parent.stateNode);
			if (isFragmentInstanceHostBoundary(parent)) break;
			parent = parent.return;
		}
	}
	function commitFragmentInstanceDeletionEffects(fiber) {
		for (var parent = fiber.return; null !== parent;) {
			isFragmentInstanceParent(parent) && deleteChildFromFragmentInstance(fiber.stateNode, parent.stateNode);
			if (isFragmentInstanceHostBoundary(parent)) break;
			parent = parent.return;
		}
	}
	function isFragmentInstanceHostBoundary(fiber) {
		return 5 === fiber.tag || 3 === fiber.tag || 27 === fiber.tag;
	}
	function isFragmentInstanceParent(fiber) {
		return fiber && 7 === fiber.tag && null !== fiber.stateNode;
	}
	function commitHostMount(finishedWork) {
		var type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
		try {
			a: switch (type) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					props.autoFocus && instance.focus();
					break a;
				case "img": props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitHostUpdate(finishedWork, newProps, oldProps) {
		try {
			var domElement = finishedWork.stateNode;
			updateProperties(domElement, finishedWork.type, oldProps, newProps);
			domElement[internalPropsKey] = newProps;
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function isHostParent(fiber) {
		return 5 === fiber.tag || 3 === fiber.tag || 26 === fiber.tag || 27 === fiber.tag && isSingletonScope(fiber.type) || 4 === fiber.tag;
	}
	function getHostSibling(fiber) {
		a: for (;;) {
			for (; null === fiber.sibling;) {
				if (null === fiber.return || isHostParent(fiber.return)) return null;
				fiber = fiber.return;
			}
			fiber.sibling.return = fiber.return;
			for (fiber = fiber.sibling; 5 !== fiber.tag && 6 !== fiber.tag && 18 !== fiber.tag;) {
				if (27 === fiber.tag && isSingletonScope(fiber.type)) continue a;
				if (fiber.flags & 2) continue a;
				if (null === fiber.child || 4 === fiber.tag) continue a;
				else fiber.child.return = fiber, fiber = fiber.child;
			}
			if (!(fiber.flags & 2)) return fiber.stateNode;
		}
	}
	function insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances) {
		var tag = node.tag;
		if (5 === tag || 6 === tag) tag = node.stateNode, before ? (9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent).insertBefore(tag, before) : (before = 9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent, before.appendChild(tag), parent = parent._reactRootContainer, null !== parent && void 0 !== parent || null !== before.onclick || (before.onclick = noop$1)), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = !0;
		else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode, before = null)), node = node.child, null !== node)) for (insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances), node = node.sibling; null !== node;) insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances), node = node.sibling;
	}
	function insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances) {
		var tag = node.tag;
		if (5 === tag || 6 === tag) tag = node.stateNode, before ? parent.insertBefore(tag, before) : parent.appendChild(tag), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = !0;
		else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode)), node = node.child, null !== node)) for (insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances), node = node.sibling; null !== node;) insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances), node = node.sibling;
	}
	function commitHostSingletonAcquisition(finishedWork) {
		var singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
		try {
			for (var type = finishedWork.type, attributes = singleton.attributes; attributes.length;) singleton.removeAttributeNode(attributes[0]);
			setInitialProperties(singleton, type, props);
			singleton[internalInstanceKey] = finishedWork;
			singleton[internalPropsKey] = props;
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	var shouldStartViewTransition = !1, appearingViewTransitions = null;
	function trackEnterViewTransitions(placement) {
		if (30 === placement.tag || 0 !== (placement.subtreeFlags & 33554432)) shouldStartViewTransition = !0;
	}
	var viewTransitionCancelableChildren = null;
	function pushViewTransitionCancelableScope() {
		var prevChildren = viewTransitionCancelableChildren;
		viewTransitionCancelableChildren = null;
		return prevChildren;
	}
	var viewTransitionHostInstanceIdx = 0;
	function applyViewTransitionToHostInstances(fiber, name, className, collectMeasurements, stopAtNestedViewTransitions) {
		viewTransitionHostInstanceIdx = 0;
		return applyViewTransitionToHostInstancesRecursive(fiber.child, name, className, collectMeasurements, stopAtNestedViewTransitions);
	}
	function applyViewTransitionToHostInstancesRecursive(child, name, className, collectMeasurements, stopAtNestedViewTransitions) {
		for (var inViewport = !1; null !== child;) {
			if (5 === child.tag) {
				var instance = child.stateNode;
				if (null !== collectMeasurements) {
					var measurement = measureInstance(instance);
					collectMeasurements.push(measurement);
					measurement.view && (inViewport = !0);
				} else inViewport || measureInstance(instance).view && (inViewport = !0);
				shouldStartViewTransition = !0;
				applyViewTransitionName(instance, 0 === viewTransitionHostInstanceIdx ? name : name + "_" + viewTransitionHostInstanceIdx, className);
				viewTransitionHostInstanceIdx++;
			} else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions || applyViewTransitionToHostInstancesRecursive(child.child, name, className, collectMeasurements, stopAtNestedViewTransitions) && (inViewport = !0);
			child = child.sibling;
		}
		return inViewport;
	}
	function restoreViewTransitionOnHostInstances(child, stopAtNestedViewTransitions) {
		for (; null !== child;) {
			if (5 === child.tag) restoreViewTransitionName(child.stateNode, child.memoizedProps);
			else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions || restoreViewTransitionOnHostInstances(child.child, stopAtNestedViewTransitions);
			child = child.sibling;
		}
	}
	function commitAppearingPairViewTransitions(placement) {
		if (0 !== (placement.subtreeFlags & 18874368)) for (placement = placement.child; null !== placement;) {
			if (22 !== placement.tag || null === placement.memoizedState) {
				if (commitAppearingPairViewTransitions(placement), 30 === placement.tag && 0 !== (placement.flags & 18874368) && placement.stateNode.paired) {
					var props = placement.memoizedProps;
					if (null == props.name || "auto" === props.name) throw Error(formatProdErrorMessage(544));
					var name = props.name;
					props = getViewTransitionClassName(props.default, props.share);
					"none" !== props && (applyViewTransitionToHostInstances(placement, name, props, null, !1) || restoreViewTransitionOnHostInstances(placement.child, !1));
				}
			}
			placement = placement.sibling;
		}
	}
	function commitEnterViewTransitions(placement, gesture) {
		if (30 === placement.tag) {
			var state = placement.stateNode, props = placement.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, state.paired ? props.share : props.enter);
			"none" !== className ? applyViewTransitionToHostInstances(placement, name, className, null, !1) ? (commitAppearingPairViewTransitions(placement), state.paired || gesture || scheduleViewTransitionEvent(placement, props.onEnter)) : restoreViewTransitionOnHostInstances(placement.child, !1) : commitAppearingPairViewTransitions(placement);
		} else if (0 !== (placement.subtreeFlags & 33554432)) for (placement = placement.child; null !== placement;) commitEnterViewTransitions(placement, gesture), placement = placement.sibling;
		else commitAppearingPairViewTransitions(placement);
	}
	function commitDeletedPairViewTransitions(deletion) {
		if (null !== appearingViewTransitions && 0 !== appearingViewTransitions.size) {
			var pairs = appearingViewTransitions;
			if (0 !== (deletion.subtreeFlags & 18874368)) for (deletion = deletion.child; null !== deletion;) {
				if (22 !== deletion.tag || null === deletion.memoizedState) {
					if (30 === deletion.tag && 0 !== (deletion.flags & 18874368)) {
						var props = deletion.memoizedProps, name = props.name;
						if (null != name && "auto" !== name) {
							var pair = pairs.get(name);
							if (void 0 !== pair) {
								var className = getViewTransitionClassName(props.default, props.share);
								"none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, !1) ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, scheduleViewTransitionEvent(deletion, props.onShare)) : restoreViewTransitionOnHostInstances(deletion.child, !1));
								pairs.delete(name);
								if (0 === pairs.size) break;
							}
						}
					}
					commitDeletedPairViewTransitions(deletion);
				}
				deletion = deletion.sibling;
			}
		}
	}
	function commitExitViewTransitions(deletion) {
		if (30 === deletion.tag) {
			var props = deletion.memoizedProps, name = getViewTransitionName(props, deletion.stateNode), pair = null !== appearingViewTransitions ? appearingViewTransitions.get(name) : void 0, className = getViewTransitionClassName(props.default, void 0 !== pair ? props.share : props.exit);
			"none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, !1) ? void 0 !== pair ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, appearingViewTransitions.delete(name), scheduleViewTransitionEvent(deletion, props.onShare)) : scheduleViewTransitionEvent(deletion, props.onExit) : restoreViewTransitionOnHostInstances(deletion.child, !1));
			null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
		} else if (0 !== (deletion.subtreeFlags & 33554432)) for (deletion = deletion.child; null !== deletion;) commitExitViewTransitions(deletion), deletion = deletion.sibling;
		else null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
	}
	function commitNestedViewTransitions(changedParent) {
		for (changedParent = changedParent.child; null !== changedParent;) {
			if (30 === changedParent.tag) {
				var props = changedParent.memoizedProps, name = getViewTransitionName(props, changedParent.stateNode);
				props = getViewTransitionClassName(props.default, props.update);
				changedParent.flags &= -5;
				"none" !== props && applyViewTransitionToHostInstances(changedParent, name, props, changedParent.memoizedState = [], !1);
			} else 0 !== (changedParent.subtreeFlags & 33554432) && commitNestedViewTransitions(changedParent);
			changedParent = changedParent.sibling;
		}
	}
	function restorePairedViewTransitions(parent) {
		if (0 !== (parent.subtreeFlags & 18874368)) for (parent = parent.child; null !== parent;) {
			if (22 !== parent.tag || null === parent.memoizedState) {
				if (30 === parent.tag && 0 !== (parent.flags & 18874368)) {
					var instance = parent.stateNode;
					null !== instance.paired && (instance.paired = null, restoreViewTransitionOnHostInstances(parent.child, !1));
				}
				restorePairedViewTransitions(parent);
			}
			parent = parent.sibling;
		}
	}
	function restoreEnterOrExitViewTransitions(fiber) {
		if (30 === fiber.tag) fiber.stateNode.paired = null, restoreViewTransitionOnHostInstances(fiber.child, !1), restorePairedViewTransitions(fiber);
		else if (0 !== (fiber.subtreeFlags & 33554432)) for (fiber = fiber.child; null !== fiber;) restoreEnterOrExitViewTransitions(fiber), fiber = fiber.sibling;
		else restorePairedViewTransitions(fiber);
	}
	function restoreNestedViewTransitions(changedParent) {
		for (changedParent = changedParent.child; null !== changedParent;) 30 === changedParent.tag ? restoreViewTransitionOnHostInstances(changedParent.child, !1) : 0 !== (changedParent.subtreeFlags & 33554432) && restoreNestedViewTransitions(changedParent), changedParent = changedParent.sibling;
	}
	function measureViewTransitionHostInstancesRecursive(parentViewTransition, child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) {
		for (var inViewport = !1; null !== child;) {
			if (5 === child.tag) {
				var instance = child.stateNode;
				if (null !== previousMeasurements && viewTransitionHostInstanceIdx < previousMeasurements.length) {
					var previousMeasurement = previousMeasurements[viewTransitionHostInstanceIdx], nextMeasurement = measureInstance(instance);
					if (previousMeasurement.view || nextMeasurement.view) inViewport = !0;
					var JSCompiler_temp;
					if (JSCompiler_temp = 0 === (parentViewTransition.flags & 4)) if (nextMeasurement.clip) JSCompiler_temp = !0;
					else {
						JSCompiler_temp = previousMeasurement.rect;
						var newRect = nextMeasurement.rect;
						JSCompiler_temp = JSCompiler_temp.y !== newRect.y || JSCompiler_temp.x !== newRect.x || JSCompiler_temp.height !== newRect.height || JSCompiler_temp.width !== newRect.width;
					}
					JSCompiler_temp && (parentViewTransition.flags |= 4);
					nextMeasurement.abs ? nextMeasurement = !previousMeasurement.abs : (previousMeasurement = previousMeasurement.rect, nextMeasurement = nextMeasurement.rect, nextMeasurement = previousMeasurement.height !== nextMeasurement.height || previousMeasurement.width !== nextMeasurement.width);
					nextMeasurement && (parentViewTransition.flags |= 32);
				} else parentViewTransition.flags |= 32;
				0 !== (parentViewTransition.flags & 4) && applyViewTransitionName(instance, 0 === viewTransitionHostInstanceIdx ? newName : newName + "_" + viewTransitionHostInstanceIdx, className);
				inViewport && 0 !== (parentViewTransition.flags & 4) || (null === viewTransitionCancelableChildren && (viewTransitionCancelableChildren = []), viewTransitionCancelableChildren.push(instance, 0 === viewTransitionHostInstanceIdx ? oldName : oldName + "_" + viewTransitionHostInstanceIdx, child.memoizedProps));
				viewTransitionHostInstanceIdx++;
			} else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions ? parentViewTransition.flags |= child.flags & 32 : measureViewTransitionHostInstancesRecursive(parentViewTransition, child.child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) && (inViewport = !0);
			child = child.sibling;
		}
		return inViewport;
	}
	function measureNestedViewTransitions(changedParent, gesture) {
		for (changedParent = changedParent.child; null !== changedParent;) {
			if (30 === changedParent.tag) {
				var props = changedParent.memoizedProps, state = changedParent.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, props.update);
				if (gesture) {
					state = state.clones;
					var previousMeasurements = null === state ? null : state.map(measureClonedInstance);
				} else previousMeasurements = changedParent.memoizedState, changedParent.memoizedState = null;
				state = changedParent;
				var child = changedParent.child;
				viewTransitionHostInstanceIdx = 0;
				name = measureViewTransitionHostInstancesRecursive(state, child, name, name, className, previousMeasurements, !1);
				0 !== (changedParent.flags & 4) && name && (gesture || scheduleViewTransitionEvent(changedParent, props.onUpdate));
			} else 0 !== (changedParent.subtreeFlags & 33554432) && measureNestedViewTransitions(changedParent, gesture);
			changedParent = changedParent.sibling;
		}
	}
	var offscreenSubtreeIsHidden = !1, offscreenSubtreeWasHidden = !1, offscreenDirectParentIsHidden = !1, needsFormReset = !1, PossiblyWeakSet = "function" === typeof WeakSet ? WeakSet : Set, nextEffect = null, viewTransitionContextChanged = !1, inUpdateViewTransition = !1, rootViewTransitionAffected = !1, rootViewTransitionNameCanceled = !1;
	function commitBeforeMutationEffects(root, firstChild, committedLanes) {
		root = root.containerInfo;
		eventsEnabled = _enabled;
		root = getActiveElementDeep(root);
		if (hasSelectionCapabilities(root)) {
			if ("selectionStart" in root) var JSCompiler_temp = {
				start: root.selectionStart,
				end: root.selectionEnd
			};
			else a: {
				JSCompiler_temp = (JSCompiler_temp = root.ownerDocument) && JSCompiler_temp.defaultView || window;
				var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
				if (selection && 0 !== selection.rangeCount) {
					JSCompiler_temp = selection.anchorNode;
					var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
					selection = selection.focusOffset;
					try {
						JSCompiler_temp.nodeType, focusNode.nodeType;
					} catch (e$21) {
						JSCompiler_temp = null;
						break a;
					}
					var length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root, parentNode = null;
					b: for (;;) {
						for (var next;;) {
							node !== JSCompiler_temp || 0 !== anchorOffset && 3 !== node.nodeType || (start = length + anchorOffset);
							node !== focusNode || 0 !== selection && 3 !== node.nodeType || (end = length + selection);
							3 === node.nodeType && (length += node.nodeValue.length);
							if (null === (next = node.firstChild)) break;
							parentNode = node;
							node = next;
						}
						for (;;) {
							if (node === root) break b;
							parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start = length);
							parentNode === focusNode && ++indexWithinFocus === selection && (end = length);
							if (null !== (next = node.nextSibling)) break;
							node = parentNode;
							parentNode = node.parentNode;
						}
						node = next;
					}
					JSCompiler_temp = -1 === start || -1 === end ? null : {
						start,
						end
					};
				} else JSCompiler_temp = null;
			}
			JSCompiler_temp = JSCompiler_temp || {
				start: 0,
				end: 0
			};
		} else JSCompiler_temp = null;
		selectionInformation = {
			focusedElem: root,
			selectionRange: JSCompiler_temp
		};
		_enabled = !1;
		committedLanes = (committedLanes & 335544064) === committedLanes;
		nextEffect = firstChild;
		for (firstChild = committedLanes ? 9270 : 1024; null !== nextEffect;) {
			root = nextEffect;
			if (committedLanes && (JSCompiler_temp = root.deletions, null !== JSCompiler_temp)) for (anchorOffset = 0; anchorOffset < JSCompiler_temp.length; anchorOffset++) committedLanes && commitExitViewTransitions(JSCompiler_temp[anchorOffset]);
			if (null === root.alternate && 0 !== (root.flags & 2)) committedLanes && trackEnterViewTransitions(root), commitBeforeMutationEffects_complete(committedLanes);
			else {
				if (22 === root.tag) {
					if (JSCompiler_temp = root.alternate, null !== root.memoizedState) {
						null !== JSCompiler_temp && null === JSCompiler_temp.memoizedState && committedLanes && commitExitViewTransitions(JSCompiler_temp);
						commitBeforeMutationEffects_complete(committedLanes);
						continue;
					} else if (null !== JSCompiler_temp && null !== JSCompiler_temp.memoizedState) {
						committedLanes && trackEnterViewTransitions(root);
						commitBeforeMutationEffects_complete(committedLanes);
						continue;
					}
				}
				JSCompiler_temp = root.child;
				0 !== (root.subtreeFlags & firstChild) && null !== JSCompiler_temp ? (JSCompiler_temp.return = root, nextEffect = JSCompiler_temp) : (committedLanes && commitNestedViewTransitions(root), commitBeforeMutationEffects_complete(committedLanes));
			}
		}
		appearingViewTransitions = null;
	}
	function commitBeforeMutationEffects_complete(isViewTransitionEligible$jscomp$0) {
		for (; null !== nextEffect;) {
			var fiber = nextEffect, isViewTransitionEligible = isViewTransitionEligible$jscomp$0, current = fiber.alternate, flags = fiber.flags;
			switch (fiber.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (0 !== (flags & 1024) && null !== current) {
						isViewTransitionEligible = void 0;
						flags = current.memoizedProps;
						current = current.memoizedState;
						var instance = fiber.stateNode;
						try {
							var resolvedPrevProps = resolveClassComponentProps(fiber.type, flags);
							isViewTransitionEligible = instance.getSnapshotBeforeUpdate(resolvedPrevProps, current);
							instance.__reactInternalSnapshotBeforeUpdate = isViewTransitionEligible;
						} catch (error) {
							captureCommitPhaseError(fiber, fiber.return, error);
						}
					}
					break;
				case 3:
					if (0 !== (flags & 1024)) {
						if (current = fiber.stateNode.containerInfo, isViewTransitionEligible = current.nodeType, 9 === isViewTransitionEligible) clearContainerSparingly(current);
						else if (1 === isViewTransitionEligible) switch (current.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								clearContainerSparingly(current);
								break;
							default: current.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					isViewTransitionEligible && null !== current && (isViewTransitionEligible = getViewTransitionName(current.memoizedProps, current.stateNode), flags = fiber.memoizedProps, flags = getViewTransitionClassName(flags.default, flags.update), "none" !== flags && applyViewTransitionToHostInstances(current, isViewTransitionEligible, flags, current.memoizedState = [], !0));
					break;
				default: if (0 !== (flags & 1024)) throw Error(formatProdErrorMessage(163));
			}
			current = fiber.sibling;
			if (null !== current) {
				current.return = fiber.return;
				nextEffect = current;
				break;
			}
			nextEffect = fiber.return;
		}
	}
	function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
		var flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitHookEffectListMount(5, finishedWork);
				break;
			case 1:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				if (flags & 4) if (finishedRoot = finishedWork.stateNode, null === current) try {
					finishedRoot.componentDidMount();
				} catch (error) {
					captureCommitPhaseError(finishedWork, finishedWork.return, error);
				}
				else {
					var prevProps = resolveClassComponentProps(finishedWork.type, current.memoizedProps);
					current = current.memoizedState;
					try {
						finishedRoot.componentDidUpdate(prevProps, current, finishedRoot.__reactInternalSnapshotBeforeUpdate);
					} catch (error$146) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error$146);
					}
				}
				flags & 64 && commitClassCallbacks(finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 3:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				if (flags & 64 && (finishedRoot = finishedWork.updateQueue, null !== finishedRoot)) {
					current = null;
					if (null !== finishedWork.child) switch (finishedWork.child.tag) {
						case 27:
						case 5:
							current = finishedWork.child.stateNode;
							break;
						case 1: current = finishedWork.child.stateNode;
					}
					try {
						commitCallbacks(finishedRoot, current);
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				break;
			case 27: null === current && flags & 4 && commitHostSingletonAcquisition(finishedWork);
			case 26:
			case 5:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				null === current && flags & 4 && commitHostMount(finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 12:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				break;
			case 31:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
				break;
			case 13:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
				flags & 64 && (finishedRoot = finishedWork.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot && (finishedWork = retryDehydratedSuspenseBoundary.bind(null, finishedWork), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
				break;
			case 22:
				flags = null !== finishedWork.memoizedState || offscreenSubtreeIsHidden;
				if (!flags) {
					var newOffscreenSubtreeWasHidden = null !== current && null !== current.memoizedState || offscreenSubtreeWasHidden;
					current = offscreenSubtreeIsHidden;
					prevProps = offscreenSubtreeWasHidden;
					offscreenSubtreeIsHidden = flags;
					(offscreenSubtreeWasHidden = newOffscreenSubtreeWasHidden) && !prevProps ? (flags = 2, 0 !== (finishedWork.subtreeFlags & 8772) && (flags |= 1), recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, flags)) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
					offscreenSubtreeIsHidden = current;
					offscreenSubtreeWasHidden = prevProps;
				}
				break;
			case 30:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 7: flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
			default: recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
		}
	}
	function hideOrUnhideAllChildren(parentFiber, isHidden) {
		for (parentFiber = parentFiber.child; null !== parentFiber;) hideOrUnhideAllChildrenOnFiber(parentFiber, isHidden), parentFiber = parentFiber.sibling;
	}
	function hideOrUnhideAllChildrenOnFiber(fiber, isHidden) {
		switch (fiber.tag) {
			case 5:
			case 26:
				try {
					var instance = fiber.stateNode;
					if (isHidden) {
						var style = instance.style;
						"function" === typeof style.setProperty ? style.setProperty("display", "none", "important") : style.display = "none";
					} else {
						var instance$jscomp$0 = fiber.stateNode, styleProp = fiber.memoizedProps.style, display = void 0 !== styleProp && null !== styleProp && styleProp.hasOwnProperty("display") ? styleProp.display : null;
						instance$jscomp$0.style.display = null == display || "boolean" === typeof display ? "" : ("" + display).trim();
					}
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				hideOrUnhideNearestPortals(fiber, isHidden);
				break;
			case 6:
				try {
					fiber.stateNode.nodeValue = isHidden ? "" : fiber.memoizedProps, viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				break;
			case 18:
				try {
					var instance$jscomp$1 = fiber.stateNode;
					isHidden ? hideOrUnhideDehydratedBoundary(instance$jscomp$1, !0) : hideOrUnhideDehydratedBoundary(fiber.stateNode, !1);
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				break;
			case 22:
			case 23:
				null === fiber.memoizedState && hideOrUnhideAllChildren(fiber, isHidden);
				break;
			default: hideOrUnhideAllChildren(fiber, isHidden);
		}
	}
	function hideOrUnhideNearestPortals(parentFiber, isHidden$jscomp$0) {
		if (parentFiber.subtreeFlags & 67108864) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			a: {
				var fiber = parentFiber, isHidden = isHidden$jscomp$0;
				switch (fiber.tag) {
					case 4:
						hideOrUnhideAllChildrenOnFiber(fiber, isHidden);
						break a;
					case 22:
						null === fiber.memoizedState && hideOrUnhideNearestPortals(fiber, isHidden);
						break a;
					default: hideOrUnhideNearestPortals(fiber, isHidden);
				}
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function detachFiberAfterEffects(fiber) {
		var alternate = fiber.alternate;
		null !== alternate && (fiber.alternate = null, detachFiberAfterEffects(alternate));
		fiber.child = null;
		fiber.deletions = null;
		fiber.sibling = null;
		5 === fiber.tag && (alternate = fiber.stateNode, null !== alternate && detachDeletedInstance(alternate));
		fiber.stateNode = null;
		fiber.return = null;
		fiber.dependencies = null;
		fiber.memoizedProps = null;
		fiber.memoizedState = null;
		fiber.pendingProps = null;
		fiber.stateNode = null;
		fiber.updateQueue = null;
	}
	var hostParent = null, hostParentIsContainer = !1;
	function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
		for (parent = parent.child; null !== parent;) commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent), parent = parent.sibling;
	}
	function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
		if (injectedHook && "function" === typeof injectedHook.onCommitFiberUnmount) try {
			injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
		} catch (err) {}
		switch (deletedFiber.tag) {
			case 26:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && !offscreenSubtreeWasHidden && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
				break;
			case 27:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				commitFragmentInstanceDeletionEffects(deletedFiber);
				var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
				isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = !1);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				releaseSingletonInstance(deletedFiber.stateNode, deletedFiber.type, deletedFiber.memoizedProps);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				break;
			case 5: offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), commitFragmentInstanceDeletionEffects(deletedFiber);
			case 6:
				6 === deletedFiber.tag && commitFragmentInstanceDeletionEffects(deletedFiber);
				prevHostParent = hostParent;
				prevHostParentIsContainer = hostParentIsContainer;
				hostParent = null;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				if (null !== hostParent) if (hostParentIsContainer) try {
					(9 === hostParent.nodeType ? hostParent.body : "HTML" === hostParent.nodeName ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode), viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
				}
				else try {
					hostParent.removeChild(deletedFiber.stateNode), viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
				}
				break;
			case 18:
				null !== hostParent && (hostParentIsContainer ? (finishedRoot = hostParent, clearHydrationBoundary(9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, deletedFiber.stateNode), retryIfBlockedOn(finishedRoot)) : clearHydrationBoundary(hostParent, deletedFiber.stateNode));
				break;
			case 4:
				prevHostParent = hostParent;
				prevHostParentIsContainer = hostParentIsContainer;
				hostParent = deletedFiber.stateNode.containerInfo;
				hostParentIsContainer = !0;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor);
				offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 1:
				offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, "function" === typeof prevHostParent.componentWillUnmount && safelyCallComponentWillUnmount(deletedFiber, nearestMountedAncestor, prevHostParent));
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 21:
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 22:
				offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || null !== deletedFiber.memoizedState;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				offscreenSubtreeWasHidden = prevHostParent;
				break;
			case 30:
				safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 7:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			default: recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
		}
	}
	function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
		if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot))) {
			finishedRoot = finishedRoot.dehydrated;
			try {
				retryIfBlockedOn(finishedRoot);
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
		}
	}
	function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
		if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot)))) try {
			retryIfBlockedOn(finishedRoot);
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function getRetryCache(finishedWork) {
		switch (finishedWork.tag) {
			case 31:
			case 13:
			case 19:
				var retryCache = finishedWork.stateNode;
				null === retryCache && (retryCache = finishedWork.stateNode = new PossiblyWeakSet());
				return retryCache;
			case 22: return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, null === retryCache && (retryCache = finishedWork._retryCache = new PossiblyWeakSet()), retryCache;
			default: throw Error(formatProdErrorMessage(435, finishedWork.tag));
		}
	}
	function attachSuspenseRetryListeners(finishedWork, wakeables) {
		var retryCache = getRetryCache(finishedWork);
		wakeables.forEach(function(wakeable) {
			if (!retryCache.has(wakeable)) {
				retryCache.add(wakeable);
				var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
				wakeable.then(retry, retry);
			}
		});
	}
	function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber, lanes) {
		var deletions = parentFiber.deletions;
		if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
			var childToDelete = deletions[i], root = root$jscomp$0, returnFiber = parentFiber, parent = returnFiber;
			a: for (; null !== parent;) {
				switch (parent.tag) {
					case 27:
						if (isSingletonScope(parent.type)) {
							hostParent = parent.stateNode;
							hostParentIsContainer = !1;
							break a;
						}
						break;
					case 5:
						hostParent = parent.stateNode;
						hostParentIsContainer = !1;
						break a;
					case 3:
					case 4:
						hostParent = parent.stateNode.containerInfo;
						hostParentIsContainer = !0;
						break a;
				}
				parent = parent.return;
			}
			if (null === hostParent) throw Error(formatProdErrorMessage(160));
			commitDeletionEffectsOnFiber(root, returnFiber, childToDelete);
			hostParent = null;
			hostParentIsContainer = !1;
			root = childToDelete.alternate;
			null !== root && (root.return = null);
			childToDelete.return = null;
		}
		if (parentFiber.subtreeFlags & 13886) for (parentFiber = parentFiber.child; null !== parentFiber;) commitMutationEffectsOnFiber(parentFiber, root$jscomp$0, lanes), parentFiber = parentFiber.sibling;
	}
	var currentHoistableRoot = null;
	function commitMutationEffectsOnFiber(finishedWork, root, lanes) {
		var current = finishedWork.alternate, flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (flags & 4 && (current = finishedWork.updateQueue, current = null !== current ? current.events : null, null !== current)) for (var ii = 0; ii < current.length; ii++) {
					var _eventPayloads$ii2 = current[ii];
					_eventPayloads$ii2.ref.impl = _eventPayloads$ii2.nextImpl;
				}
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
				break;
			case 1:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, null !== finishedWork && (root = finishedWork.callbacks, null !== root && (lanes = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = null === lanes ? root : lanes.concat(root))));
				break;
			case 26:
				ii = currentHoistableRoot;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				if (flags & 4) if (flags = null !== current ? current.memoizedState : null, lanes = finishedWork.memoizedState, null === current) if (null === lanes) if (null === finishedWork.stateNode) if (offscreenSubtreeIsHidden) finishedWork.stateNode = createHoistableInstance(finishedWork.type, finishedWork.memoizedProps, root.containerInfo, finishedWork);
				else {
					a: {
						root = finishedWork.type;
						lanes = finishedWork.memoizedProps;
						flags = ii.ownerDocument || ii;
						b: switch (root) {
							case "title":
								current = flags.getElementsByTagName("title")[0];
								if (!current || current[internalHoistableMarker] || current[internalInstanceKey] || "http://www.w3.org/2000/svg" === current.namespaceURI || current.hasAttribute("itemprop")) current = flags.createElement(root), flags.head.insertBefore(current, flags.querySelector("head > title"));
								setInitialProperties(current, root, lanes);
								current[internalInstanceKey] = finishedWork;
								markNodeAsHoistable(current);
								root = current;
								break a;
							case "link":
								if (ii = getHydratableHoistableCache("link", "href", flags).get(root + (lanes.href || ""))) {
									for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++) if (current = ii[_eventPayloads$ii2], current.getAttribute("href") === (null == lanes.href || "" === lanes.href ? null : lanes.href) && current.getAttribute("rel") === (null == lanes.rel ? null : lanes.rel) && current.getAttribute("title") === (null == lanes.title ? null : lanes.title) && current.getAttribute("crossorigin") === (null == lanes.crossOrigin ? null : lanes.crossOrigin)) {
										ii.splice(_eventPayloads$ii2, 1);
										break b;
									}
								}
								current = flags.createElement(root);
								setInitialProperties(current, root, lanes);
								flags.head.appendChild(current);
								break;
							case "meta":
								if (ii = getHydratableHoistableCache("meta", "content", flags).get(root + (lanes.content || ""))) {
									for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++) if (current = ii[_eventPayloads$ii2], current.getAttribute("content") === (null == lanes.content ? null : "" + lanes.content) && current.getAttribute("name") === (null == lanes.name ? null : lanes.name) && current.getAttribute("property") === (null == lanes.property ? null : lanes.property) && current.getAttribute("http-equiv") === (null == lanes.httpEquiv ? null : lanes.httpEquiv) && current.getAttribute("charset") === (null == lanes.charSet ? null : lanes.charSet)) {
										ii.splice(_eventPayloads$ii2, 1);
										break b;
									}
								}
								current = flags.createElement(root);
								setInitialProperties(current, root, lanes);
								flags.head.appendChild(current);
								break;
							default: throw Error(formatProdErrorMessage(468, root));
						}
						current[internalInstanceKey] = finishedWork;
						markNodeAsHoistable(current);
						root = current;
					}
					finishedWork.stateNode = root;
				}
				else offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode);
				else finishedWork.stateNode = acquireResource(ii, lanes, finishedWork.memoizedProps);
				else flags !== lanes ? (null === flags ? (root = current.stateNode, null === root || offscreenSubtreeWasHidden || root.parentNode.removeChild(root)) : flags.count--, null === lanes ? offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode) : acquireResource(ii, lanes, finishedWork.memoizedProps)) : null === lanes && null !== finishedWork.stateNode && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
				break;
			case 27:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				null !== current && flags & 4 && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
				break;
			case 5:
				ii = offscreenDirectParentIsHidden;
				offscreenDirectParentIsHidden = !1;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				offscreenDirectParentIsHidden = ii;
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				if (finishedWork.flags & 32) {
					root = finishedWork.stateNode;
					try {
						setTextContent(root, ""), viewTransitionMutationContext = !0;
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				flags & 4 && null != finishedWork.stateNode && (root = finishedWork.memoizedProps, commitHostUpdate(finishedWork, root, null !== current ? current.memoizedProps : root));
				flags & 1024 && (needsFormReset = !0);
				break;
			case 6:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				if (flags & 4) {
					if (null === finishedWork.stateNode) throw Error(formatProdErrorMessage(162));
					root = finishedWork.memoizedProps;
					lanes = finishedWork.stateNode;
					try {
						lanes.nodeValue = root, viewTransitionMutationContext = !0;
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				break;
			case 3:
				viewTransitionMutationContext = !1;
				tagCaches = null;
				ii = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(root.containerInfo);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				currentHoistableRoot = ii;
				commitReconciliationEffects(finishedWork);
				if (flags & 4 && null !== current && current.memoizedState.isDehydrated) try {
					retryIfBlockedOn(root.containerInfo);
				} catch (error) {
					captureCommitPhaseError(finishedWork, finishedWork.return, error);
				}
				needsFormReset && (needsFormReset = !1, recursivelyResetForms(finishedWork));
				viewTransitionMutationContext = !1;
				break;
			case 4:
				flags = offscreenDirectParentIsHidden;
				offscreenDirectParentIsHidden = offscreenSubtreeIsHidden;
				current = pushMutationContext();
				ii = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(finishedWork.stateNode.containerInfo);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				currentHoistableRoot = ii;
				viewTransitionMutationContext && inUpdateViewTransition && (rootViewTransitionAffected = !0);
				viewTransitionMutationContext = current;
				offscreenDirectParentIsHidden = flags;
				break;
			case 12:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				break;
			case 31:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 13:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				finishedWork.child.flags & 8192 && null !== finishedWork.memoizedState !== (null !== current && null !== current.memoizedState) && (globalMostRecentFallbackTime = now());
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 22:
				ii = null !== finishedWork.memoizedState;
				_eventPayloads$ii2 = null !== current && null !== current.memoizedState;
				var prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden, prevOffscreenDirectParentIsHidden$166 = offscreenDirectParentIsHidden;
				offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || ii;
				offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166 || ii;
				offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || _eventPayloads$ii2;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
				offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166;
				offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden;
				commitReconciliationEffects(finishedWork);
				flags & 8192 && (root = finishedWork.stateNode, root._visibility = ii ? root._visibility & -2 : root._visibility | 1, !ii || null === current || _eventPayloads$ii2 || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || (root = _eventPayloads$ii2 || offscreenSubtreeWasHidden, lanes = offscreenSubtreeIsHidden, current = offscreenSubtreeWasHidden, offscreenSubtreeIsHidden = ii || offscreenSubtreeIsHidden, offscreenSubtreeWasHidden = root, recursivelyTraverseDisappearLayoutEffects(finishedWork, 2), offscreenSubtreeIsHidden = lanes, offscreenSubtreeWasHidden = current), !ii && offscreenDirectParentIsHidden || hideOrUnhideAllChildren(finishedWork, ii));
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (lanes = root.retryQueue, null !== lanes && (root.retryQueue = null, attachSuspenseRetryListeners(finishedWork, lanes))));
				break;
			case 19:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 30:
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				flags = pushMutationContext();
				ii = inUpdateViewTransition;
				_eventPayloads$ii2 = (lanes & 335544064) === lanes;
				prevOffscreenSubtreeIsHidden = finishedWork.memoizedProps;
				inUpdateViewTransition = _eventPayloads$ii2 && "none" !== getViewTransitionClassName(prevOffscreenSubtreeIsHidden.default, prevOffscreenSubtreeIsHidden.update);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				_eventPayloads$ii2 && null !== current && viewTransitionMutationContext && (finishedWork.flags |= 4);
				inUpdateViewTransition = ii;
				viewTransitionMutationContext = flags;
				break;
			case 21: break;
			case 7: flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return)), current && null !== current.stateNode && (current.stateNode._fragmentFiber = finishedWork);
			default: recursivelyTraverseMutationEffects(root, finishedWork, lanes), commitReconciliationEffects(finishedWork);
		}
	}
	function commitReconciliationEffects(finishedWork) {
		var flags = finishedWork.flags;
		if (flags & 2) {
			try {
				for (var hostParentFiber, parentFiber = finishedWork.return; null !== parentFiber;) {
					if (isHostParent(parentFiber)) {
						hostParentFiber = parentFiber;
						break;
					}
					parentFiber = parentFiber.return;
				}
				parentFiber = null;
				for (var parent = finishedWork.return; null !== parent;) {
					if (isFragmentInstanceParent(parent)) {
						var fragmentInstance = parent.stateNode;
						null === parentFiber ? parentFiber = [fragmentInstance] : parentFiber.push(fragmentInstance);
					}
					if (isFragmentInstanceHostBoundary(parent)) break;
					parent = parent.return;
				}
				var JSCompiler_inline_result = parentFiber;
				if (null == hostParentFiber) throw Error(formatProdErrorMessage(160));
				switch (hostParentFiber.tag) {
					case 27:
						var parent$jscomp$0 = hostParentFiber.stateNode;
						insertOrAppendPlacementNode(finishedWork, getHostSibling(finishedWork), parent$jscomp$0, JSCompiler_inline_result);
						break;
					case 5:
						var parent$149 = hostParentFiber.stateNode;
						hostParentFiber.flags & 32 && (setTextContent(parent$149, ""), hostParentFiber.flags &= -33);
						insertOrAppendPlacementNode(finishedWork, getHostSibling(finishedWork), parent$149, JSCompiler_inline_result);
						break;
					case 3:
					case 4:
						var parent$151 = hostParentFiber.stateNode.containerInfo;
						insertOrAppendPlacementNodeIntoContainer(finishedWork, getHostSibling(finishedWork), parent$151, JSCompiler_inline_result);
						break;
					default: throw Error(formatProdErrorMessage(161));
				}
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
			finishedWork.flags &= -3;
		}
		flags & 4096 && (finishedWork.flags &= -4097);
	}
	function recursivelyResetForms(parentFiber) {
		if (parentFiber.subtreeFlags & 1024) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var fiber = parentFiber;
			recursivelyResetForms(fiber);
			5 === fiber.tag && fiber.flags & 1024 && (fiber = fiber.stateNode, _enabled = !0, fiber.reset(), _enabled = !1);
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseAfterMutationEffects(root, parentFiber) {
		if (parentFiber.subtreeFlags & 9270) for (parentFiber = parentFiber.child; null !== parentFiber;) commitAfterMutationEffectsOnFiber(parentFiber, root), parentFiber = parentFiber.sibling;
		else measureNestedViewTransitions(parentFiber, !1);
	}
	function commitAfterMutationEffectsOnFiber(finishedWork, root) {
		var current = finishedWork.alternate;
		if (null === current) commitEnterViewTransitions(finishedWork, !1);
		else switch (finishedWork.tag) {
			case 3:
				rootViewTransitionNameCanceled = viewTransitionContextChanged = !1;
				pushViewTransitionCancelableScope();
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				if (!viewTransitionContextChanged && !rootViewTransitionAffected) {
					finishedWork = viewTransitionCancelableChildren;
					if (null !== finishedWork) for (var i = 0; i < finishedWork.length; i += 3) {
						current = finishedWork[i];
						var oldName = finishedWork[i + 1];
						restoreViewTransitionName(current, finishedWork[i + 2]);
						current = current.ownerDocument.documentElement;
						null !== current && current.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + oldName + ")"
						});
					}
					finishedWork = root.containerInfo;
					finishedWork = 9 === finishedWork.nodeType ? finishedWork.documentElement : finishedWork.ownerDocument.documentElement;
					null !== finishedWork && "" === finishedWork.style.viewTransitionName && (finishedWork.style.viewTransitionName = "none", finishedWork.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), finishedWork.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					}));
					rootViewTransitionNameCanceled = !0;
				}
				viewTransitionCancelableChildren = null;
				break;
			case 5:
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				break;
			case 4:
				i = viewTransitionContextChanged;
				viewTransitionContextChanged = !1;
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				viewTransitionContextChanged && (rootViewTransitionAffected = !0);
				viewTransitionContextChanged = i;
				break;
			case 22:
				null === finishedWork.memoizedState && (null !== current.memoizedState ? commitEnterViewTransitions(finishedWork, !1) : recursivelyTraverseAfterMutationEffects(root, finishedWork));
				break;
			case 30:
				i = viewTransitionContextChanged;
				oldName = pushViewTransitionCancelableScope();
				viewTransitionContextChanged = !1;
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				viewTransitionContextChanged && (finishedWork.flags |= 4);
				var props = finishedWork.memoizedProps, state = finishedWork.stateNode;
				root = getViewTransitionName(props, state);
				state = getViewTransitionName(current.memoizedProps, state);
				var className = getViewTransitionClassName(props.default, props.update);
				"none" === className ? root = !1 : (props = current.memoizedState, current.memoizedState = null, current = finishedWork.child, viewTransitionHostInstanceIdx = 0, root = measureViewTransitionHostInstancesRecursive(finishedWork, current, root, state, className, props, !0), viewTransitionHostInstanceIdx !== (null === props ? 0 : props.length) && (finishedWork.flags |= 32));
				0 !== (finishedWork.flags & 4) && root ? (scheduleViewTransitionEvent(finishedWork, finishedWork.memoizedProps.onUpdate), viewTransitionCancelableChildren = oldName) : null !== oldName && (oldName.push.apply(oldName, viewTransitionCancelableChildren), viewTransitionCancelableChildren = oldName);
				viewTransitionContextChanged = 0 !== (finishedWork.flags & 32) ? !0 : i;
				break;
			default: recursivelyTraverseAfterMutationEffects(root, finishedWork);
		}
	}
	function recursivelyTraverseLayoutEffects(root, parentFiber) {
		if (parentFiber.subtreeFlags & 8772) for (parentFiber = parentFiber.child; null !== parentFiber;) commitLayoutEffectOnFiber(root, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
	}
	function recursivelyTraverseDisappearLayoutEffects(parentFiber, layoutEffectTraversalFlags$jscomp$0) {
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedWork = parentFiber, layoutEffectTraversalFlags = layoutEffectTraversalFlags$jscomp$0;
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					commitHookEffectListUnmount(4, finishedWork, finishedWork.return);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 1:
					safelyDetachRef(finishedWork, finishedWork.return);
					var instance = finishedWork.stateNode;
					"function" === typeof instance.componentWillUnmount && safelyCallComponentWillUnmount(finishedWork, finishedWork.return, instance);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 27: 0 !== (layoutEffectTraversalFlags & 2) && releaseSingletonInstance(finishedWork.stateNode, finishedWork.type, finishedWork.memoizedProps);
				case 5:
					safelyDetachRef(finishedWork, finishedWork.return);
					5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceDeletionEffects(finishedWork);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 6:
					commitFragmentInstanceDeletionEffects(finishedWork);
					break;
				case 26:
					safelyDetachRef(finishedWork, finishedWork.return);
					instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState || null === instance || offscreenSubtreeWasHidden || instance.parentNode.removeChild(instance);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 22:
					null === finishedWork.memoizedState && recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 30:
					safelyDetachRef(finishedWork, finishedWork.return);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 7: safelyDetachRef(finishedWork, finishedWork.return);
				default: recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, layoutEffectTraversalFlags) {
		layoutEffectTraversalFlags = 0 !== (parentFiber.subtreeFlags & 8772) ? layoutEffectTraversalFlags : layoutEffectTraversalFlags & -2;
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags, includeWorkInProgressEffects = 0 !== (layoutEffectTraversalFlags & 1);
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 15:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					commitHookEffectListMount(4, finishedWork);
					break;
				case 1:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					current = finishedWork;
					finishedRoot = current.stateNode;
					if ("function" === typeof finishedRoot.componentDidMount) try {
						finishedRoot.componentDidMount();
					} catch (error) {
						captureCommitPhaseError(current, current.return, error);
					}
					current = finishedWork;
					finishedRoot = current.updateQueue;
					if (null !== finishedRoot) {
						var instance = current.stateNode;
						try {
							var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
							if (null !== hiddenCallbacks) for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0; finishedRoot < hiddenCallbacks.length; finishedRoot++) callCallback(hiddenCallbacks[finishedRoot], instance);
						} catch (error) {
							captureCommitPhaseError(current, current.return, error);
						}
					}
					includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 27: 0 !== (layoutEffectTraversalFlags & 2) && commitHostSingletonAcquisition(finishedWork);
				case 5:
					5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceInsertionEffects(finishedWork);
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 6:
					commitFragmentInstanceInsertionEffects(finishedWork);
					break;
				case 26:
					instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState || null === instance || offscreenSubtreeIsHidden || mountHoistable(getHoistableRoot(instance.ownerDocument), finishedWork.type, instance);
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 12:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					break;
				case 31:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
					break;
				case 13:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
					break;
				case 22:
					null === finishedWork.memoizedState && recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 30:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 7: safelyAttachRef(finishedWork, finishedWork.return);
				default: recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function commitOffscreenPassiveMountEffects(current, finishedWork) {
		var previousCache = null;
		null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (previousCache = current.memoizedState.cachePool.pool);
		current = null;
		null !== finishedWork.memoizedState && null !== finishedWork.memoizedState.cachePool && (current = finishedWork.memoizedState.cachePool.pool);
		current !== previousCache && (null != current && current.refCount++, null != previousCache && releaseCache(previousCache));
	}
	function commitCachePassiveMountEffect(current, finishedWork) {
		current = null;
		null !== finishedWork.alternate && (current = finishedWork.alternate.memoizedState.cache);
		finishedWork = finishedWork.memoizedState.cache;
		finishedWork !== current && (finishedWork.refCount++, null != current && releaseCache(current));
	}
	function recursivelyTraversePassiveMountEffects(root, parentFiber, committedLanes, committedTransitions) {
		var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
		if (parentFiber.subtreeFlags & (isViewTransitionEligible ? 10262 : 10256)) for (parentFiber = parentFiber.child; null !== parentFiber;) commitPassiveMountOnFiber(root, parentFiber, committedLanes, committedTransitions), parentFiber = parentFiber.sibling;
		else isViewTransitionEligible && restoreNestedViewTransitions(parentFiber);
	}
	function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
		var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
		isViewTransitionEligible && null === finishedWork.alternate && null !== finishedWork.return && null !== finishedWork.return.alternate && restoreEnterOrExitViewTransitions(finishedWork);
		var flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				flags & 2048 && commitHookEffectListMount(9, finishedWork);
				break;
			case 1:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 3:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				isViewTransitionEligible && rootViewTransitionNameCanceled && (finishedRoot = finishedRoot.containerInfo, finishedRoot = 9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, "root" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""), finishedRoot = finishedRoot.ownerDocument.documentElement, null !== finishedRoot && "none" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""));
				flags & 2048 && (flags = null, null !== finishedWork.alternate && (flags = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== flags && (finishedWork.refCount++, null != flags && releaseCache(flags)));
				break;
			case 12:
				if (flags & 2048) {
					recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
					flags = finishedWork.stateNode;
					try {
						var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
						"function" === typeof onPostCommit && onPostCommit(id, null === finishedWork.alternate ? "mount" : "update", flags.passiveEffectDuration, -0);
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				} else recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 31:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 13:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 23: break;
			case 22:
				_finishedWork$memoize2 = finishedWork.stateNode;
				id = finishedWork.alternate;
				null !== finishedWork.memoizedState ? (isViewTransitionEligible && null !== id && null === id.memoizedState && restoreEnterOrExitViewTransitions(id), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork)) : (isViewTransitionEligible && null !== id && null !== id.memoizedState && restoreEnterOrExitViewTransitions(finishedWork), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, 0 !== (finishedWork.subtreeFlags & 10256))));
				flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
				break;
			case 24:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
				break;
			case 30:
				isViewTransitionEligible && (flags = finishedWork.alternate, null !== flags && (restoreViewTransitionOnHostInstances(flags.child, !0), restoreViewTransitionOnHostInstances(finishedWork.child, !0)));
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			default: recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
		}
	}
	function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
		includeWorkInProgressEffects = includeWorkInProgressEffects && 0 !== (parentFiber.subtreeFlags & 10256);
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 15:
					recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
					commitHookEffectListMount(8, finishedWork);
					break;
				case 23: break;
				case 22:
					var instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects));
					includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
					break;
				case 24:
					recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
					includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
					break;
				default: recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
		if (parentFiber.subtreeFlags & 10256) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
			switch (finishedWork.tag) {
				case 22:
					recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
					flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
					break;
				case 24:
					recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
					flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
					break;
				default: recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	var suspenseyCommitFlag = 8192;
	function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
		if (parentFiber.subtreeFlags & suspenseyCommitFlag) for (parentFiber = parentFiber.child; null !== parentFiber;) accumulateSuspenseyCommitOnFiber(parentFiber, committedLanes, suspendedState), parentFiber = parentFiber.sibling;
	}
	function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
		switch (fiber.tag) {
			case 26:
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				fiber.flags & suspenseyCommitFlag && (null !== fiber.memoizedState ? suspendResource(suspendedState, currentHoistableRoot, fiber.memoizedState, fiber.memoizedProps) : (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber)));
				break;
			case 5:
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				fiber.flags & suspenseyCommitFlag && (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber));
				break;
			case 3:
			case 4:
				var previousHoistableRoot = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo);
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				currentHoistableRoot = previousHoistableRoot;
				break;
			case 22:
				null === fiber.memoizedState && (previousHoistableRoot = fiber.alternate, null !== previousHoistableRoot && null !== previousHoistableRoot.memoizedState ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState));
				break;
			case 30:
				if (0 !== (fiber.flags & suspenseyCommitFlag) && (previousHoistableRoot = fiber.memoizedProps.name, null != previousHoistableRoot && "auto" !== previousHoistableRoot)) {
					var state = fiber.stateNode;
					state.paired = null;
					null === appearingViewTransitions && (appearingViewTransitions = /* @__PURE__ */ new Map());
					appearingViewTransitions.set(previousHoistableRoot, state);
				}
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				break;
			default: recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
		}
	}
	function detachAlternateSiblings(parentFiber) {
		var previousFiber = parentFiber.alternate;
		if (null !== previousFiber && (parentFiber = previousFiber.child, null !== parentFiber)) {
			previousFiber.child = null;
			do
				previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
			while (null !== parentFiber);
		}
	}
	function recursivelyTraversePassiveUnmountEffects(parentFiber) {
		var deletions = parentFiber.deletions;
		if (0 !== (parentFiber.flags & 16)) {
			if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
				var childToDelete = deletions[i];
				nextEffect = childToDelete;
				commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
			}
			detachAlternateSiblings(parentFiber);
		}
		if (parentFiber.subtreeFlags & 10256) for (parentFiber = parentFiber.child; null !== parentFiber;) commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
	}
	function commitPassiveUnmountOnFiber(finishedWork) {
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
				break;
			case 3:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			case 12:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			case 22:
				var instance = finishedWork.stateNode;
				null !== finishedWork.memoizedState && instance._visibility & 2 && (null === finishedWork.return || 13 !== finishedWork.return.tag) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			default: recursivelyTraversePassiveUnmountEffects(finishedWork);
		}
	}
	function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
		var deletions = parentFiber.deletions;
		if (0 !== (parentFiber.flags & 16)) {
			if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
				var childToDelete = deletions[i];
				nextEffect = childToDelete;
				commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
			}
			detachAlternateSiblings(parentFiber);
		}
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			deletions = parentFiber;
			switch (deletions.tag) {
				case 0:
				case 11:
				case 15:
					commitHookEffectListUnmount(8, deletions, deletions.return);
					recursivelyTraverseDisconnectPassiveEffects(deletions);
					break;
				case 22:
					i = deletions.stateNode;
					i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
					break;
				default: recursivelyTraverseDisconnectPassiveEffects(deletions);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
		for (; null !== nextEffect;) {
			var fiber = nextEffect;
			switch (fiber.tag) {
				case 0:
				case 11:
				case 15:
					commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
					break;
				case 23:
				case 22:
					if (null !== fiber.memoizedState && null !== fiber.memoizedState.cachePool) {
						var cache = fiber.memoizedState.cachePool.pool;
						null != cache && cache.refCount++;
					}
					break;
				case 24: releaseCache(fiber.memoizedState.cache);
			}
			cache = fiber.child;
			if (null !== cache) cache.return = fiber, nextEffect = cache;
			else a: for (fiber = deletedSubtreeRoot; null !== nextEffect;) {
				cache = nextEffect;
				var sibling = cache.sibling, returnFiber = cache.return;
				detachFiberAfterEffects(cache);
				if (cache === fiber) {
					nextEffect = null;
					break a;
				}
				if (null !== sibling) {
					sibling.return = returnFiber;
					nextEffect = sibling;
					break a;
				}
				nextEffect = returnFiber;
			}
		}
	}
	var DefaultAsyncDispatcher = {
		getCacheForType: function(resourceType) {
			var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
			void 0 === cacheForType && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType));
			return cacheForType;
		},
		cacheSignal: function() {
			return readContext(CacheContext).controller.signal;
		}
	}, PossiblyWeakMap = "function" === typeof WeakMap ? WeakMap : Map, executionContext = 0, workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = 0, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = !1, workInProgressRootIsPrerendering = !1, workInProgressRootDidAttachPingListener = !1, entangledRenderLanes = 0, workInProgressRootExitStatus = 0, workInProgressRootSkippedLanes = 0, workInProgressRootInterleavedUpdatedLanes = 0, workInProgressRootPingedLanes = 0, workInProgressDeferredLane = 0, workInProgressSuspendedRetryLanes = 0, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = !1, globalMostRecentFallbackTime = 0, globalMostRecentTransitionTime = 0, workInProgressRootRenderTargetTime = 1e400, workInProgressTransitions = null, legacyErrorBoundariesThatAlreadyFailed = null, pendingEffectsStatus = 0, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = 0, pendingEffectsRemainingLanes = 0, pendingPassiveTransitions = null, pendingRecoverableErrors = null, pendingViewTransition = null, pendingViewTransitionEvents = null, pendingTransitionTypes = null, nestedUpdateCount = 0, rootWithNestedUpdates = null;
	function requestUpdateLane() {
		return 0 !== (executionContext & 2) && 0 !== workInProgressRootRenderLanes ? workInProgressRootRenderLanes & -workInProgressRootRenderLanes : null !== ReactSharedInternals.T ? requestTransitionLane() : resolveUpdatePriority();
	}
	function requestDeferredLane() {
		if (0 === workInProgressDeferredLane) if (0 === (workInProgressRootRenderLanes & 536870912) || isHydrating) {
			var lane = nextTransitionDeferredLane;
			nextTransitionDeferredLane <<= 1;
			0 === (nextTransitionDeferredLane & 3932160) && (nextTransitionDeferredLane = 262144);
			workInProgressDeferredLane = lane;
		} else workInProgressDeferredLane = 536870912;
		lane = suspenseHandlerStackCursor.current;
		null !== lane && (lane.flags |= 32);
		return workInProgressDeferredLane;
	}
	function scheduleViewTransitionEvent(fiber, callback) {
		if (null != callback) {
			var state = fiber.stateNode, instance = state.ref;
			null === instance && (instance = state.ref = createViewTransitionInstance(getViewTransitionName(fiber.memoizedProps, state)));
			null === pendingViewTransitionEvents && (pendingViewTransitionEvents = []);
			pendingViewTransitionEvents.push(callback.bind(null, instance));
		}
	}
	function scheduleUpdateOnFiber(root, fiber, lane) {
		if (root === workInProgressRoot && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root.cancelPendingCommit) prepareFreshStack(root, 0), markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, !1);
		markRootUpdated$1(root, lane);
		if (0 === (executionContext & 2) || root !== workInProgressRoot) root === workInProgressRoot && (0 === (executionContext & 2) && (workInProgressRootInterleavedUpdatedLanes |= lane), 4 === workInProgressRootExitStatus && markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, !1)), ensureRootIsScheduled(root);
	}
	function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
		if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
		var shouldTimeSlice = !forceSync && 0 === (lanes & 127) && 0 === (lanes & root$jscomp$0.expiredLanes) || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, !0), renderWasConcurrent = shouldTimeSlice;
		do {
			if (0 === exitStatus) {
				workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, !1);
				break;
			} else {
				forceSync = root$jscomp$0.current.alternate;
				if (renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
					exitStatus = renderRootSync(root$jscomp$0, lanes, !1);
					renderWasConcurrent = !1;
					continue;
				}
				if (2 === exitStatus) {
					renderWasConcurrent = lanes;
					if (root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent) var JSCompiler_inline_result = 0;
					else JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = 0 !== JSCompiler_inline_result ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
					if (0 !== JSCompiler_inline_result) {
						lanes = JSCompiler_inline_result;
						a: {
							var root = root$jscomp$0;
							exitStatus = workInProgressRootConcurrentErrors;
							var wasRootDehydrated = root.current.memoizedState.isDehydrated;
							wasRootDehydrated && (prepareFreshStack(root, JSCompiler_inline_result).flags |= 256);
							JSCompiler_inline_result = renderRootSync(root, JSCompiler_inline_result, !1);
							if (2 !== JSCompiler_inline_result && 6 !== JSCompiler_inline_result) {
								if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
									root.errorRecoveryDisabledLanes |= renderWasConcurrent;
									workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent;
									exitStatus = 4;
									break a;
								}
								renderWasConcurrent = workInProgressRootRecoverableErrors;
								workInProgressRootRecoverableErrors = exitStatus;
								null !== renderWasConcurrent && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, renderWasConcurrent));
							}
							exitStatus = JSCompiler_inline_result;
						}
						renderWasConcurrent = !1;
						if (2 !== exitStatus) continue;
					}
				}
				if (1 === exitStatus) {
					prepareFreshStack(root$jscomp$0, 0);
					markRootSuspended(root$jscomp$0, lanes, 0, !0);
					break;
				}
				a: {
					shouldTimeSlice = root$jscomp$0;
					renderWasConcurrent = exitStatus;
					switch (renderWasConcurrent) {
						case 0:
						case 1: throw Error(formatProdErrorMessage(345));
						case 4: if ((lanes & 4194048) !== lanes && (lanes & 62914560) !== lanes) break;
						case 6:
							markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
							break a;
						case 2:
							workInProgressRootRecoverableErrors = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(formatProdErrorMessage(329));
					}
					if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
						markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
						if (0 !== getNextLanes(shouldTimeSlice, 0, !0)) break a;
						pendingEffectsLanes = lanes;
						shouldTimeSlice.timeoutHandle = scheduleTimeout(completeRootWhenReady.bind(null, shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, "Throttled", -0, 0), exitStatus);
						break a;
					}
					completeRootWhenReady(shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, null, -0, 0);
				}
			}
			break;
		} while (1);
		ensureRootIsScheduled(root$jscomp$0);
	}
	function completeRootWhenReady(root, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
		root.timeoutHandle = -1;
		var subtreeFlags = finishedWork.subtreeFlags, isViewTransitionEligible = (lanes & 335544064) === lanes;
		suspendedCommitReason = null;
		if (isViewTransitionEligible || subtreeFlags & 8192 || 16785408 === (subtreeFlags & 16785408)) {
			if (suspendedCommitReason = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: noop$1
			}, appearingViewTransitions = null, accumulateSuspenseyCommitOnFiber(finishedWork, lanes, suspendedCommitReason), isViewTransitionEligible && (subtreeFlags = suspendedCommitReason, isViewTransitionEligible = root.containerInfo, isViewTransitionEligible = (9 === isViewTransitionEligible.nodeType ? isViewTransitionEligible : isViewTransitionEligible.ownerDocument).__reactViewTransition, null != isViewTransitionEligible && (subtreeFlags.count++, subtreeFlags.waitingForViewTransition = !0, subtreeFlags = onUnsuspend.bind(subtreeFlags), isViewTransitionEligible.finished.then(subtreeFlags, subtreeFlags))), subtreeFlags = (lanes & 62914560) === lanes ? globalMostRecentFallbackTime - now() : (lanes & 4194048) === lanes ? globalMostRecentTransitionTime - now() : 0, subtreeFlags = waitForCommitToBeReady(suspendedCommitReason, subtreeFlags), null !== subtreeFlags) {
				pendingEffectsLanes = lanes;
				root.cancelPendingCommit = subtreeFlags(completeRoot.bind(null, root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, null, completedRenderStartTime, completedRenderEndTime));
				markRootSuspended(root, lanes, spawnedLane, !didSkipSuspendedSiblings);
				return;
			}
		}
		completeRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason);
	}
	function isRenderConsistentWithExternalStores(finishedWork) {
		for (var node = finishedWork;;) {
			var tag = node.tag;
			if ((0 === tag || 11 === tag || 15 === tag) && node.flags & 16384 && (tag = node.updateQueue, null !== tag && (tag = tag.stores, null !== tag))) for (var i = 0; i < tag.length; i++) {
				var check = tag[i], getSnapshot = check.getSnapshot;
				check = check.value;
				try {
					if (!objectIs(getSnapshot(), check)) return !1;
				} catch (error) {
					return !1;
				}
			}
			tag = node.child;
			if (node.subtreeFlags & 16384 && null !== tag) tag.return = node, node = tag;
			else {
				if (node === finishedWork) break;
				for (; null === node.sibling;) {
					if (null === node.return || node.return === finishedWork) return !0;
					node = node.return;
				}
				node.sibling.return = node.return;
				node = node.sibling;
			}
		}
		return !0;
	}
	function markRootSuspended(root, suspendedLanes, spawnedLane, didAttemptEntireTree) {
		suspendedLanes = getEntangledLanes(root, suspendedLanes);
		suspendedLanes &= ~workInProgressRootPingedLanes;
		suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes;
		root.suspendedLanes |= suspendedLanes;
		root.pingedLanes &= ~suspendedLanes;
		didAttemptEntireTree && (root.warmLanes |= suspendedLanes);
		didAttemptEntireTree = root.expirationTimes;
		for (var lanes = suspendedLanes; 0 < lanes;) {
			var index$6 = 31 - clz32(lanes), lane = 1 << index$6;
			didAttemptEntireTree[index$6] = -1;
			lanes &= ~lane;
		}
		0 !== spawnedLane && markSpawnedDeferredLane(root, spawnedLane, suspendedLanes);
	}
	function flushSyncWork$1() {
		return 0 === (executionContext & 6) ? (flushSyncWorkAcrossRoots_impl(0, !1), !1) : !0;
	}
	function resetWorkInProgressStack() {
		if (null !== workInProgress) {
			if (0 === workInProgressSuspendedReason) var interruptedWork = workInProgress.return;
			else interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState$1 = null, thenableIndexCounter$1 = 0, interruptedWork = workInProgress;
			for (; null !== interruptedWork;) unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
			workInProgress = null;
		}
	}
	function prepareFreshStack(root, lanes) {
		var timeoutHandle = root.timeoutHandle;
		-1 !== timeoutHandle && (root.timeoutHandle = -1, cancelTimeout(timeoutHandle));
		timeoutHandle = root.cancelPendingCommit;
		null !== timeoutHandle && (root.cancelPendingCommit = null, timeoutHandle());
		pendingEffectsLanes = 0;
		resetWorkInProgressStack();
		workInProgressRoot = root;
		workInProgress = timeoutHandle = createWorkInProgress(root.current, null);
		workInProgressRootRenderLanes = lanes;
		workInProgressSuspendedReason = 0;
		workInProgressThrownValue = null;
		workInProgressRootDidSkipSuspendedSiblings = !1;
		workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
		workInProgressRootDidAttachPingListener = !1;
		workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0;
		workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null;
		workInProgressRootDidIncludeRecursiveRenderUpdate = !1;
		entangledRenderLanes = getEntangledLanes(root, lanes);
		finishQueueingConcurrentUpdates();
		return timeoutHandle;
	}
	function handleThrow(root, thrownValue) {
		currentlyRenderingFiber = null;
		ReactSharedInternals.H = ContextOnlyDispatcher;
		thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : null !== thrownValue && "object" === typeof thrownValue && "function" === typeof thrownValue.then ? 6 : 1;
		workInProgressThrownValue = thrownValue;
		null === workInProgress && (workInProgressRootExitStatus = 1, logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current)));
	}
	function shouldRemainOnPreviousScreen() {
		var handler = suspenseHandlerStackCursor.current;
		return null === handler ? !0 : (workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? null === shellBoundary ? !0 : !1 : (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes || 0 !== (workInProgressRootRenderLanes & 536870912) ? handler === shellBoundary : !1;
	}
	function pushDispatcher() {
		var prevDispatcher = ReactSharedInternals.H;
		ReactSharedInternals.H = ContextOnlyDispatcher;
		return null === prevDispatcher ? ContextOnlyDispatcher : prevDispatcher;
	}
	function pushAsyncDispatcher() {
		var prevAsyncDispatcher = ReactSharedInternals.A;
		ReactSharedInternals.A = DefaultAsyncDispatcher;
		return prevAsyncDispatcher;
	}
	function renderDidSuspendDelayIfPossible() {
		workInProgressRootExitStatus = 4;
		workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && null !== suspenseHandlerStackCursor.current || (workInProgressRootIsPrerendering = !0);
		0 === (workInProgressRootSkippedLanes & 0x7ffffff) && 0 === (workInProgressRootInterleavedUpdatedLanes & 0x7ffffff) || null === workInProgressRoot || markRootSuspended(workInProgressRoot, workInProgressRootRenderLanes, workInProgressDeferredLane, !1);
	}
	function renderRootSync(root, lanes, shouldYieldForPrerendering) {
		var prevExecutionContext = executionContext;
		executionContext |= 2;
		var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
		if (workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes) workInProgressTransitions = null, prepareFreshStack(root, lanes);
		lanes = !1;
		var exitStatus = workInProgressRootExitStatus;
		a: do
			try {
				if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
					var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
					switch (workInProgressSuspendedReason) {
						case 8:
							resetWorkInProgressStack();
							exitStatus = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							null === suspenseHandlerStackCursor.current && (lanes = !0);
							var reason = workInProgressSuspendedReason;
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
							if (shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
								exitStatus = 0;
								break a;
							}
							break;
						default: reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
					}
				}
				workLoopSync();
				exitStatus = workInProgressRootExitStatus;
				break;
			} catch (thrownValue$184) {
				handleThrow(root, thrownValue$184);
			}
		while (1);
		lanes && root.shellSuspendCounter++;
		lastContextDependency = currentlyRenderingFiber$1 = null;
		executionContext = prevExecutionContext;
		ReactSharedInternals.H = prevDispatcher;
		ReactSharedInternals.A = prevAsyncDispatcher;
		null === workInProgress && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates());
		return exitStatus;
	}
	function workLoopSync() {
		for (; null !== workInProgress;) performUnitOfWork(workInProgress);
	}
	function renderRootConcurrent(root, lanes) {
		var prevExecutionContext = executionContext;
		executionContext |= 2;
		var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
		workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
		a: do
			try {
				if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
					lanes = workInProgress;
					var thrownValue = workInProgressThrownValue;
					b: switch (workInProgressSuspendedReason) {
						case 1:
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 1);
							break;
						case 2:
						case 9:
							if (isThenableResolved(thrownValue)) {
								workInProgressSuspendedReason = 0;
								workInProgressThrownValue = null;
								replaySuspendedUnitOfWork(lanes);
								break;
							}
							lanes = function() {
								2 !== workInProgressSuspendedReason && 9 !== workInProgressSuspendedReason || workInProgressRoot !== root || (workInProgressSuspendedReason = 7);
								ensureRootIsScheduled(root);
							};
							thrownValue.then(lanes, lanes);
							break a;
						case 3:
							workInProgressSuspendedReason = 7;
							break a;
						case 4:
							workInProgressSuspendedReason = 5;
							break a;
						case 7:
							isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, lanes, thrownValue, 7));
							break;
						case 5:
							var resource = null;
							switch (workInProgress.tag) {
								case 26: resource = workInProgress.memoizedState;
								case 5:
								case 27:
									var hostFiber = workInProgress;
									if (resource ? preloadResource(resource) : hostFiber.stateNode.complete) {
										workInProgressSuspendedReason = 0;
										workInProgressThrownValue = null;
										var sibling = hostFiber.sibling;
										if (null !== sibling) workInProgress = sibling;
										else {
											var returnFiber = hostFiber.return;
											null !== returnFiber ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
										}
										break b;
									}
							}
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 5);
							break;
						case 6:
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 6);
							break;
						case 8:
							resetWorkInProgressStack();
							workInProgressRootExitStatus = 6;
							break a;
						default: throw Error(formatProdErrorMessage(462));
					}
				}
				workLoopConcurrentByScheduler();
				break;
			} catch (thrownValue$186) {
				handleThrow(root, thrownValue$186);
			}
		while (1);
		lastContextDependency = currentlyRenderingFiber$1 = null;
		ReactSharedInternals.H = prevDispatcher;
		ReactSharedInternals.A = prevAsyncDispatcher;
		executionContext = prevExecutionContext;
		if (null !== workInProgress) return 0;
		workInProgressRoot = null;
		workInProgressRootRenderLanes = 0;
		finishQueueingConcurrentUpdates();
		return workInProgressRootExitStatus;
	}
	function workLoopConcurrentByScheduler() {
		for (; null !== workInProgress && !shouldYield();) performUnitOfWork(workInProgress);
	}
	function performUnitOfWork(unitOfWork) {
		var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
		unitOfWork.memoizedProps = unitOfWork.pendingProps;
		null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
	}
	function replaySuspendedUnitOfWork(unitOfWork) {
		var next = unitOfWork;
		var current = next.alternate;
		switch (next.tag) {
			case 15:
			case 0:
				next = replayFunctionComponent(current, next, next.pendingProps, next.type, void 0, workInProgressRootRenderLanes);
				break;
			case 11:
				next = replayFunctionComponent(current, next, next.pendingProps, next.type.render, next.ref, workInProgressRootRenderLanes);
				break;
			case 5:
				resetHooksOnUnwind(next);
				var fiber = next;
				fiber === hydrationParentFiber && (isHydrating ? (popToNextHostParent(fiber), 5 === fiber.tag && null != fiber.stateNode && (nextHydratableInstance = fiber.stateNode)) : (popToNextHostParent(fiber), isHydrating = !0));
			default: unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
		}
		unitOfWork.memoizedProps = unitOfWork.pendingProps;
		null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
	}
	function throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, suspendedReason) {
		lastContextDependency = currentlyRenderingFiber$1 = null;
		resetHooksOnUnwind(unitOfWork);
		thenableState$1 = null;
		thenableIndexCounter$1 = 0;
		var returnFiber = unitOfWork.return;
		try {
			if (throwException(root, returnFiber, unitOfWork, thrownValue, workInProgressRootRenderLanes)) {
				workInProgressRootExitStatus = 1;
				logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
				workInProgress = null;
				return;
			}
		} catch (error) {
			if (null !== returnFiber) throw workInProgress = returnFiber, error;
			workInProgressRootExitStatus = 1;
			logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
			workInProgress = null;
			return;
		}
		if (unitOfWork.flags & 32768) {
			if (isHydrating || 1 === suspendedReason) root = !0;
			else if (workInProgressRootIsPrerendering || 0 !== (workInProgressRootRenderLanes & 536870912)) root = !1;
			else if (workInProgressRootDidSkipSuspendedSiblings = root = !0, 2 === suspendedReason || 9 === suspendedReason || 3 === suspendedReason || 6 === suspendedReason) suspendedReason = suspenseHandlerStackCursor.current, null !== suspendedReason && 13 === suspendedReason.tag && (suspendedReason.flags |= 16384);
			unwindUnitOfWork(unitOfWork, root);
		} else completeUnitOfWork(unitOfWork);
	}
	function completeUnitOfWork(unitOfWork) {
		var completedWork = unitOfWork;
		do {
			if (0 !== (completedWork.flags & 32768)) {
				unwindUnitOfWork(completedWork, workInProgressRootDidSkipSuspendedSiblings);
				return;
			}
			unitOfWork = completedWork.return;
			var next = completeWork(completedWork.alternate, completedWork, entangledRenderLanes);
			if (null !== next) {
				workInProgress = next;
				return;
			}
			completedWork = completedWork.sibling;
			if (null !== completedWork) {
				workInProgress = completedWork;
				return;
			}
			workInProgress = completedWork = unitOfWork;
		} while (null !== completedWork);
		0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 5);
	}
	function unwindUnitOfWork(unitOfWork, skipSiblings) {
		do {
			var next = unwindWork(unitOfWork.alternate, unitOfWork);
			if (null !== next) {
				next.flags &= 32767;
				workInProgress = next;
				return;
			}
			next = unitOfWork.return;
			null !== next && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null);
			if (!skipSiblings && (unitOfWork = unitOfWork.sibling, null !== unitOfWork)) {
				workInProgress = unitOfWork;
				return;
			}
			workInProgress = unitOfWork = next;
		} while (null !== unitOfWork);
		workInProgressRootExitStatus = 6;
		workInProgress = null;
	}
	function completeRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedState) {
		root.cancelPendingCommit = null;
		do
			flushPendingEffects();
		while (0 !== pendingEffectsStatus);
		if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
		if (null !== finishedWork) {
			if (finishedWork === root.current) throw Error(formatProdErrorMessage(177));
			root === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0);
			pendingFinishedWork = finishedWork;
			pendingEffectsRoot = root;
			pendingEffectsLanes = lanes;
			pendingPassiveTransitions = transitions;
			pendingRecoverableErrors = recoverableErrors;
			commitRoot(root, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState);
		}
	}
	function commitRoot(root, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState) {
		var remainingLanes = finishedWork.lanes | finishedWork.childLanes;
		pendingEffectsRemainingLanes = remainingLanes;
		remainingLanes |= concurrentlyUpdatedLanes;
		markRootFinished(root, lanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes);
		pendingViewTransitionEvents = null;
		(lanes & 335544064) === lanes ? (pendingTransitionTypes = claimQueuedTransitionTypes(root), spawnedLane = 10262) : (pendingTransitionTypes = null, spawnedLane = 10256);
		0 !== (finishedWork.subtreeFlags & spawnedLane) || 0 !== (finishedWork.flags & spawnedLane) ? (root.callbackNode = null, root.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
			flushPassiveEffects();
			return null;
		})) : (root.callbackNode = null, root.callbackPriority = 0);
		shouldStartViewTransition = !1;
		spawnedLane = 0 !== (finishedWork.flags & 13878);
		if (0 !== (finishedWork.subtreeFlags & 13878) || spawnedLane) {
			spawnedLane = ReactSharedInternals.T;
			ReactSharedInternals.T = null;
			updatedLanes = ReactDOMSharedInternals.p;
			ReactDOMSharedInternals.p = 2;
			suspendedRetryLanes = executionContext;
			executionContext |= 4;
			try {
				commitBeforeMutationEffects(root, finishedWork, lanes);
			} finally {
				executionContext = suspendedRetryLanes, ReactDOMSharedInternals.p = updatedLanes, ReactSharedInternals.T = spawnedLane;
			}
		}
		pendingEffectsStatus = 1;
		shouldStartViewTransition ? pendingViewTransition = startViewTransition(suspendedState, root.containerInfo, pendingTransitionTypes, flushMutationEffects, flushLayoutEffects, flushAfterMutationEffects, flushSpawnedWork, flushPassiveEffects, reportViewTransitionError, null, null) : (flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork());
	}
	function reportViewTransitionError(error) {
		if (0 !== pendingEffectsStatus) (0, pendingEffectsRoot.onRecoverableError)(error, { componentStack: null });
	}
	function flushAfterMutationEffects() {
		3 === pendingEffectsStatus && (pendingEffectsStatus = 0, commitAfterMutationEffectsOnFiber(pendingFinishedWork, pendingEffectsRoot), pendingEffectsStatus = 4);
	}
	function flushMutationEffects() {
		if (1 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, rootMutationHasEffect = 0 !== (finishedWork.flags & 13878);
			if (0 !== (finishedWork.subtreeFlags & 13878) || rootMutationHasEffect) {
				rootMutationHasEffect = ReactSharedInternals.T;
				ReactSharedInternals.T = null;
				var previousPriority = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				var prevExecutionContext = executionContext;
				executionContext |= 4;
				try {
					inUpdateViewTransition = rootViewTransitionAffected = !1;
					commitMutationEffectsOnFiber(finishedWork, root, lanes);
					lanes = selectionInformation;
					var curFocusedElem = getActiveElementDeep(root.containerInfo), priorFocusedElem = lanes.focusedElem, priorSelectionRange = lanes.selectionRange;
					if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(priorFocusedElem.ownerDocument.documentElement, priorFocusedElem)) {
						if (null !== priorSelectionRange && hasSelectionCapabilities(priorFocusedElem)) {
							var start = priorSelectionRange.start, end = priorSelectionRange.end;
							void 0 === end && (end = start);
							if ("selectionStart" in priorFocusedElem) priorFocusedElem.selectionStart = start, priorFocusedElem.selectionEnd = Math.min(end, priorFocusedElem.value.length);
							else {
								var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
								if (win.getSelection) {
									var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = void 0 === priorSelectionRange.end ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
									!selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
									var startMarker = getNodeForCharacterOffset(priorFocusedElem, start$jscomp$0), endMarker = getNodeForCharacterOffset(priorFocusedElem, end$jscomp$0);
									if (startMarker && endMarker && (1 !== selection.rangeCount || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
										var range = doc.createRange();
										range.setStart(startMarker.node, startMarker.offset);
										selection.removeAllRanges();
										start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
									}
								}
							}
						}
						doc = [];
						for (selection = priorFocusedElem; selection = selection.parentNode;) 1 === selection.nodeType && doc.push({
							element: selection,
							left: selection.scrollLeft,
							top: selection.scrollTop
						});
						"function" === typeof priorFocusedElem.focus && priorFocusedElem.focus();
						for (priorFocusedElem = 0; priorFocusedElem < doc.length; priorFocusedElem++) {
							var info = doc[priorFocusedElem];
							info.element.scrollLeft = info.left;
							info.element.scrollTop = info.top;
						}
					}
					_enabled = !!eventsEnabled;
					selectionInformation = eventsEnabled = null;
				} finally {
					executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootMutationHasEffect;
				}
			}
			root.current = finishedWork;
			pendingEffectsStatus = 2;
		}
	}
	function flushLayoutEffects() {
		if (2 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = 0 !== (finishedWork.flags & 8772);
			if (0 !== (finishedWork.subtreeFlags & 8772) || rootHasLayoutEffect) {
				rootHasLayoutEffect = ReactSharedInternals.T;
				ReactSharedInternals.T = null;
				var previousPriority = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				var prevExecutionContext = executionContext;
				executionContext |= 4;
				try {
					commitLayoutEffectOnFiber(root, finishedWork.alternate, finishedWork);
				} finally {
					executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootHasLayoutEffect;
				}
			}
			pendingEffectsStatus = 3;
		}
	}
	function flushSpawnedWork() {
		if (4 === pendingEffectsStatus || 3 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var committedViewTransition = pendingViewTransition;
			pendingViewTransition = null;
			requestPaint();
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors, passiveSubtreeMask = (lanes & 335544064) === lanes ? 10262 : 10256;
			0 !== (finishedWork.subtreeFlags & passiveSubtreeMask) || 0 !== (finishedWork.flags & passiveSubtreeMask) ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root, root.pendingLanes));
			passiveSubtreeMask = root.pendingLanes;
			0 === passiveSubtreeMask && (legacyErrorBoundariesThatAlreadyFailed = null);
			lanesToEventPriority(lanes);
			finishedWork = finishedWork.stateNode;
			if (injectedHook && "function" === typeof injectedHook.onCommitFiberRoot) try {
				injectedHook.onCommitFiberRoot(rendererID, finishedWork, void 0, 128 === (finishedWork.current.flags & 128));
			} catch (err) {}
			if (null !== recoverableErrors) {
				finishedWork = ReactSharedInternals.T;
				passiveSubtreeMask = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				ReactSharedInternals.T = null;
				try {
					for (var onRecoverableError = root.onRecoverableError, i = 0; i < recoverableErrors.length; i++) {
						var recoverableError = recoverableErrors[i];
						onRecoverableError(recoverableError.value, { componentStack: recoverableError.stack });
					}
				} finally {
					ReactSharedInternals.T = finishedWork, ReactDOMSharedInternals.p = passiveSubtreeMask;
				}
			}
			recoverableErrors = pendingViewTransitionEvents;
			onRecoverableError = pendingTransitionTypes;
			pendingTransitionTypes = null;
			if (null !== recoverableErrors && (pendingViewTransitionEvents = null, null === onRecoverableError && (onRecoverableError = []), null !== committedViewTransition)) for (recoverableError = 0; recoverableError < recoverableErrors.length; recoverableError++) finishedWork = (0, recoverableErrors[recoverableError])(onRecoverableError), void 0 !== finishedWork && committedViewTransition.finished.finally(finishedWork);
			0 !== (pendingEffectsLanes & 3) && flushPendingEffects();
			ensureRootIsScheduled(root);
			passiveSubtreeMask = root.pendingLanes;
			0 !== (lanes & 261930) && 0 !== (passiveSubtreeMask & 42) ? root === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root) : (nestedUpdateCount = 0, rootWithNestedUpdates = null);
			flushSyncWorkAcrossRoots_impl(0, !1);
		}
	}
	function releaseRootPooledCache(root, remainingLanes) {
		0 === (root.pooledCacheLanes &= remainingLanes) && (remainingLanes = root.pooledCache, null != remainingLanes && (root.pooledCache = null, releaseCache(remainingLanes)));
	}
	function flushPendingEffects() {
		null !== pendingViewTransition && (pendingViewTransition.skipTransition(), pendingViewTransition = null);
		flushMutationEffects();
		flushLayoutEffects();
		flushSpawnedWork();
		return flushPassiveEffects();
	}
	function flushPassiveEffects() {
		if (5 !== pendingEffectsStatus) return !1;
		var root = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
		pendingEffectsRemainingLanes = 0;
		var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals.T, previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority;
			ReactSharedInternals.T = null;
			renderPriority = pendingPassiveTransitions;
			pendingPassiveTransitions = null;
			var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
			pendingEffectsStatus = 0;
			pendingFinishedWork = pendingEffectsRoot = null;
			pendingEffectsLanes = 0;
			if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(331));
			var prevExecutionContext = executionContext;
			executionContext |= 4;
			commitPassiveUnmountOnFiber(root$jscomp$0.current);
			commitPassiveMountOnFiber(root$jscomp$0, root$jscomp$0.current, lanes, renderPriority);
			executionContext = prevExecutionContext;
			flushSyncWorkAcrossRoots_impl(0, !1);
			if (injectedHook && "function" === typeof injectedHook.onPostCommitFiberRoot) try {
				injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
			} catch (err) {}
			return !0;
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition, releaseRootPooledCache(root, remainingLanes);
		}
	}
	function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
		sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
		sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2);
		rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2);
		null !== rootFiber && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
	}
	function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
		if (3 === sourceFiber.tag) captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
		else for (; null !== nearestMountedAncestor;) {
			if (3 === nearestMountedAncestor.tag) {
				captureCommitPhaseErrorOnRoot(nearestMountedAncestor, sourceFiber, error);
				break;
			} else if (1 === nearestMountedAncestor.tag) {
				var instance = nearestMountedAncestor.stateNode;
				if ("function" === typeof nearestMountedAncestor.type.getDerivedStateFromError || "function" === typeof instance.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
					sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
					error = createClassErrorUpdate(2);
					instance = enqueueUpdate(nearestMountedAncestor, error, 2);
					null !== instance && (initializeClassErrorUpdate(error, instance, nearestMountedAncestor, sourceFiber), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
					break;
				}
			}
			nearestMountedAncestor = nearestMountedAncestor.return;
		}
	}
	function attachPingListener(root, wakeable, lanes) {
		var pingCache = root.pingCache;
		if (null === pingCache) {
			pingCache = root.pingCache = new PossiblyWeakMap();
			var threadIDs = /* @__PURE__ */ new Set();
			pingCache.set(wakeable, threadIDs);
		} else threadIDs = pingCache.get(wakeable), void 0 === threadIDs && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs));
		threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = !0, threadIDs.add(lanes), root = pingSuspendedRoot.bind(null, root, wakeable, lanes), wakeable.then(root, root));
	}
	function pingSuspendedRoot(root, wakeable, pingedLanes) {
		var pingCache = root.pingCache;
		null !== pingCache && pingCache.delete(wakeable);
		root.pingedLanes |= root.suspendedLanes & pingedLanes;
		root.warmLanes &= ~pingedLanes;
		workInProgressRoot === root && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (4 === workInProgressRootExitStatus || 3 === workInProgressRootExitStatus && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? 0 === (executionContext & 2) ? prepareFreshStack(root, 0) : workInProgressRootPingedLanes |= pingedLanes : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0));
		ensureRootIsScheduled(root);
	}
	function retryTimedOutBoundary(boundaryFiber, retryLane) {
		0 === retryLane && (retryLane = claimNextRetryLane());
		boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
		null !== boundaryFiber && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
	}
	function retryDehydratedSuspenseBoundary(boundaryFiber) {
		var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
		null !== suspenseState && (retryLane = suspenseState.retryLane);
		retryTimedOutBoundary(boundaryFiber, retryLane);
	}
	function resolveRetryWakeable(boundaryFiber, wakeable) {
		var retryLane = 0;
		switch (boundaryFiber.tag) {
			case 31:
			case 13:
				var retryCache = boundaryFiber.stateNode;
				var suspenseState = boundaryFiber.memoizedState;
				null !== suspenseState && (retryLane = suspenseState.retryLane);
				break;
			case 19:
				retryCache = boundaryFiber.stateNode;
				break;
			case 22:
				retryCache = boundaryFiber.stateNode._retryCache;
				break;
			default: throw Error(formatProdErrorMessage(314));
		}
		null !== retryCache && retryCache.delete(wakeable);
		retryTimedOutBoundary(boundaryFiber, retryLane);
	}
	function scheduleCallback$1(priorityLevel, callback) {
		return scheduleCallback$3(priorityLevel, callback);
	}
	var firstScheduledRoot = null, lastScheduledRoot = null, didScheduleMicrotask = !1, mightHavePendingSyncWork = !1, isFlushingWork = !1, currentEventTransitionLane = 0;
	function ensureRootIsScheduled(root) {
		root !== lastScheduledRoot && null === root.next && (null === lastScheduledRoot ? firstScheduledRoot = lastScheduledRoot = root : lastScheduledRoot = lastScheduledRoot.next = root);
		mightHavePendingSyncWork = !0;
		didScheduleMicrotask || (didScheduleMicrotask = !0, scheduleImmediateRootScheduleTask());
	}
	function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
		if (!isFlushingWork && mightHavePendingSyncWork) {
			isFlushingWork = !0;
			do {
				var didPerformSomeWork = !1;
				for (var root$190 = firstScheduledRoot; null !== root$190;) {
					if (!onlyLegacy) if (0 !== syncTransitionLanes) {
						var pendingLanes = root$190.pendingLanes;
						if (0 === pendingLanes) var JSCompiler_inline_result = 0;
						else {
							var suspendedLanes = root$190.suspendedLanes, pingedLanes = root$190.pingedLanes;
							JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1;
							JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes);
							JSCompiler_inline_result = JSCompiler_inline_result & 0xc000095 ? JSCompiler_inline_result & 0xc000095 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
						}
						0 !== JSCompiler_inline_result && (didPerformSomeWork = !0, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
					} else JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(root$190, root$190 === workInProgressRoot ? JSCompiler_inline_result : 0, null !== root$190.cancelPendingCommit || -1 !== root$190.timeoutHandle), 0 === (JSCompiler_inline_result & 3) || checkIfRootIsPrerendering(root$190, JSCompiler_inline_result) || (didPerformSomeWork = !0, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
					root$190 = root$190.next;
				}
			} while (didPerformSomeWork);
			isFlushingWork = !1;
		}
	}
	function processRootScheduleInImmediateTask() {
		processRootScheduleInMicrotask();
	}
	function processRootScheduleInMicrotask() {
		mightHavePendingSyncWork = didScheduleMicrotask = !1;
		var syncTransitionLanes = 0;
		0 !== currentEventTransitionLane && shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane);
		for (var currentTime = now(), prev = null, root = firstScheduledRoot; null !== root;) {
			var next = root.next, nextLanes = scheduleTaskForRootDuringMicrotask(root, currentTime);
			if (0 === nextLanes) root.next = null, null === prev ? firstScheduledRoot = next : prev.next = next, null === next && (lastScheduledRoot = prev);
			else if (prev = root, 0 !== syncTransitionLanes || 0 !== (nextLanes & 3)) mightHavePendingSyncWork = !0;
			root = next;
		}
		0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus || flushSyncWorkAcrossRoots_impl(syncTransitionLanes, !1);
		0 !== currentEventTransitionLane && (currentEventTransitionLane = 0);
	}
	function scheduleTaskForRootDuringMicrotask(root, currentTime) {
		for (var suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes, expirationTimes = root.expirationTimes, lanes = root.pendingLanes & -62914561; 0 < lanes;) {
			var index$5 = 31 - clz32(lanes), lane = 1 << index$5, expirationTime = expirationTimes[index$5];
			if (-1 === expirationTime) {
				if (0 === (lane & suspendedLanes) || 0 !== (lane & pingedLanes)) expirationTimes[index$5] = computeExpirationTime(lane, currentTime);
			} else expirationTime <= currentTime && (root.expiredLanes |= lane);
			lanes &= ~lane;
		}
		currentTime = workInProgressRoot;
		suspendedLanes = workInProgressRootRenderLanes;
		suspendedLanes = getNextLanes(root, root === currentTime ? suspendedLanes : 0, null !== root.cancelPendingCommit || -1 !== root.timeoutHandle);
		pingedLanes = root.callbackNode;
		if (0 === suspendedLanes || root === currentTime && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root.cancelPendingCommit) return null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes), root.callbackNode = null, root.callbackPriority = 0;
		if (0 === (suspendedLanes & 3) || checkIfRootIsPrerendering(root, suspendedLanes)) {
			currentTime = suspendedLanes & -suspendedLanes;
			if (currentTime === root.callbackPriority) return currentTime;
			null !== pingedLanes && cancelCallback$1(pingedLanes);
			switch (lanesToEventPriority(suspendedLanes)) {
				case 2:
				case 8:
					suspendedLanes = UserBlockingPriority;
					break;
				case 32:
					suspendedLanes = NormalPriority$1;
					break;
				case 268435456:
					suspendedLanes = IdlePriority;
					break;
				default: suspendedLanes = NormalPriority$1;
			}
			pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root);
			suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes);
			root.callbackPriority = currentTime;
			root.callbackNode = suspendedLanes;
			return currentTime;
		}
		null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes);
		root.callbackPriority = 2;
		root.callbackNode = null;
		return 2;
	}
	function performWorkOnRootViaSchedulerTask(root, didTimeout) {
		if (0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus) return root.callbackNode = null, root.callbackPriority = 0, null;
		var originalCallbackNode = root.callbackNode;
		if (flushPendingEffects() && root.callbackNode !== originalCallbackNode) return null;
		var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
		workInProgressRootRenderLanes$jscomp$0 = getNextLanes(root, root === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0, null !== root.cancelPendingCommit || -1 !== root.timeoutHandle);
		if (0 === workInProgressRootRenderLanes$jscomp$0) return null;
		performWorkOnRoot(root, workInProgressRootRenderLanes$jscomp$0, didTimeout);
		scheduleTaskForRootDuringMicrotask(root, now());
		return null != root.callbackNode && root.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root) : null;
	}
	function performSyncWorkOnRoot(root, lanes) {
		if (flushPendingEffects()) return null;
		performWorkOnRoot(root, lanes, !0);
	}
	function scheduleImmediateRootScheduleTask() {
		scheduleMicrotask(function() {
			0 !== (executionContext & 6) ? scheduleCallback$3(ImmediatePriority, processRootScheduleInImmediateTask) : processRootScheduleInMicrotask();
		});
	}
	function requestTransitionLane() {
		if (0 === currentEventTransitionLane) {
			var actionScopeLane = currentEntangledLane;
			0 === actionScopeLane && (actionScopeLane = nextTransitionUpdateLane, nextTransitionUpdateLane <<= 1, 0 === (nextTransitionUpdateLane & 261888) && (nextTransitionUpdateLane = 256));
			currentEventTransitionLane = actionScopeLane;
		}
		return currentEventTransitionLane;
	}
	function coerceFormActionProp(actionProp) {
		return null == actionProp || "symbol" === typeof actionProp || "boolean" === typeof actionProp ? null : "function" === typeof actionProp ? actionProp : sanitizeURL(actionProp);
	}
	function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
		if ("submit" === domEventName && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
			var action = coerceFormActionProp((nativeEventTarget[internalPropsKey] || null).action), submitter = nativeEvent.submitter;
			submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), null !== domEventName && (action = domEventName, submitter = null));
			var event = new SyntheticEvent("action", "action", null, nativeEvent, nativeEventTarget);
			dispatchQueue.push({
				event,
				listeners: [{
					instance: null,
					listener: function() {
						if (nativeEvent.defaultPrevented) {
							if (0 !== currentEventTransitionLane) {
								var formData = new FormData(nativeEventTarget, submitter);
								startHostTransition(maybeTargetInst, {
									pending: !0,
									data: formData,
									method: nativeEventTarget.method,
									action
								}, null, formData);
							}
						} else "function" === typeof action && (event.preventDefault(), formData = new FormData(nativeEventTarget, submitter), startHostTransition(maybeTargetInst, {
							pending: !0,
							data: formData,
							method: nativeEventTarget.method,
							action
						}, action, formData));
					},
					currentTarget: nativeEventTarget
				}]
			});
		}
	}
	for (var i$jscomp$inline_1667 = 0; i$jscomp$inline_1667 < simpleEventPluginEvents.length; i$jscomp$inline_1667++) {
		var eventName$jscomp$inline_1668 = simpleEventPluginEvents[i$jscomp$inline_1667];
		registerSimpleEvent(eventName$jscomp$inline_1668.toLowerCase(), "on" + (eventName$jscomp$inline_1668[0].toUpperCase() + eventName$jscomp$inline_1668.slice(1)));
	}
	registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
	registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
	registerSimpleEvent(ANIMATION_START, "onAnimationStart");
	registerSimpleEvent("dblclick", "onDoubleClick");
	registerSimpleEvent("focusin", "onFocus");
	registerSimpleEvent("focusout", "onBlur");
	registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
	registerSimpleEvent(TRANSITION_START, "onTransitionStart");
	registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
	registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
	registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
	registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
	registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
	registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
	registerTwoPhaseEvent("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
	registerTwoPhaseEvent("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
	registerTwoPhaseEvent("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]);
	registerTwoPhaseEvent("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
	registerTwoPhaseEvent("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
	registerTwoPhaseEvent("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), nonDelegatedEvents = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes));
	function processDispatchQueue(dispatchQueue, eventSystemFlags) {
		eventSystemFlags = 0 !== (eventSystemFlags & 4);
		for (var i = 0; i < dispatchQueue.length; i++) {
			var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
			_dispatchQueue$i = _dispatchQueue$i.listeners;
			a: {
				var previousInstance = void 0;
				if (eventSystemFlags) for (var i$jscomp$0 = _dispatchQueue$i.length - 1; 0 <= i$jscomp$0; i$jscomp$0--) {
					var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
					_dispatchListeners$i = _dispatchListeners$i.listener;
					if (instance !== previousInstance && event.isPropagationStopped()) break a;
					previousInstance = _dispatchListeners$i;
					event.currentTarget = currentTarget;
					try {
						previousInstance(event);
					} catch (error) {
						reportGlobalError(error);
					}
					event.currentTarget = null;
					previousInstance = instance;
				}
				else for (i$jscomp$0 = 0; i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
					_dispatchListeners$i = _dispatchQueue$i[i$jscomp$0];
					instance = _dispatchListeners$i.instance;
					currentTarget = _dispatchListeners$i.currentTarget;
					_dispatchListeners$i = _dispatchListeners$i.listener;
					if (instance !== previousInstance && event.isPropagationStopped()) break a;
					previousInstance = _dispatchListeners$i;
					event.currentTarget = currentTarget;
					try {
						previousInstance(event);
					} catch (error) {
						reportGlobalError(error);
					}
					event.currentTarget = null;
					previousInstance = instance;
				}
			}
		}
	}
	function listenToNonDelegatedEvent(domEventName, targetElement) {
		var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
		void 0 === JSCompiler_inline_result && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = /* @__PURE__ */ new Set());
		var listenerSetKey = domEventName + "__bubble";
		JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, !1), JSCompiler_inline_result.add(listenerSetKey));
	}
	function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
		var eventSystemFlags = 0;
		isCapturePhaseListener && (eventSystemFlags |= 4);
		addTrappedEventListener(target, domEventName, eventSystemFlags, isCapturePhaseListener);
	}
	var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
	function listenToAllSupportedEvents(rootContainerElement) {
		if (!rootContainerElement[listeningMarker]) {
			rootContainerElement[listeningMarker] = !0;
			allNativeEvents.forEach(function(domEventName) {
				"selectionchange" !== domEventName && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, !1, rootContainerElement), listenToNativeEvent(domEventName, !0, rootContainerElement));
			});
			var ownerDocument = 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
			null === ownerDocument || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = !0, listenToNativeEvent("selectionchange", !1, ownerDocument));
		}
	}
	function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
		switch (getEventPriority(domEventName)) {
			case 2:
				var listenerWrapper = dispatchDiscreteEvent;
				break;
			case 8:
				listenerWrapper = dispatchContinuousEvent;
				break;
			default: listenerWrapper = dispatchEvent;
		}
		eventSystemFlags = listenerWrapper.bind(null, domEventName, eventSystemFlags, targetContainer);
		listenerWrapper = void 0;
		!passiveBrowserEventsSupported || "touchstart" !== domEventName && "touchmove" !== domEventName && "wheel" !== domEventName || (listenerWrapper = !0);
		isCapturePhaseListener ? void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
			capture: !0,
			passive: listenerWrapper
		}) : targetContainer.addEventListener(domEventName, eventSystemFlags, !0) : void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, { passive: listenerWrapper }) : targetContainer.addEventListener(domEventName, eventSystemFlags, !1);
	}
	function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
		var ancestorInst = targetInst$jscomp$0;
		if (0 === (eventSystemFlags & 1) && 0 === (eventSystemFlags & 2) && null !== targetInst$jscomp$0) a: for (;;) {
			if (null === targetInst$jscomp$0) return;
			var nodeTag = targetInst$jscomp$0.tag;
			if (3 === nodeTag || 4 === nodeTag) {
				var container = targetInst$jscomp$0.stateNode.containerInfo;
				if (container === targetContainer) break;
				if (4 === nodeTag) for (nodeTag = targetInst$jscomp$0.return; null !== nodeTag;) {
					var grandTag = nodeTag.tag;
					if ((3 === grandTag || 4 === grandTag) && nodeTag.stateNode.containerInfo === targetContainer) return;
					nodeTag = nodeTag.return;
				}
				for (; null !== container;) {
					nodeTag = getClosestInstanceFromNode(container);
					if (null === nodeTag) return;
					grandTag = nodeTag.tag;
					if (5 === grandTag || 6 === grandTag || 26 === grandTag || 27 === grandTag) {
						targetInst$jscomp$0 = ancestorInst = nodeTag;
						continue a;
					}
					container = container.parentNode;
				}
			}
			targetInst$jscomp$0 = targetInst$jscomp$0.return;
		}
		batchedUpdates$1(function() {
			var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
			a: {
				var reactName = topLevelEventsToReactNames.get(domEventName);
				if (void 0 !== reactName) {
					var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
					switch (domEventName) {
						case "keypress": if (0 === getEventCharCode(nativeEvent)) break a;
						case "keydown":
						case "keyup":
							SyntheticEventCtor = SyntheticKeyboardEvent;
							break;
						case "focusin":
							reactEventType = "focus";
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "focusout":
							reactEventType = "blur";
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "beforeblur":
						case "afterblur":
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "click": if (2 === nativeEvent.button) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							SyntheticEventCtor = SyntheticMouseEvent;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							SyntheticEventCtor = SyntheticDragEvent;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							SyntheticEventCtor = SyntheticTouchEvent;
							break;
						case ANIMATION_END:
						case ANIMATION_ITERATION:
						case ANIMATION_START:
							SyntheticEventCtor = SyntheticAnimationEvent;
							break;
						case TRANSITION_END:
							SyntheticEventCtor = SyntheticTransitionEvent;
							break;
						case "scroll":
						case "scrollend":
							SyntheticEventCtor = SyntheticUIEvent;
							break;
						case "wheel":
							SyntheticEventCtor = SyntheticWheelEvent;
							break;
						case "copy":
						case "cut":
						case "paste":
							SyntheticEventCtor = SyntheticClipboardEvent;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							SyntheticEventCtor = SyntheticPointerEvent;
							break;
						case "submit":
							SyntheticEventCtor = SyntheticSubmitEvent;
							break;
						case "toggle":
						case "beforetoggle": SyntheticEventCtor = SyntheticToggleEvent;
					}
					var inCapturePhase = 0 !== (eventSystemFlags & 4), accumulateTargetOnly = !inCapturePhase && ("scroll" === domEventName || "scrollend" === domEventName), reactEventName = inCapturePhase ? null !== reactName ? reactName + "Capture" : null : reactName;
					inCapturePhase = [];
					for (var instance = targetInst, lastHostComponent; null !== instance;) {
						var _instance = instance;
						lastHostComponent = _instance.stateNode;
						_instance = _instance.tag;
						5 !== _instance && 26 !== _instance && 27 !== _instance || null === lastHostComponent || null === reactEventName || (_instance = getListener(instance, reactEventName), null != _instance && inCapturePhase.push(createDispatchListener(instance, _instance, lastHostComponent)));
						if (accumulateTargetOnly) break;
						instance = instance.return;
					}
					0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(reactName, reactEventType, null, nativeEvent, nativeEventTarget), dispatchQueue.push({
						event: reactName,
						listeners: inCapturePhase
					}));
				}
			}
			if (0 === (eventSystemFlags & 7)) {
				a: {
					SyntheticEventCtor = "mouseover" === domEventName || "pointerover" === domEventName;
					reactName = "mouseout" === domEventName || "pointerout" === domEventName;
					if (SyntheticEventCtor && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey])) break a;
					if (reactName || SyntheticEventCtor) {
						reactEventType = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (SyntheticEventCtor = nativeEventTarget.ownerDocument) ? SyntheticEventCtor.defaultView || SyntheticEventCtor.parentWindow : window;
						if (reactName) {
							if (SyntheticEventCtor = nativeEvent.relatedTarget || nativeEvent.toElement, reactName = targetInst, SyntheticEventCtor = SyntheticEventCtor ? getClosestInstanceFromNode(SyntheticEventCtor) : null, null !== SyntheticEventCtor && (accumulateTargetOnly = getNearestMountedFiber(SyntheticEventCtor), inCapturePhase = SyntheticEventCtor.tag, SyntheticEventCtor !== accumulateTargetOnly || 5 !== inCapturePhase && 27 !== inCapturePhase && 6 !== inCapturePhase)) SyntheticEventCtor = null;
						} else reactName = null, SyntheticEventCtor = targetInst;
						if (reactName !== SyntheticEventCtor) {
							inCapturePhase = SyntheticMouseEvent;
							_instance = "onMouseLeave";
							reactEventName = "onMouseEnter";
							instance = "mouse";
							if ("pointerout" === domEventName || "pointerover" === domEventName) inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer";
							accumulateTargetOnly = null == reactName ? reactEventType : getNodeFromInstance(reactName);
							lastHostComponent = null == SyntheticEventCtor ? reactEventType : getNodeFromInstance(SyntheticEventCtor);
							reactEventType = new inCapturePhase(_instance, instance + "leave", reactName, nativeEvent, nativeEventTarget);
							reactEventType.target = accumulateTargetOnly;
							reactEventType.relatedTarget = lastHostComponent;
							_instance = null;
							getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(reactEventName, instance + "enter", SyntheticEventCtor, nativeEvent, nativeEventTarget), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase);
							accumulateTargetOnly = _instance;
							inCapturePhase = reactName && SyntheticEventCtor ? getLowestCommonAncestor(reactName, SyntheticEventCtor, getParent) : null;
							null !== reactName && accumulateEnterLeaveListenersForEvent(dispatchQueue, reactEventType, reactName, inCapturePhase, !1);
							null !== SyntheticEventCtor && null !== accumulateTargetOnly && accumulateEnterLeaveListenersForEvent(dispatchQueue, accumulateTargetOnly, SyntheticEventCtor, inCapturePhase, !0);
						}
					}
				}
				a: {
					reactName = targetInst ? getNodeFromInstance(targetInst) : window;
					SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase();
					if ("select" === SyntheticEventCtor || "input" === SyntheticEventCtor && "file" === reactName.type) var getTargetInstFunc = getTargetInstForChangeEvent;
					else if (isTextInputElement(reactName)) if (isInputEventSupported) getTargetInstFunc = getTargetInstForInputOrChangeEvent;
					else {
						getTargetInstFunc = getTargetInstForInputEventPolyfill;
						var handleEventFunc = handleEventsForInputEventPolyfill;
					}
					else SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || "input" !== SyntheticEventCtor.toLowerCase() || "checkbox" !== reactName.type && "radio" !== reactName.type ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
					if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
						createAndAccumulateChangeEvent(dispatchQueue, getTargetInstFunc, nativeEvent, nativeEventTarget);
						break a;
					}
					handleEventFunc && handleEventFunc(domEventName, reactName, targetInst);
				}
				handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window;
				switch (domEventName) {
					case "focusin":
						if (isTextInputElement(handleEventFunc) || "true" === handleEventFunc.contentEditable) activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null;
						break;
					case "focusout":
						lastSelection = activeElementInst = activeElement = null;
						break;
					case "mousedown":
						mouseDown = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						mouseDown = !1;
						constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
						break;
					case "selectionchange": if (skipSelectionChangeEvent) break;
					case "keydown":
					case "keyup": constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
				}
				var fallbackData;
				if (canUseCompositionEvent) b: {
					switch (domEventName) {
						case "compositionstart":
							var eventType = "onCompositionStart";
							break b;
						case "compositionend":
							eventType = "onCompositionEnd";
							break b;
						case "compositionupdate":
							eventType = "onCompositionUpdate";
							break b;
					}
					eventType = void 0;
				}
				else isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : "keydown" === domEventName && 229 === nativeEvent.keyCode && (eventType = "onCompositionStart");
				eventType && (useFallbackCompositionData && "ko" !== nativeEvent.locale && (isComposing || "onCompositionStart" !== eventType ? "onCompositionEnd" === eventType && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = "value" in root ? root.value : root.textContent, isComposing = !0)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(eventType, domEventName, null, nativeEvent, nativeEventTarget), dispatchQueue.push({
					event: eventType,
					listeners: handleEventFunc
				}), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), null !== fallbackData && (eventType.data = fallbackData))));
				if (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent)) eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent("onBeforeInput", "beforeinput", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
					event: handleEventFunc,
					listeners: eventType
				}), handleEventFunc.data = fallbackData);
				extractEvents$1(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget);
			}
			processDispatchQueue(dispatchQueue, eventSystemFlags);
		});
	}
	function createDispatchListener(instance, listener, currentTarget) {
		return {
			instance,
			listener,
			currentTarget
		};
	}
	function accumulateTwoPhaseListeners(targetFiber, reactName) {
		for (var captureName = reactName + "Capture", listeners = []; null !== targetFiber;) {
			var _instance2 = targetFiber, stateNode = _instance2.stateNode;
			_instance2 = _instance2.tag;
			5 !== _instance2 && 26 !== _instance2 && 27 !== _instance2 || null === stateNode || (_instance2 = getListener(targetFiber, captureName), null != _instance2 && listeners.unshift(createDispatchListener(targetFiber, _instance2, stateNode)), _instance2 = getListener(targetFiber, reactName), null != _instance2 && listeners.push(createDispatchListener(targetFiber, _instance2, stateNode)));
			if (3 === targetFiber.tag) return listeners;
			targetFiber = targetFiber.return;
		}
		return [];
	}
	function getParent(inst) {
		if (null === inst) return null;
		do
			inst = inst.return;
		while (inst && 5 !== inst.tag && 27 !== inst.tag);
		return inst ? inst : null;
	}
	function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
		for (var registrationName = event._reactName, listeners = []; null !== target && target !== common;) {
			var _instance3 = target, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
			_instance3 = _instance3.tag;
			if (null !== alternate && alternate === common) break;
			5 !== _instance3 && 26 !== _instance3 && 27 !== _instance3 || null === stateNode || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target, registrationName), null != stateNode && listeners.unshift(createDispatchListener(target, stateNode, alternate))) : inCapturePhase || (stateNode = getListener(target, registrationName), null != stateNode && listeners.push(createDispatchListener(target, stateNode, alternate))));
			target = target.return;
		}
		0 !== listeners.length && dispatchQueue.push({
			event,
			listeners
		});
	}
	var NORMALIZE_NEWLINES_REGEX = /\r\n?/g, NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
	function normalizeMarkupForTextOrAttribute(markup) {
		return ("string" === typeof markup ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, "\n").replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
	}
	function checkForUnmatchedText(serverText, clientText) {
		clientText = normalizeMarkupForTextOrAttribute(clientText);
		return normalizeMarkupForTextOrAttribute(serverText) === clientText ? !0 : !1;
	}
	function setProp(domElement, tag, key, value, props, prevValue) {
		switch (key) {
			case "children":
				if ("string" === typeof value) "body" === tag || "textarea" === tag && "" === value || setTextContent(domElement, value);
				else if ("number" === typeof value || "bigint" === typeof value) "body" !== tag && setTextContent(domElement, "" + value);
				else return;
				break;
			case "className":
				setValueForKnownAttribute(domElement, "class", value);
				break;
			case "tabIndex":
				setValueForKnownAttribute(domElement, "tabindex", value);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				setValueForKnownAttribute(domElement, key, value);
				break;
			case "style":
				setValueForStyles(domElement, value, prevValue);
				return;
			case "data": if ("object" !== tag) {
				setValueForKnownAttribute(domElement, "data", value);
				break;
			}
			case "src":
			case "href":
				if ("" === value && ("a" !== tag || "href" !== key)) {
					domElement.removeAttribute(key);
					break;
				}
				if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) {
					domElement.removeAttribute(key);
					break;
				}
				value = sanitizeURL(value);
				domElement.setAttribute(key, value);
				break;
			case "action":
			case "formAction":
				if ("function" === typeof value) {
					domElement.setAttribute(key, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else "function" === typeof prevValue && ("formAction" === key ? ("input" !== tag && setProp(domElement, tag, "name", props.name, props, null), setProp(domElement, tag, "formEncType", props.formEncType, props, null), setProp(domElement, tag, "formMethod", props.formMethod, props, null), setProp(domElement, tag, "formTarget", props.formTarget, props, null)) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
				if (null == value || "symbol" === typeof value || "boolean" === typeof value) {
					domElement.removeAttribute(key);
					break;
				}
				value = sanitizeURL(value);
				domElement.setAttribute(key, value);
				break;
			case "onClick":
				null != value && (domElement.onclick = noop$1);
				return;
			case "onScroll":
				null != value && listenToNonDelegatedEvent("scroll", domElement);
				return;
			case "onScrollEnd":
				null != value && listenToNonDelegatedEvent("scrollend", domElement);
				return;
			case "dangerouslySetInnerHTML":
				if (null != value) {
					if ("object" !== typeof value || !("__html" in value)) throw Error(formatProdErrorMessage(61));
					key = value.__html;
					if (null != key) {
						if (null != props.children) throw Error(formatProdErrorMessage(60));
						(null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
					}
				}
				break;
			case "multiple":
				domElement.multiple = value && "function" !== typeof value && "symbol" !== typeof value;
				break;
			case "muted":
				domElement.muted = value && "function" !== typeof value && "symbol" !== typeof value;
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (null == value || "function" === typeof value || "boolean" === typeof value || "symbol" === typeof value) {
					domElement.removeAttribute("xlink:href");
					break;
				}
				key = sanitizeURL(value);
				domElement.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", key);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
				break;
			case "capture":
			case "download":
				!0 === value ? domElement.setAttribute(key, "") : !1 !== value && null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				null != value && "function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "rowSpan":
			case "start":
				null == value || "function" === typeof value || "symbol" === typeof value || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
				break;
			case "popover":
				listenToNonDelegatedEvent("beforetoggle", domElement);
				listenToNonDelegatedEvent("toggle", domElement);
				setValueForAttribute(domElement, "popover", value);
				break;
			case "xlinkActuate":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:actuate", value);
				break;
			case "xlinkArcrole":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:arcrole", value);
				break;
			case "xlinkRole":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:role", value);
				break;
			case "xlinkShow":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:show", value);
				break;
			case "xlinkTitle":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:title", value);
				break;
			case "xlinkType":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:type", value);
				break;
			case "xmlBase":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:base", value);
				break;
			case "xmlLang":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:lang", value);
				break;
			case "xmlSpace":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:space", value);
				break;
			case "is":
				setValueForAttribute(domElement, "is", value);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < key.length) || "o" !== key[0] && "O" !== key[0] || "n" !== key[1] && "N" !== key[1]) key = aliases.get(key) || key, setValueForAttribute(domElement, key, value);
			else return;
		}
		viewTransitionMutationContext = !0;
	}
	function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
		switch (key) {
			case "style":
				setValueForStyles(domElement, value, prevValue);
				return;
			case "dangerouslySetInnerHTML":
				if (null != value) {
					if ("object" !== typeof value || !("__html" in value)) throw Error(formatProdErrorMessage(61));
					key = value.__html;
					if (null != key) {
						if (null != props.children) throw Error(formatProdErrorMessage(60));
						(null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
					}
				}
				break;
			case "children":
				if ("string" === typeof value) setTextContent(domElement, value);
				else if ("number" === typeof value || "bigint" === typeof value) setTextContent(domElement, "" + value);
				else return;
				break;
			case "onScroll":
				null != value && listenToNonDelegatedEvent("scroll", domElement);
				return;
			case "onScrollEnd":
				null != value && listenToNonDelegatedEvent("scrollend", domElement);
				return;
			case "onClick":
				null != value && (domElement.onclick = noop$1);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!registrationNameDependencies.hasOwnProperty(key)) a: {
					if ("o" === key[0] && "n" === key[1] && (props = key.endsWith("Capture"), prevValue = key.slice(2, props ? key.length - 7 : void 0), tag = domElement[internalPropsKey] || null, tag = null != tag ? tag[key] : null, "function" === typeof tag && domElement.removeEventListener(prevValue, tag, props), "function" === typeof value)) {
						"function" !== typeof tag && null !== tag && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key));
						domElement.addEventListener(prevValue, value, props);
						break a;
					}
					viewTransitionMutationContext = !0;
					key in domElement ? domElement[key] = value : !0 === value ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
				}
				return;
		}
		viewTransitionMutationContext = !0;
	}
	function setInitialProperties(domElement, tag, props) {
		switch (tag) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				listenToNonDelegatedEvent("error", domElement);
				listenToNonDelegatedEvent("load", domElement);
				var hasSrc = !1, hasSrcSet = !1, propKey;
				for (propKey in props) if (props.hasOwnProperty(propKey)) {
					var propValue = props[propKey];
					if (null != propValue) switch (propKey) {
						case "src":
							hasSrc = !0;
							break;
						case "srcSet":
							hasSrcSet = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(137, tag));
						default: setProp(domElement, tag, propKey, propValue, props, null);
					}
				}
				hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null);
				hasSrc && setProp(domElement, tag, "src", props.src, props, null);
				return;
			case "input":
				listenToNonDelegatedEvent("invalid", domElement);
				var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
				for (hasSrc in props) if (props.hasOwnProperty(hasSrc)) {
					var propValue$204 = props[hasSrc];
					if (null != propValue$204) switch (hasSrc) {
						case "name":
							hasSrcSet = propValue$204;
							break;
						case "type":
							propValue = propValue$204;
							break;
						case "checked":
							checked = propValue$204;
							break;
						case "defaultChecked":
							defaultChecked = propValue$204;
							break;
						case "value":
							propKey = propValue$204;
							break;
						case "defaultValue":
							defaultValue = propValue$204;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (null != propValue$204) throw Error(formatProdErrorMessage(137, tag));
							break;
						default: setProp(domElement, tag, hasSrc, propValue$204, props, null);
					}
				}
				initInput(domElement, propKey, defaultValue, checked, defaultChecked, propValue, hasSrcSet, !1);
				return;
			case "select":
				listenToNonDelegatedEvent("invalid", domElement);
				hasSrc = propValue = propKey = null;
				for (hasSrcSet in props) if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], null != defaultValue)) switch (hasSrcSet) {
					case "value":
						propKey = defaultValue;
						break;
					case "defaultValue":
						propValue = defaultValue;
						break;
					case "multiple": hasSrc = defaultValue;
					default: setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
				}
				tag = propKey;
				props = propValue;
				domElement.multiple = !!hasSrc;
				null != tag ? updateOptions(domElement, !!hasSrc, tag, !1) : null != props && updateOptions(domElement, !!hasSrc, props, !0);
				return;
			case "textarea":
				listenToNonDelegatedEvent("invalid", domElement);
				propKey = hasSrcSet = hasSrc = null;
				for (propValue in props) if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], null != defaultValue)) switch (propValue) {
					case "value":
						hasSrc = defaultValue;
						break;
					case "defaultValue":
						hasSrcSet = defaultValue;
						break;
					case "children":
						propKey = defaultValue;
						break;
					case "dangerouslySetInnerHTML":
						if (null != defaultValue) throw Error(formatProdErrorMessage(91));
						break;
					default: setProp(domElement, tag, propValue, defaultValue, props, null);
				}
				initTextarea(domElement, hasSrc, hasSrcSet, propKey);
				return;
			case "option":
				for (checked in props) if (props.hasOwnProperty(checked) && (hasSrc = props[checked], null != hasSrc)) switch (checked) {
					case "selected":
						domElement.selected = hasSrc && "function" !== typeof hasSrc && "symbol" !== typeof hasSrc;
						break;
					default: setProp(domElement, tag, checked, hasSrc, props, null);
				}
				return;
			case "dialog":
				listenToNonDelegatedEvent("beforetoggle", domElement);
				listenToNonDelegatedEvent("toggle", domElement);
				listenToNonDelegatedEvent("cancel", domElement);
				listenToNonDelegatedEvent("close", domElement);
				break;
			case "iframe":
			case "object":
				listenToNonDelegatedEvent("load", domElement);
				break;
			case "video":
			case "audio":
				for (hasSrc = 0; hasSrc < mediaEventTypes.length; hasSrc++) listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
				break;
			case "image":
				listenToNonDelegatedEvent("error", domElement);
				listenToNonDelegatedEvent("load", domElement);
				break;
			case "details":
				listenToNonDelegatedEvent("toggle", domElement);
				break;
			case "embed":
			case "source":
			case "link": listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (defaultChecked in props) if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], null != hasSrc)) switch (defaultChecked) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(137, tag));
					default: setProp(domElement, tag, defaultChecked, hasSrc, props, null);
				}
				return;
			default: if (isCustomElement(tag)) {
				for (propValue$204 in props) props.hasOwnProperty(propValue$204) && (hasSrc = props[propValue$204], void 0 !== hasSrc && setPropOnCustomElement(domElement, tag, propValue$204, hasSrc, props, void 0));
				return;
			}
		}
		for (defaultValue in props) props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], null != hasSrc && setProp(domElement, tag, defaultValue, hasSrc, props, null));
	}
	var emptyProps = {};
	function updateProperties(domElement, tag, lastProps, nextProps) {
		switch (tag) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
				for (propKey in lastProps) {
					var lastProp = lastProps[propKey];
					if (lastProps.hasOwnProperty(propKey) && null != lastProp) switch (propKey) {
						case "checked": break;
						case "value": break;
						case "defaultValue": lastDefaultValue = lastProp;
						default: nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
					}
				}
				for (var propKey$221 in nextProps) {
					var propKey = nextProps[propKey$221];
					lastProp = lastProps[propKey$221];
					if (nextProps.hasOwnProperty(propKey$221) && (null != propKey || null != lastProp)) switch (propKey$221) {
						case "type":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							type = propKey;
							break;
						case "name":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							name = propKey;
							break;
						case "checked":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							checked = propKey;
							break;
						case "defaultChecked":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							defaultChecked = propKey;
							break;
						case "value":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							value = propKey;
							break;
						case "defaultValue":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							defaultValue = propKey;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (null != propKey) throw Error(formatProdErrorMessage(137, tag));
							break;
						default: propKey !== lastProp && setProp(domElement, tag, propKey$221, propKey, nextProps, lastProp);
					}
				}
				updateInput(domElement, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name);
				return;
			case "select":
				propKey = value = defaultValue = propKey$221 = null;
				for (type in lastProps) if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && null != lastDefaultValue) switch (type) {
					case "value": break;
					case "multiple": propKey = lastDefaultValue;
					default: nextProps.hasOwnProperty(type) || setProp(domElement, tag, type, null, nextProps, lastDefaultValue);
				}
				for (name in nextProps) if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (null != type || null != lastDefaultValue)) switch (name) {
					case "value":
						type !== lastDefaultValue && (viewTransitionMutationContext = !0);
						propKey$221 = type;
						break;
					case "defaultValue":
						type !== lastDefaultValue && (viewTransitionMutationContext = !0);
						defaultValue = type;
						break;
					case "multiple": type !== lastDefaultValue && (viewTransitionMutationContext = !0), value = type;
					default: type !== lastDefaultValue && setProp(domElement, tag, name, type, nextProps, lastDefaultValue);
				}
				tag = defaultValue;
				lastProps = value;
				nextProps = propKey;
				null != propKey$221 ? updateOptions(domElement, !!lastProps, propKey$221, !1) : !!nextProps !== !!lastProps && (null != tag ? updateOptions(domElement, !!lastProps, tag, !0) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", !1));
				return;
			case "textarea":
				propKey = propKey$221 = null;
				for (defaultValue in lastProps) if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && null != name && !nextProps.hasOwnProperty(defaultValue)) switch (defaultValue) {
					case "value": break;
					case "children": break;
					default: setProp(domElement, tag, defaultValue, null, nextProps, name);
				}
				for (value in nextProps) if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (null != name || null != type)) switch (value) {
					case "value":
						name !== type && (viewTransitionMutationContext = !0);
						propKey$221 = name;
						break;
					case "defaultValue":
						name !== type && (viewTransitionMutationContext = !0);
						propKey = name;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (null != name) throw Error(formatProdErrorMessage(91));
						break;
					default: name !== type && setProp(domElement, tag, value, name, nextProps, type);
				}
				updateTextarea(domElement, propKey$221, propKey);
				return;
			case "option":
				for (var propKey$237 in lastProps) if (propKey$221 = lastProps[propKey$237], lastProps.hasOwnProperty(propKey$237) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$237)) switch (propKey$237) {
					case "selected":
						domElement.selected = !1;
						break;
					default: setProp(domElement, tag, propKey$237, null, nextProps, propKey$221);
				}
				for (lastDefaultValue in nextProps) if (propKey$221 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$221 !== propKey && (null != propKey$221 || null != propKey)) switch (lastDefaultValue) {
					case "selected":
						propKey$221 !== propKey && (viewTransitionMutationContext = !0);
						domElement.selected = propKey$221 && "function" !== typeof propKey$221 && "symbol" !== typeof propKey$221;
						break;
					default: setProp(domElement, tag, lastDefaultValue, propKey$221, nextProps, propKey);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var propKey$242 in lastProps) propKey$221 = lastProps[propKey$242], lastProps.hasOwnProperty(propKey$242) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$242) && setProp(domElement, tag, propKey$242, null, nextProps, propKey$221);
				for (checked in nextProps) if (propKey$221 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$221 !== propKey && (null != propKey$221 || null != propKey)) switch (checked) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (null != propKey$221) throw Error(formatProdErrorMessage(137, tag));
						break;
					default: setProp(domElement, tag, checked, propKey$221, nextProps, propKey);
				}
				return;
			default: if (isCustomElement(tag)) {
				for (var propKey$247 in lastProps) propKey$221 = lastProps[propKey$247], lastProps.hasOwnProperty(propKey$247) && void 0 !== propKey$221 && !nextProps.hasOwnProperty(propKey$247) && setPropOnCustomElement(domElement, tag, propKey$247, void 0, nextProps, propKey$221);
				for (defaultChecked in nextProps) propKey$221 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$221 === propKey || void 0 === propKey$221 && void 0 === propKey || setPropOnCustomElement(domElement, tag, defaultChecked, propKey$221, nextProps, propKey);
				return;
			}
		}
		for (var propKey$252 in lastProps) propKey$221 = lastProps[propKey$252], lastProps.hasOwnProperty(propKey$252) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$252) && setProp(domElement, tag, propKey$252, null, nextProps, propKey$221);
		for (lastProp in nextProps) propKey$221 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$221 === propKey || null == propKey$221 && null == propKey || setProp(domElement, tag, lastProp, propKey$221, nextProps, propKey);
	}
	function isLikelyStaticResource(initiatorType) {
		switch (initiatorType) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function estimateBandwidth() {
		if ("function" === typeof performance.getEntriesByType) {
			for (var count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource"), i = 0; i < resourceEntries.length; i++) {
				var entry = resourceEntries[i], transferSize = entry.transferSize, initiatorType = entry.initiatorType, duration = entry.duration;
				if (transferSize && duration && isLikelyStaticResource(initiatorType)) {
					initiatorType = 0;
					duration = entry.responseEnd;
					for (i += 1; i < resourceEntries.length; i++) {
						var overlapEntry = resourceEntries[i], overlapStartTime = overlapEntry.startTime;
						if (overlapStartTime > duration) break;
						var overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
						overlapTransferSize && isLikelyStaticResource(overlapInitiatorType) && (overlapEntry = overlapEntry.responseEnd, initiatorType += overlapTransferSize * (overlapEntry < duration ? 1 : (duration - overlapStartTime) / (overlapEntry - overlapStartTime)));
					}
					--i;
					bits += 8 * (transferSize + initiatorType) / (entry.duration / 1e3);
					count++;
					if (10 < count) break;
				}
			}
			if (0 < count) return bits / count / 1e6;
		}
		return navigator.connection && (count = navigator.connection.downlink, "number" === typeof count) ? count : 5;
	}
	var eventsEnabled = null, selectionInformation = null;
	function getOwnerDocumentFromRootContainer(rootContainerElement) {
		return 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
	}
	function getOwnHostContext(namespaceURI) {
		switch (namespaceURI) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function getChildHostContextProd(parentNamespace, type) {
		if (0 === parentNamespace) switch (type) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return 1 === parentNamespace && "foreignObject" === type ? 0 : parentNamespace;
	}
	function createHoistableInstance(type, props, rootContainerInstance, internalInstanceHandle) {
		rootContainerInstance = getOwnerDocumentFromRootContainer(rootContainerInstance).createElement(type);
		rootContainerInstance[internalInstanceKey] = internalInstanceHandle;
		rootContainerInstance[internalPropsKey] = props;
		setInitialProperties(rootContainerInstance, type, props);
		markNodeAsHoistable(rootContainerInstance);
		return rootContainerInstance;
	}
	function shouldSetTextContent(type, props) {
		return "textarea" === type || "noscript" === type || "string" === typeof props.children || "number" === typeof props.children || "bigint" === typeof props.children || "object" === typeof props.dangerouslySetInnerHTML && null !== props.dangerouslySetInnerHTML && null != props.dangerouslySetInnerHTML.__html;
	}
	var currentPopstateTransitionEvent = null;
	function shouldAttemptEagerTransition() {
		var event = window.event;
		if (event && "popstate" === event.type) {
			if (event === currentPopstateTransitionEvent) return !1;
			currentPopstateTransitionEvent = event;
			return !0;
		}
		currentPopstateTransitionEvent = null;
		return !1;
	}
	var scheduleTimeout = "function" === typeof setTimeout ? setTimeout : void 0, cancelTimeout = "function" === typeof clearTimeout ? clearTimeout : void 0, localPromise = "function" === typeof Promise ? Promise : void 0, localRequestAnimationFrame = "function" === typeof requestAnimationFrame ? requestAnimationFrame : scheduleTimeout, scheduleMicrotask = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof localPromise ? function(callback) {
		return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
	} : scheduleTimeout;
	function handleErrorInNextTick(error) {
		setTimeout(function() {
			throw error;
		});
	}
	function isSingletonScope(type) {
		return "head" === type;
	}
	function clearHydrationBoundary(parentInstance, hydrationInstance) {
		var node = hydrationInstance, depth = 0;
		do {
			var nextNode = node.nextSibling;
			parentInstance.removeChild(node);
			if (nextNode && 8 === nextNode.nodeType) if (node = nextNode.data, "/$" === node || "/&" === node) {
				if (0 === depth) {
					parentInstance.removeChild(nextNode);
					retryIfBlockedOn(hydrationInstance);
					return;
				}
				depth--;
			} else if ("$" === node || "$?" === node || "$~" === node || "$!" === node || "&" === node) depth++;
			else if ("html" === node) clearSingletonPreambleContribution(parentInstance.ownerDocument.documentElement);
			else if ("head" === node) {
				node = parentInstance.ownerDocument.head;
				clearSingletonPreambleContribution(node);
				for (var node$jscomp$0 = node.firstChild; node$jscomp$0;) {
					var nextNode$jscomp$0 = node$jscomp$0.nextSibling, nodeName = node$jscomp$0.nodeName;
					node$jscomp$0[internalHoistableMarker] || "SCRIPT" === nodeName || "STYLE" === nodeName || "LINK" === nodeName && "stylesheet" === node$jscomp$0.rel.toLowerCase() || node.removeChild(node$jscomp$0);
					node$jscomp$0 = nextNode$jscomp$0;
				}
			} else "body" === node && clearSingletonPreambleContribution(parentInstance.ownerDocument.body);
			node = nextNode;
		} while (node);
		retryIfBlockedOn(hydrationInstance);
	}
	function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
		var node = suspenseInstance;
		suspenseInstance = 0;
		do {
			var nextNode = node.nextSibling;
			1 === node.nodeType ? isHidden ? (node._stashedDisplay = node.style.display, node.style.display = "none") : (node.style.display = node._stashedDisplay || "", "" === node.getAttribute("style") && node.removeAttribute("style")) : 3 === node.nodeType && (isHidden ? (node._stashedText = node.nodeValue, node.nodeValue = "") : node.nodeValue = node._stashedText || "");
			if (nextNode && 8 === nextNode.nodeType) if (node = nextNode.data, "/$" === node) if (0 === suspenseInstance) break;
			else suspenseInstance--;
			else "$" !== node && "$?" !== node && "$~" !== node && "$!" !== node || suspenseInstance++;
			node = nextNode;
		} while (node);
	}
	function applyViewTransitionName(instance, name, className) {
		name = CSS.escape(name) !== name ? "r-" + btoa(name).replace(/=/g, "") : name;
		instance.style.viewTransitionName = name;
		null != className && (instance.style.viewTransitionClass = className);
		className = getComputedStyle(instance);
		if ("inline" === className.display) {
			name = instance.getClientRects();
			if (1 === name.length) var JSCompiler_inline_result = 1;
			else for (var i = JSCompiler_inline_result = 0; i < name.length; i++) {
				var rect = name[i];
				0 < rect.width && 0 < rect.height && JSCompiler_inline_result++;
			}
			1 === JSCompiler_inline_result && (instance = instance.style, instance.display = 1 === name.length ? "inline-block" : "block", instance.marginTop = "-" + className.paddingTop, instance.marginBottom = "-" + className.paddingBottom);
		}
	}
	function restoreViewTransitionName(instance, props) {
		instance = instance.style;
		props = props.style;
		var viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionName") ? props.viewTransitionName : props.hasOwnProperty("view-transition-name") ? props["view-transition-name"] : null : null;
		instance.viewTransitionName = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
		viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionClass") ? props.viewTransitionClass : props.hasOwnProperty("view-transition-class") ? props["view-transition-class"] : null : null;
		instance.viewTransitionClass = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
		"inline-block" === instance.display && (null == props ? instance.display = instance.margin = "" : (viewTransitionName = props.display, instance.display = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, viewTransitionName = props.margin, null != viewTransitionName ? instance.margin = viewTransitionName : (viewTransitionName = props.hasOwnProperty("marginTop") ? props.marginTop : props["margin-top"], instance.marginTop = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, props = props.hasOwnProperty("marginBottom") ? props.marginBottom : props["margin-bottom"], instance.marginBottom = null == props || "boolean" === typeof props ? "" : props)));
	}
	function createMeasurement(rect, computedStyle, element) {
		element = element.ownerDocument.defaultView;
		return {
			rect,
			abs: "absolute" === computedStyle.position || "fixed" === computedStyle.position,
			clip: "none" !== computedStyle.clipPath || "visible" !== computedStyle.overflow || "none" !== computedStyle.filter || "none" !== computedStyle.mask || "none" !== computedStyle.mask || "0px" !== computedStyle.borderRadius,
			view: 0 <= rect.bottom && 0 <= rect.right && rect.top <= element.innerHeight && rect.left <= element.innerWidth
		};
	}
	function measureInstance(instance) {
		return createMeasurement(instance.getBoundingClientRect(), getComputedStyle(instance), instance);
	}
	function measureClonedInstance(instance) {
		var measuredRect = instance.getBoundingClientRect();
		measuredRect = new DOMRect(measuredRect.x + 2e4, measuredRect.y + 2e4, measuredRect.width, measuredRect.height);
		var computedStyle = getComputedStyle(instance);
		return createMeasurement(measuredRect, computedStyle, instance);
	}
	function forceLayout(ownerDocument) {
		return ownerDocument.documentElement.clientHeight;
	}
	function waitForImageToLoad(resolve) {
		this.addEventListener("load", resolve);
		this.addEventListener("error", resolve);
	}
	function startViewTransition(suspendedState, rootContainer, transitionTypes, mutationCallback, layoutCallback, afterMutationCallback, spawnedWorkCallback, passiveCallback, errorCallback) {
		var ownerDocument = 9 === rootContainer.nodeType ? rootContainer : rootContainer.ownerDocument;
		try {
			var transition = ownerDocument.startViewTransition({
				update: function() {
					var ownerWindow = ownerDocument.defaultView, pendingNavigation = ownerWindow.navigation && ownerWindow.navigation.transition, previousFontLoadingStatus = ownerDocument.fonts.status;
					mutationCallback();
					var blockingPromises = [];
					"loaded" === previousFontLoadingStatus && (forceLayout(ownerDocument), "loading" === ownerDocument.fonts.status && blockingPromises.push(ownerDocument.fonts.ready));
					previousFontLoadingStatus = blockingPromises.length;
					if (null !== suspendedState) for (var suspenseyImages = suspendedState.suspenseyImages, imgBytes = 0, i = 0; i < suspenseyImages.length; i++) {
						var suspenseyImage = suspenseyImages[i];
						if (!suspenseyImage.complete) {
							var rect = suspenseyImage.getBoundingClientRect();
							if (0 < rect.bottom && 0 < rect.right && rect.top < ownerWindow.innerHeight && rect.left < ownerWindow.innerWidth) {
								imgBytes += estimateImageBytes(suspenseyImage);
								if (imgBytes > estimatedBytesWithinLimit) {
									blockingPromises.length = previousFontLoadingStatus;
									break;
								}
								suspenseyImage = new Promise(waitForImageToLoad.bind(suspenseyImage));
								blockingPromises.push(suspenseyImage);
							}
						}
					}
					if (0 < blockingPromises.length) return ownerWindow = Promise.race([Promise.all(blockingPromises), new Promise(function(resolve) {
						return setTimeout(resolve, 500);
					})]).then(layoutCallback, layoutCallback), (pendingNavigation ? Promise.allSettled([pendingNavigation.finished, ownerWindow]) : ownerWindow).then(afterMutationCallback, afterMutationCallback);
					layoutCallback();
					if (pendingNavigation) return pendingNavigation.finished.then(afterMutationCallback, afterMutationCallback);
					afterMutationCallback();
				},
				types: transitionTypes
			});
			ownerDocument.__reactViewTransition = transition;
			var viewTransitionAnimations = [];
			transition.ready.then(function() {
				for (var animations = ownerDocument.documentElement.getAnimations({ subtree: !0 }), i = 0; i < animations.length; i++) {
					var animation = animations[i], effect = animation.effect, pseudoElement = effect.pseudoElement;
					if (null != pseudoElement && pseudoElement.startsWith("::view-transition")) {
						viewTransitionAnimations.push(animation);
						animation = effect.getKeyframes();
						for (var height = pseudoElement = void 0, unchangedDimensions = !0, j = 0; j < animation.length; j++) {
							var keyframe = animation[j], w = keyframe.width;
							if (void 0 === pseudoElement) pseudoElement = w;
							else if (pseudoElement !== w) {
								unchangedDimensions = !1;
								break;
							}
							w = keyframe.height;
							if (void 0 === height) height = w;
							else if (height !== w) {
								unchangedDimensions = !1;
								break;
							}
							delete keyframe.width;
							delete keyframe.height;
							"none" === keyframe.transform && delete keyframe.transform;
						}
						unchangedDimensions && void 0 !== pseudoElement && void 0 !== height && (effect.setKeyframes(animation), unchangedDimensions = getComputedStyle(effect.target, effect.pseudoElement), unchangedDimensions.width !== pseudoElement || unchangedDimensions.height !== height) && (unchangedDimensions = animation[0], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, unchangedDimensions = animation[animation.length - 1], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, effect.setKeyframes(animation));
					}
				}
				spawnedWorkCallback();
			}, function(error) {
				ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
				try {
					if ("object" === typeof error && null !== error) switch (error.name) {
						case "InvalidStateError": if ("View transition was skipped because document visibility state is hidden." === error.message || "Skipping view transition because document visibility state has become hidden." === error.message || "Skipping view transition because viewport size changed." === error.message || "Transition was aborted because of invalid state" === error.message) error = null;
					}
					null !== error && errorCallback(error);
				} finally {
					mutationCallback(), layoutCallback(), spawnedWorkCallback();
				}
			});
			transition.finished.finally(function() {
				for (var i = 0; i < viewTransitionAnimations.length; i++) viewTransitionAnimations[i].cancel();
				ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
				passiveCallback();
			});
			return transition;
		} catch (x) {
			return mutationCallback(), layoutCallback(), spawnedWorkCallback(), null;
		}
	}
	function ViewTransitionPseudoElement(pseudo, name) {
		this._scope = document.documentElement;
		this._selector = "::view-transition-" + pseudo + "(" + name + ")";
	}
	ViewTransitionPseudoElement.prototype.animate = function(keyframes, options) {
		options = "number" === typeof options ? { duration: options } : assign({}, options);
		options.pseudoElement = this._selector;
		return this._scope.animate(keyframes, options);
	};
	ViewTransitionPseudoElement.prototype.getAnimations = function() {
		for (var scope = this._scope, selector = this._selector, animations = scope.getAnimations({ subtree: !0 }), result = [], i = 0; i < animations.length; i++) {
			var effect = animations[i].effect;
			null !== effect && effect.target === scope && effect.pseudoElement === selector && result.push(animations[i]);
		}
		return result;
	};
	ViewTransitionPseudoElement.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function createViewTransitionInstance(name) {
		return {
			name,
			group: new ViewTransitionPseudoElement("group", name),
			imagePair: new ViewTransitionPseudoElement("image-pair", name),
			old: new ViewTransitionPseudoElement("old", name),
			new: new ViewTransitionPseudoElement("new", name)
		};
	}
	function FragmentInstance(fragmentFiber) {
		this._fragmentFiber = fragmentFiber;
		this._observers = this._eventListeners = null;
	}
	FragmentInstance.prototype.addEventListener = function(type, listener, optionsOrUseCapture) {
		var signal = null, cleanup = null;
		if (null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && (signal = optionsOrUseCapture.signal || null, null !== signal && signal.aborted)) return;
		null === this._eventListeners && (this._eventListeners = []);
		var listeners = this._eventListeners;
		if (-1 === indexOfEventListener(listeners, type, listener, optionsOrUseCapture)) {
			var fragmentInstance = this, attachedListener = listener;
			null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && !0 === optionsOrUseCapture.once && (attachedListener = function(event) {
				fragmentInstance.removeEventListener(type, listener, optionsOrUseCapture);
				"function" === typeof listener ? listener.call(this, event) : listener.handleEvent(event);
			});
			null !== signal && (cleanup = fragmentInstance.removeEventListener.bind(fragmentInstance, type, listener, optionsOrUseCapture), signal.addEventListener("abort", cleanup, { once: !0 }), cleanup = signal.removeEventListener.bind(signal, "abort", cleanup));
			signal = getAttachOptions(optionsOrUseCapture);
			listeners.push({
				type,
				listener,
				optionsOrUseCapture,
				attachedListener,
				cleanup
			});
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, addEventListenerToChild, type, attachedListener, signal);
		}
		this._eventListeners = listeners;
	};
	function addEventListenerToChild(child, type, listener, optionsOrUseCapture) {
		getInstanceFromHostFiber(child).addEventListener(type, listener, optionsOrUseCapture);
		return !1;
	}
	FragmentInstance.prototype.removeEventListener = function(type, listener, optionsOrUseCapture) {
		var listeners = this._eventListeners;
		if (null !== listeners && (listener = indexOfEventListener(listeners, type, listener, optionsOrUseCapture), -1 !== listener)) {
			var _listeners$index = listeners[listener];
			optionsOrUseCapture = _listeners$index.attachedListener;
			var cleanup = _listeners$index.cleanup;
			_listeners$index = getAttachOptions(_listeners$index.optionsOrUseCapture);
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, removeEventListenerFromChild, type, optionsOrUseCapture, _listeners$index);
			listeners.splice(listener, 1);
			null !== cleanup && cleanup();
		}
	};
	function removeEventListenerFromChild(child, type, listener, optionsOrUseCapture) {
		getInstanceFromHostFiber(child).removeEventListener(type, listener, optionsOrUseCapture);
		return !1;
	}
	function getAttachOptions(opts) {
		return null != opts && "boolean" !== typeof opts && (!0 === opts.once || opts.signal instanceof AbortSignal) ? {
			capture: opts.capture,
			passive: opts.passive
		} : opts;
	}
	function normalizeListenerOptions(opts) {
		return null == opts ? "c=0" : "boolean" === typeof opts ? "c=" + (opts ? "1" : "0") : "c=" + (opts.capture ? "1" : "0");
	}
	function indexOfEventListener(eventListeners, type, listener, optionsOrUseCapture) {
		if (0 === eventListeners.length) return -1;
		optionsOrUseCapture = normalizeListenerOptions(optionsOrUseCapture);
		for (var i = 0; i < eventListeners.length; i++) {
			var item = eventListeners[i];
			if (item.type === type && item.listener === listener && normalizeListenerOptions(item.optionsOrUseCapture) === optionsOrUseCapture) return i;
		}
		return -1;
	}
	FragmentInstance.prototype.dispatchEvent = function(event) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		if (null === parentHostFiber) return !0;
		parentHostFiber = getInstanceFromHostFiber(parentHostFiber);
		var eventListeners = this._eventListeners;
		if (null !== eventListeners && 0 < eventListeners.length || !event.bubbles) {
			var temp = 9 === parentHostFiber.nodeType ? parentHostFiber.createComment("") : document.createTextNode("");
			if (eventListeners) for (var i = 0; i < eventListeners.length; i++) {
				var _eventListeners$i = eventListeners[i];
				temp.addEventListener(_eventListeners$i.type, _eventListeners$i.attachedListener, getAttachOptions(_eventListeners$i.optionsOrUseCapture));
			}
			parentHostFiber.appendChild(temp);
			event = temp.dispatchEvent(event);
			if (eventListeners) for (i = 0; i < eventListeners.length; i++) _eventListeners$i = eventListeners[i], temp.removeEventListener(_eventListeners$i.type, _eventListeners$i.attachedListener, getAttachOptions(_eventListeners$i.optionsOrUseCapture));
			parentHostFiber.removeChild(temp);
			return event;
		}
		return parentHostFiber.dispatchEvent(event);
	};
	FragmentInstance.prototype.focus = function(focusOptions) {
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !0, setFocusOnFiberIfFocusable, focusOptions, void 0, void 0);
	};
	function setFocusOnFiberIfFocusable(fiber, focusOptions) {
		if (6 === fiber.tag) return !1;
		fiber = getInstanceFromHostFiber(fiber);
		return setFocusIfFocusable(fiber, focusOptions);
	}
	FragmentInstance.prototype.focusLast = function(focusOptions) {
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !0, collectChildren, children, void 0, void 0);
		for (var i = children.length - 1; 0 <= i && !setFocusOnFiberIfFocusable(children[i], focusOptions); i--);
	};
	function collectChildren(child, collection) {
		collection.push(child);
		return !1;
	}
	FragmentInstance.prototype.blur = function() {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		null !== parentHostFiber && (parentHostFiber = getInstanceFromHostFiber(parentHostFiber), parentHostFiber = getOwnerDocumentFromRootContainer(parentHostFiber).activeElement, null !== parentHostFiber && traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, blurActiveElementWithinFragment, parentHostFiber, void 0, void 0));
	};
	function blurActiveElementWithinFragment(child, activeElement) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		return child === activeElement || child.contains(activeElement) ? (activeElement.blur(), !0) : !1;
	}
	FragmentInstance.prototype.observeUsing = function(observer) {
		null === this._observers && (this._observers = /* @__PURE__ */ new Set());
		this._observers.add(observer);
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, observeChild, observer, void 0, void 0);
	};
	function observeChild(child, observer) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		observer.observe(child);
		return !1;
	}
	FragmentInstance.prototype.unobserveUsing = function(observer) {
		var observers = this._observers;
		if (null !== observers && observers.has(observer)) {
			observers.delete(observer);
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, unobserveChild, observer, void 0, void 0);
			for (var i = observers = 0; i < pendingIntersectionUnobserves.length; i++) {
				var pending = pendingIntersectionUnobserves[i];
				pending.fragmentInstance === this && pending.observer === observer ? observer.unobserve(pending.instance) : pendingIntersectionUnobserves[observers++] = pending;
			}
			pendingIntersectionUnobserves.length = observers;
		}
	};
	function unobserveChild(child, observer) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		observer.unobserve(child);
		return !1;
	}
	var pendingIntersectionUnobserves = [], intersectionUnobserveScheduled = !1;
	function schedulePendingIntersectionUnobserve(fragmentInstance, observer, instance) {
		pendingIntersectionUnobserves.push({
			fragmentInstance,
			observer,
			instance
		});
		intersectionUnobserveScheduled || (intersectionUnobserveScheduled = !0, requestPostPaintCallback(function() {
			intersectionUnobserveScheduled = !1;
			var pending = pendingIntersectionUnobserves;
			pendingIntersectionUnobserves = [];
			for (var i = 0; i < pending.length; i++) {
				var item = pending[i];
				item.observer.unobserve(item.instance);
			}
		}));
	}
	FragmentInstance.prototype.getClientRects = function() {
		var rects = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectClientRects, rects, void 0, void 0);
		return rects;
	};
	function collectClientRects(child, rects) {
		if (6 === child.tag) {
			child = child.stateNode;
			var range = child.ownerDocument.createRange();
			range.selectNodeContents(child);
			rects.push.apply(rects, range.getClientRects());
		} else child = getInstanceFromHostFiber(child), rects.push.apply(rects, child.getClientRects());
		return !1;
	}
	FragmentInstance.prototype.getRootNode = function(getRootNodeOptions) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		return null === parentHostFiber ? this : getInstanceFromHostFiber(parentHostFiber).getRootNode(getRootNodeOptions);
	};
	FragmentInstance.prototype.compareDocumentPosition = function(otherNode) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		if (null === parentHostFiber) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectChildren, children, void 0, void 0);
		var parentHostInstance = getInstanceFromHostFiber(parentHostFiber);
		if (0 === children.length) {
			children = parentHostInstance;
			if (fiberIsPortaledIntoHost(this._fragmentFiber)) {
				a: {
					for (parentHostFiber = this._fragmentFiber.return; null !== parentHostFiber;) {
						if (4 === parentHostFiber.tag) {
							parentHostFiber = parentHostFiber.stateNode.containerInfo;
							break a;
						}
						if (3 === parentHostFiber.tag || 5 === parentHostFiber.tag || 27 === parentHostFiber.tag) break;
						parentHostFiber = parentHostFiber.return;
					}
					parentHostFiber = null;
				}
				null != parentHostFiber && (children = parentHostFiber);
			}
			parentHostFiber = this._fragmentFiber;
			var result = parentHostInstance = children.compareDocumentPosition(otherNode);
			children === otherNode ? result = Node.DOCUMENT_POSITION_CONTAINS : parentHostInstance & Node.DOCUMENT_POSITION_CONTAINED_BY && (children = getFragmentInstanceOrTextInstanceSiblings(parentHostFiber)[1], null === children ? result = Node.DOCUMENT_POSITION_PRECEDING : (otherNode = getInstanceFromHostFiber(children).compareDocumentPosition(otherNode), result = 0 === otherNode || otherNode & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING));
			return result |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		parentHostFiber = getInstanceFromHostFiber(children[0]);
		result = getInstanceFromHostFiber(children[children.length - 1]);
		var parentHostInstanceFromDOM = fiberIsPortaledIntoHost(this._fragmentFiber) ? parentHostFiber.parentElement : parentHostInstance;
		if (null == parentHostInstanceFromDOM) return Node.DOCUMENT_POSITION_DISCONNECTED;
		parentHostInstance = parentHostInstanceFromDOM.compareDocumentPosition(parentHostFiber) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		parentHostInstanceFromDOM = parentHostInstanceFromDOM.compareDocumentPosition(result) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var firstResult = parentHostFiber.compareDocumentPosition(otherNode), lastResult = result.compareDocumentPosition(otherNode), otherNodeIsWithinFirstOrLastChild = firstResult & Node.DOCUMENT_POSITION_CONTAINED_BY || lastResult & Node.DOCUMENT_POSITION_CONTAINED_BY;
		lastResult = parentHostInstance && parentHostInstanceFromDOM && firstResult & Node.DOCUMENT_POSITION_FOLLOWING && lastResult & Node.DOCUMENT_POSITION_PRECEDING;
		parentHostFiber = parentHostInstance && parentHostFiber === otherNode || parentHostInstanceFromDOM && result === otherNode || otherNodeIsWithinFirstOrLastChild || lastResult ? Node.DOCUMENT_POSITION_CONTAINED_BY : !parentHostInstance && parentHostFiber === otherNode || !parentHostInstanceFromDOM && result === otherNode ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : firstResult;
		return parentHostFiber & Node.DOCUMENT_POSITION_DISCONNECTED || parentHostFiber & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || validateDocumentPositionWithFiberTree(parentHostFiber, this._fragmentFiber, children[0], children[children.length - 1], otherNode) ? parentHostFiber : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function validateDocumentPositionWithFiberTree(documentPosition, fragmentFiber, precedingBoundaryFiber, followingBoundaryFiber, otherNode) {
		var otherFiber = getClosestInstanceFromNode(otherNode);
		if (documentPosition & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (precedingBoundaryFiber = !!otherFiber) a: {
				for (; null !== otherFiber;) {
					if (7 === otherFiber.tag && (otherFiber === fragmentFiber || otherFiber.alternate === fragmentFiber)) {
						precedingBoundaryFiber = !0;
						break a;
					}
					otherFiber = otherFiber.return;
				}
				precedingBoundaryFiber = !1;
			}
			return precedingBoundaryFiber;
		}
		if (documentPosition & Node.DOCUMENT_POSITION_CONTAINS) {
			if (null === otherFiber) return otherFiber = otherNode.ownerDocument, otherNode === otherFiber || otherNode === otherFiber.documentElement || otherNode === otherFiber.body;
			a: {
				otherFiber = fragmentFiber;
				for (fragmentFiber = getFragmentParentInstanceOrContainerFiber(fragmentFiber); null !== otherFiber;) {
					if (!(5 !== otherFiber.tag && 3 !== otherFiber.tag && 27 !== otherFiber.tag || otherFiber !== fragmentFiber && otherFiber.alternate !== fragmentFiber)) {
						otherFiber = !0;
						break a;
					}
					otherFiber = otherFiber.return;
				}
				otherFiber = !1;
			}
			return otherFiber;
		}
		return documentPosition & Node.DOCUMENT_POSITION_PRECEDING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === precedingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(precedingBoundaryFiber, otherFiber, getParentForFragmentAncestors), null === fragmentFiber ? fragmentFiber = !1 : (traverseVisibleInstancesAndTextInstances(fragmentFiber, !0, isFiberPrecedingCheck, otherFiber, precedingBoundaryFiber), otherFiber = searchTarget, searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === followingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(followingBoundaryFiber, otherFiber, getParentForFragmentAncestors), null === fragmentFiber ? fragmentFiber = !1 : (traverseVisibleInstancesAndTextInstances(fragmentFiber, !0, isFiberFollowingCheck, otherFiber, followingBoundaryFiber), otherFiber = searchTarget, searchBoundary = searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : !1;
	}
	function scrollTextNodeIntoView(textNode, resolvedAlignToTop) {
		var range = textNode.ownerDocument.createRange();
		range.selectNodeContents(textNode);
		textNode = range.getBoundingClientRect();
		window.scrollTo(window.scrollX + textNode.left, resolvedAlignToTop ? window.scrollY + textNode.top : window.scrollY + textNode.bottom - window.innerHeight);
	}
	FragmentInstance.prototype.scrollIntoView = function(alignToTop) {
		if ("object" === typeof alignToTop) throw Error(formatProdErrorMessage(566));
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectChildren, children, void 0, void 0);
		var resolvedAlignToTop = !1 !== alignToTop;
		if (0 === children.length) {
			var hostSiblings = getFragmentInstanceOrTextInstanceSiblings(this._fragmentFiber);
			hostSiblings = resolvedAlignToTop ? hostSiblings[1] || hostSiblings[0] || getFragmentParentInstanceOrContainerFiber(this._fragmentFiber) : hostSiblings[0] || hostSiblings[1];
			if (null === hostSiblings) return;
			if (6 === hostSiblings.tag) {
				alignToTop = getInstanceFromHostFiber(hostSiblings);
				scrollTextNodeIntoView(alignToTop, resolvedAlignToTop);
				return;
			}
			hostSiblings = getInstanceFromHostFiber(hostSiblings);
			if (9 !== hostSiblings.nodeType) {
				if (11 === hostSiblings.nodeType) {
					resolvedAlignToTop = "host" in hostSiblings ? hostSiblings.host : null;
					null !== resolvedAlignToTop && resolvedAlignToTop.scrollIntoView(alignToTop);
					return;
				}
				hostSiblings.scrollIntoView(alignToTop);
			}
		}
		for (hostSiblings = resolvedAlignToTop ? children.length - 1 : 0; hostSiblings !== (resolvedAlignToTop ? -1 : children.length);) {
			var child = children[hostSiblings];
			6 === child.tag ? (child = getInstanceFromHostFiber(child), scrollTextNodeIntoView(child, resolvedAlignToTop)) : getInstanceFromHostFiber(child).scrollIntoView(alignToTop);
			hostSiblings += resolvedAlignToTop ? -1 : 1;
		}
	};
	function addFragmentHandleToFiber(child, fragmentInstance) {
		child = getInstanceFromHostFiber(child);
		addFragmentHandleToInstance(child, fragmentInstance);
		return !1;
	}
	function addFragmentHandleToInstance(instance, fragmentInstance) {
		instance.reactFragments ??= /* @__PURE__ */ new Set();
		instance.reactFragments.add(fragmentInstance);
	}
	function commitNewChildToFragmentInstance(childInstance, fragmentInstance) {
		var eventListeners = fragmentInstance._eventListeners;
		if (null !== eventListeners) for (var i$jscomp$0 = 0; i$jscomp$0 < eventListeners.length; i$jscomp$0++) {
			var _eventListeners$i3 = eventListeners[i$jscomp$0];
			childInstance.addEventListener(_eventListeners$i3.type, _eventListeners$i3.attachedListener, getAttachOptions(_eventListeners$i3.optionsOrUseCapture));
		}
		3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
			for (var writeIdx = 0, i = 0; i < pendingIntersectionUnobserves.length; i++) {
				var pending = pendingIntersectionUnobserves[i];
				if (pending.fragmentInstance !== fragmentInstance || pending.observer !== observer || pending.instance !== childInstance) pendingIntersectionUnobserves[writeIdx++] = pending;
			}
			pendingIntersectionUnobserves.length = writeIdx;
			observer.observe(childInstance);
		}), addFragmentHandleToInstance(childInstance, fragmentInstance));
	}
	function deleteChildFromFragmentInstance(childInstance, fragmentInstance) {
		var eventListeners = fragmentInstance._eventListeners;
		if (null !== eventListeners) for (var i = 0; i < eventListeners.length; i++) {
			var _eventListeners$i4 = eventListeners[i];
			childInstance.removeEventListener(_eventListeners$i4.type, _eventListeners$i4.attachedListener, getAttachOptions(_eventListeners$i4.optionsOrUseCapture));
		}
		3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
			"string" === typeof observer.rootMargin ? schedulePendingIntersectionUnobserve(fragmentInstance, observer, childInstance) : observer.unobserve(childInstance);
		}), null != childInstance.reactFragments && childInstance.reactFragments.delete(fragmentInstance));
	}
	function clearContainerSparingly(container) {
		var nextNode = container.firstChild;
		nextNode && 10 === nextNode.nodeType && (nextNode = nextNode.nextSibling);
		for (; nextNode;) {
			var node = nextNode;
			nextNode = nextNode.nextSibling;
			switch (node.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					clearContainerSparingly(node);
					detachDeletedInstance(node);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if ("stylesheet" === node.rel.toLowerCase()) continue;
			}
			container.removeChild(node);
		}
	}
	function canHydrateInstance(instance, type, props, inRootOrSingleton) {
		for (; 1 === instance.nodeType;) {
			var anyProps = props;
			if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
				if (!inRootOrSingleton && ("INPUT" !== instance.nodeName || "hidden" !== instance.type)) break;
			} else if (!inRootOrSingleton) if ("input" === type && "hidden" === instance.type) {
				var name = null == anyProps.name ? null : "" + anyProps.name;
				if ("hidden" === anyProps.type && instance.getAttribute("name") === name) return instance;
			} else return instance;
			else if (!instance[internalHoistableMarker]) switch (type) {
				case "meta":
					if (!instance.hasAttribute("itemprop")) break;
					return instance;
				case "link":
					name = instance.getAttribute("rel");
					if ("stylesheet" === name && instance.hasAttribute("data-precedence")) break;
					else if (name !== anyProps.rel || instance.getAttribute("href") !== (null == anyProps.href || "" === anyProps.href ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (null == anyProps.title ? null : anyProps.title)) break;
					return instance;
				case "style":
					if (instance.hasAttribute("data-precedence")) break;
					return instance;
				case "script":
					name = instance.getAttribute("src");
					if ((name !== (null == anyProps.src ? null : anyProps.src) || instance.getAttribute("type") !== (null == anyProps.type ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop")) break;
					return instance;
				default: return instance;
			}
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) break;
		}
		return null;
	}
	function canHydrateTextInstance(instance, text, inRootOrSingleton) {
		if ("" === text) return null;
		for (; 3 !== instance.nodeType;) {
			if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton) return null;
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) return null;
		}
		return instance;
	}
	function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
		for (; 8 !== instance.nodeType;) {
			if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton) return null;
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) return null;
		}
		return instance;
	}
	function isSuspenseInstancePending(instance) {
		return "$?" === instance.data || "$~" === instance.data;
	}
	function isSuspenseInstanceFallback(instance) {
		return "$!" === instance.data || "$?" === instance.data && "loading" !== instance.ownerDocument.readyState;
	}
	function registerSuspenseInstanceRetry(instance, callback) {
		var ownerDocument = instance.ownerDocument;
		if ("$~" === instance.data) instance._reactRetry = callback;
		else if ("$?" !== instance.data || "loading" !== ownerDocument.readyState) callback();
		else {
			var listener = function() {
				callback();
				ownerDocument.removeEventListener("DOMContentLoaded", listener);
			};
			ownerDocument.addEventListener("DOMContentLoaded", listener);
			instance._reactRetry = listener;
		}
	}
	function getNextHydratable(node) {
		for (; null != node; node = node.nextSibling) {
			var nodeType = node.nodeType;
			if (1 === nodeType || 3 === nodeType) break;
			if (8 === nodeType) {
				nodeType = node.data;
				if ("$" === nodeType || "$!" === nodeType || "$?" === nodeType || "$~" === nodeType || "&" === nodeType || "F!" === nodeType || "F" === nodeType) break;
				if ("/$" === nodeType || "/&" === nodeType) return null;
			}
		}
		return node;
	}
	var previousHydratableOnEnteringScopedSingleton = null;
	function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
		hydrationInstance = hydrationInstance.nextSibling;
		for (var depth = 0; hydrationInstance;) {
			if (8 === hydrationInstance.nodeType) {
				var data = hydrationInstance.data;
				if ("/$" === data || "/&" === data) {
					if (0 === depth) return getNextHydratable(hydrationInstance.nextSibling);
					depth--;
				} else "$" !== data && "$!" !== data && "$?" !== data && "$~" !== data && "&" !== data || depth++;
			}
			hydrationInstance = hydrationInstance.nextSibling;
		}
		return null;
	}
	function getParentHydrationBoundary(targetInstance) {
		targetInstance = targetInstance.previousSibling;
		for (var depth = 0; targetInstance;) {
			if (8 === targetInstance.nodeType) {
				var data = targetInstance.data;
				if ("$" === data || "$!" === data || "$?" === data || "$~" === data || "&" === data) {
					if (0 === depth) return targetInstance;
					depth--;
				} else "/$" !== data && "/&" !== data || depth++;
			}
			targetInstance = targetInstance.previousSibling;
		}
		return null;
	}
	function setFocusIfFocusable(node, focusOptions) {
		function handleFocus() {
			didFocus = !0;
		}
		if (node.ownerDocument.activeElement === node) return !0;
		var didFocus = !1;
		try {
			node.ownerDocument.addEventListener("focus", handleFocus, !0), (node.focus || HTMLElement.prototype.focus).call(node, focusOptions);
		} finally {
			node.ownerDocument.removeEventListener("focus", handleFocus, !0);
		}
		return didFocus;
	}
	function requestPostPaintCallback(callback) {
		localRequestAnimationFrame(function() {
			localRequestAnimationFrame(function(time) {
				return callback(time);
			});
		});
	}
	function resolveSingletonInstance(type, props, rootContainerInstance) {
		props = getOwnerDocumentFromRootContainer(rootContainerInstance);
		switch (type) {
			case "html":
				type = props.documentElement;
				if (!type) throw Error(formatProdErrorMessage(452));
				return type;
			case "head":
				type = props.head;
				if (!type) throw Error(formatProdErrorMessage(453));
				return type;
			case "body":
				type = props.body;
				if (!type) throw Error(formatProdErrorMessage(454));
				return type;
			default: throw Error(formatProdErrorMessage(451));
		}
	}
	function releaseSingletonInstance(instance, type, props) {
		for (var propKey in props) {
			var propValue = props[propKey];
			props.hasOwnProperty(propKey) && null != propValue && setProp(instance, type, propKey, null, emptyProps, propValue);
		}
		null != props.dangerouslySetInnerHTML && (instance.textContent = "");
		instance.onclick === noop$1 && (instance.onclick = null);
		detachDeletedInstance(instance);
	}
	function clearSingletonPreambleContribution(instance) {
		for (var attributes = instance.attributes; attributes.length;) instance.removeAttributeNode(attributes[0]);
		detachDeletedInstance(instance);
	}
	var preloadPropsMap = /* @__PURE__ */ new Map(), preconnectsSet = /* @__PURE__ */ new Set();
	function getHoistableRoot(container) {
		if ("function" === typeof container.getRootNode) {
			var rootNode = container.getRootNode();
			if (9 === rootNode.nodeType || 11 === rootNode.nodeType) return rootNode;
		}
		return 9 === container.nodeType ? container : container.ownerDocument;
	}
	var previousDispatcher = ReactDOMSharedInternals.d;
	ReactDOMSharedInternals.d = {
		f: flushSyncWork,
		r: requestFormReset,
		D: prefetchDNS,
		C: preconnect,
		L: preload,
		m: preloadModule,
		X: preinitScript,
		S: preinitStyle,
		M: preinitModuleScript
	};
	function flushSyncWork() {
		var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
		return previousWasRendering || wasRendering;
	}
	function requestFormReset(form) {
		var formInst = getInstanceFromNode(form);
		null !== formInst && 5 === formInst.tag && "form" === formInst.type ? requestFormReset$1(formInst) : previousDispatcher.r(form);
	}
	var globalDocument = "undefined" === typeof document ? null : document;
	function preconnectAs(rel, href, crossOrigin) {
		var ownerDocument = globalDocument;
		if (ownerDocument && "string" === typeof href && href) {
			var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
			limitedEscapedHref = "link[rel=\"" + rel + "\"][href=\"" + limitedEscapedHref + "\"]";
			"string" === typeof crossOrigin && (limitedEscapedHref += "[crossorigin=\"" + crossOrigin + "\"]");
			preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = {
				rel,
				crossOrigin,
				href
			}, null === ownerDocument.querySelector(limitedEscapedHref) && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
		}
	}
	function prefetchDNS(href) {
		previousDispatcher.D(href);
		preconnectAs("dns-prefetch", href, null);
	}
	function preconnect(href, crossOrigin) {
		previousDispatcher.C(href, crossOrigin);
		preconnectAs("preconnect", href, crossOrigin);
	}
	function preload(href, as, options) {
		previousDispatcher.L(href, as, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href && as) {
			var preloadSelector = "link[rel=\"preload\"][as=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(as) + "\"]";
			"image" === as ? options && options.imageSrcSet ? (preloadSelector += "[imagesrcset=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSrcSet) + "\"]", "string" === typeof options.imageSizes && (preloadSelector += "[imagesizes=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSizes) + "\"]")) : preloadSelector += "[href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]" : preloadSelector += "[href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]";
			var key = preloadSelector;
			switch (as) {
				case "style":
					key = getStyleKey(href);
					break;
				case "script": key = getScriptKey(href);
			}
			if (!(preloadPropsMap.has(key) || (href = assign({
				rel: "preload",
				href: "image" === as && options && options.imageSrcSet ? void 0 : href,
				as
			}, options), preloadPropsMap.set(key, href), null !== ownerDocument.querySelector(preloadSelector) || "style" === as && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || "script" === as && ownerDocument.querySelector(getScriptSelectorFromKey(key))))) {
				var instance = ownerDocument.createElement("link");
				setInitialProperties(instance, "link", href);
				"style" === as && (instance[internalLoadPendingKey] = !0, instance.onload = instance.onerror = function() {
					clearPendingLoadOnNode(instance);
				});
				markNodeAsHoistable(instance);
				ownerDocument.head.appendChild(instance);
			}
		}
	}
	function preloadModule(href, options) {
		previousDispatcher.m(href, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href) {
			var as = options && "string" === typeof options.as ? options.as : "script", preloadSelector = "link[rel=\"modulepreload\"][as=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(as) + "\"][href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]", key = preloadSelector;
			switch (as) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": key = getScriptKey(href);
			}
			if (!preloadPropsMap.has(key) && (href = assign({
				rel: "modulepreload",
				href
			}, options), preloadPropsMap.set(key, href), null === ownerDocument.querySelector(preloadSelector))) {
				switch (as) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (ownerDocument.querySelector(getScriptSelectorFromKey(key))) return;
				}
				as = ownerDocument.createElement("link");
				setInitialProperties(as, "link", href);
				markNodeAsHoistable(as);
				ownerDocument.head.appendChild(as);
			}
		}
	}
	function preinitStyle(href, precedence, options) {
		previousDispatcher.S(href, precedence, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href) {
			var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
			precedence = precedence || "default";
			var resource = styles.get(key);
			if (!resource) {
				var state = {
					loading: 0,
					preload: null
				};
				if (resource = ownerDocument.querySelector(getStylesheetSelectorFromKey(key))) state.loading = 5;
				else {
					href = assign({
						rel: "stylesheet",
						href,
						"data-precedence": precedence
					}, options);
					(options = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options);
					var link = resource = ownerDocument.createElement("link");
					markNodeAsHoistable(link);
					setInitialProperties(link, "link", href);
					link._p = new Promise(function(resolve, reject) {
						link.onload = resolve;
						link.onerror = reject;
					});
					link.addEventListener("load", function() {
						state.loading |= 1;
					});
					link.addEventListener("error", function() {
						state.loading |= 2;
					});
					state.loading |= 4;
					insertStylesheet(resource, precedence, ownerDocument);
				}
				resource = {
					type: "stylesheet",
					instance: resource,
					count: 1,
					state
				};
				styles.set(key, resource);
			}
		}
	}
	function preinitScript(src, options) {
		previousDispatcher.X(src, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && src) {
			var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
			resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({
				src,
				async: !0
			}, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
				type: "script",
				instance: resource,
				count: 1,
				state: null
			}, scripts.set(key, resource));
		}
	}
	function preinitModuleScript(src, options) {
		previousDispatcher.M(src, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && src) {
			var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
			resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({
				src,
				async: !0,
				type: "module"
			}, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
				type: "script",
				instance: resource,
				count: 1,
				state: null
			}, scripts.set(key, resource));
		}
	}
	function getResource(type, currentProps, pendingProps, currentResource) {
		var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
		if (!JSCompiler_inline_result) throw Error(formatProdErrorMessage(446));
		switch (type) {
			case "meta":
			case "title": return null;
			case "style": return "string" === typeof pendingProps.precedence && "string" === typeof pendingProps.href ? (pendingProps = getStyleKey(pendingProps.href), currentProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, currentProps.set(pendingProps, currentResource)), currentResource) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if ("stylesheet" === pendingProps.rel && "string" === typeof pendingProps.href && "string" === typeof pendingProps.precedence) {
					type = getStyleKey(pendingProps.href);
					var styles$268 = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, resource$269 = styles$268.get(type);
					resource$269 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$269 = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, styles$268.set(type, resource$269), (styles$268 = JSCompiler_inline_result.querySelector(getStylesheetSelectorFromKey(type))) ? styles$268._p || (resource$269.instance = styles$268, resource$269.state.loading = 5) : (styles$268 = preloadPropsMap.get(type), styles$268 || (styles$268 = {
						rel: "preload",
						as: "style",
						href: pendingProps.href,
						crossOrigin: pendingProps.crossOrigin,
						integrity: pendingProps.integrity,
						media: pendingProps.media,
						hrefLang: pendingProps.hrefLang,
						referrerPolicy: pendingProps.referrerPolicy
					}, preloadPropsMap.set(type, styles$268)), preloadStylesheet(JSCompiler_inline_result, type, styles$268, resource$269.state)));
					if (currentProps && null === currentResource) throw Error(formatProdErrorMessage(528, ""));
					return resource$269;
				}
				if (currentProps && null !== currentResource) throw Error(formatProdErrorMessage(529, ""));
				return null;
			case "script": return currentProps = pendingProps.async, pendingProps = pendingProps.src, "string" === typeof pendingProps && currentProps && "function" !== typeof currentProps && "symbol" !== typeof currentProps ? (pendingProps = getScriptKey(pendingProps), currentProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableScripts, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, currentProps.set(pendingProps, currentResource)), currentResource) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(formatProdErrorMessage(444, type));
		}
	}
	function getStyleKey(href) {
		return "href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"";
	}
	function getStylesheetSelectorFromKey(key) {
		return "link[rel=\"stylesheet\"][" + key + "]";
	}
	function stylesheetPropsFromRawProps(rawProps) {
		return assign({}, rawProps, {
			"data-precedence": rawProps.precedence,
			precedence: null
		});
	}
	function preloadStylesheet(ownerDocument, key, preloadProps, state) {
		if (key = ownerDocument.querySelector("link[rel=\"preload\"][as=\"style\"][" + key + "]")) {
			if (!0 !== key[internalLoadPendingKey]) {
				state.loading = 1;
				return;
			}
		} else key = ownerDocument.createElement("link"), key[internalLoadPendingKey] = !0, key.onload = key.onerror = clearPendingLoadOnNode.bind(null, key), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key);
		state.preload = key;
		key.addEventListener("load", function() {
			return state.loading |= 1;
		});
		key.addEventListener("error", function() {
			return state.loading |= 2;
		});
	}
	function getScriptKey(src) {
		return "[src=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(src) + "\"]";
	}
	function getScriptSelectorFromKey(key) {
		return "script[async]" + key;
	}
	function acquireResource(hoistableRoot, resource, props) {
		resource.count++;
		if (null === resource.instance) switch (resource.type) {
			case "style":
				var instance = hoistableRoot.querySelector("style[data-href~=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + "\"]");
				if (instance) return resource.instance = instance, markNodeAsHoistable(instance), instance;
				var styleProps = assign({}, props, {
					"data-href": props.href,
					"data-precedence": props.precedence,
					href: null,
					precedence: null
				});
				instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement("style");
				markNodeAsHoistable(instance);
				setInitialProperties(instance, "style", styleProps);
				insertStylesheet(instance, props.precedence, hoistableRoot);
				return resource.instance = instance;
			case "stylesheet":
				styleProps = getStyleKey(props.href);
				var instance$274 = hoistableRoot.querySelector(getStylesheetSelectorFromKey(styleProps));
				if (instance$274) return resource.state.loading |= 4, resource.instance = instance$274, markNodeAsHoistable(instance$274), instance$274;
				instance = stylesheetPropsFromRawProps(props);
				(styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps);
				instance$274 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link");
				markNodeAsHoistable(instance$274);
				var linkInstance = instance$274;
				linkInstance._p = new Promise(function(resolve, reject) {
					linkInstance.onload = resolve;
					linkInstance.onerror = reject;
				});
				setInitialProperties(instance$274, "link", instance);
				resource.state.loading |= 4;
				insertStylesheet(instance$274, props.precedence, hoistableRoot);
				return resource.instance = instance$274;
			case "script":
				instance$274 = getScriptKey(props.src);
				if (styleProps = hoistableRoot.querySelector(getScriptSelectorFromKey(instance$274))) return resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps;
				instance = props;
				if (styleProps = preloadPropsMap.get(instance$274)) instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps);
				hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
				styleProps = hoistableRoot.createElement("script");
				markNodeAsHoistable(styleProps);
				setInitialProperties(styleProps, "link", instance);
				hoistableRoot.head.appendChild(styleProps);
				return resource.instance = styleProps;
			case "void": return null;
			default: throw Error(formatProdErrorMessage(443, resource.type));
		}
		else "stylesheet" === resource.type && 0 === (resource.state.loading & 4) && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
		return resource.instance;
	}
	function insertStylesheet(instance, precedence, root) {
		for (var nodes = root.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (node.dataset.precedence === precedence) prior = node;
			else if (prior !== last) break;
		}
		prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = 9 === root.nodeType ? root.head : root, precedence.insertBefore(instance, precedence.firstChild));
	}
	function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
		stylesheetProps.crossOrigin ??= preloadProps.crossOrigin;
		stylesheetProps.referrerPolicy ??= preloadProps.referrerPolicy;
		stylesheetProps.title ??= preloadProps.title;
	}
	function adoptPreloadPropsForScript(scriptProps, preloadProps) {
		scriptProps.crossOrigin ??= preloadProps.crossOrigin;
		scriptProps.referrerPolicy ??= preloadProps.referrerPolicy;
		scriptProps.integrity ??= preloadProps.integrity;
	}
	var tagCaches = null;
	function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
		if (null === tagCaches) {
			var cache = /* @__PURE__ */ new Map();
			var caches = tagCaches = /* @__PURE__ */ new Map();
			caches.set(ownerDocument, cache);
		} else caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
		if (cache.has(type)) return cache;
		cache.set(type, null);
		ownerDocument = ownerDocument.getElementsByTagName(type);
		for (caches = 0; caches < ownerDocument.length; caches++) {
			var node = ownerDocument[caches];
			if (!(node[internalHoistableMarker] || node[internalInstanceKey] || "link" === type && "stylesheet" === node.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== node.namespaceURI) {
				var nodeKey = node.getAttribute(keyAttribute) || "";
				nodeKey = type + nodeKey;
				var existing = cache.get(nodeKey);
				existing ? existing.push(node) : cache.set(nodeKey, [node]);
			}
		}
		return cache;
	}
	function mountHoistable(hoistableRoot, type, instance) {
		hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
		hoistableRoot.head.insertBefore(instance, "title" === type ? hoistableRoot.querySelector("head > title") : null);
	}
	function isHostHoistableType(type, props, hostContext) {
		if (1 === hostContext || null != props.itemProp) return !1;
		switch (type) {
			case "meta":
			case "title": return !0;
			case "style":
				if ("string" !== typeof props.precedence || "string" !== typeof props.href || "" === props.href) break;
				return !0;
			case "link":
				if ("string" !== typeof props.rel || "string" !== typeof props.href || "" === props.href || props.onLoad || props.onError) break;
				switch (props.rel) {
					case "stylesheet": return type = props.disabled, "string" === typeof props.precedence && null == type;
					default: return !0;
				}
			case "script": if (props.async && "function" !== typeof props.async && "symbol" !== typeof props.async && !props.onLoad && !props.onError && props.src && "string" === typeof props.src) return !0;
		}
		return !1;
	}
	function maySuspendCommit(type, props) {
		return "img" === type && null != props.src && "" !== props.src && null == props.onLoad && "lazy" !== props.loading;
	}
	function preloadResource(resource) {
		return "stylesheet" === resource.type && 0 === (resource.state.loading & 3) ? !1 : !0;
	}
	function estimateImageBytes(instance) {
		return (instance.width || 100) * (instance.height || 100) * ("number" === typeof devicePixelRatio ? devicePixelRatio : 1) * .25;
	}
	function suspendInstance(state, instance) {
		"function" === typeof instance.decode && (state.imgCount++, instance.complete || (state.imgBytes += estimateImageBytes(instance), state.suspenseyImages.push(instance)), state = onUnsuspendImg.bind(state), instance.decode().then(state, state));
	}
	function suspendResource(state, hoistableRoot, resource, props) {
		if ("stylesheet" === resource.type && ("string" !== typeof props.media || !1 !== matchMedia(props.media).matches) && 0 === (resource.state.loading & 4)) {
			if (null === resource.instance) {
				var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(getStylesheetSelectorFromKey(key));
				if (instance) {
					hoistableRoot = instance._p;
					null !== hoistableRoot && "object" === typeof hoistableRoot && "function" === typeof hoistableRoot.then && (state.count++, state = onUnsuspend.bind(state), hoistableRoot.then(state, state));
					resource.state.loading |= 4;
					resource.instance = instance;
					markNodeAsHoistable(instance);
					return;
				}
				instance = hoistableRoot.ownerDocument || hoistableRoot;
				props = stylesheetPropsFromRawProps(props);
				(key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key);
				instance = instance.createElement("link");
				markNodeAsHoistable(instance);
				var linkInstance = instance;
				linkInstance._p = new Promise(function(resolve, reject) {
					linkInstance.onload = resolve;
					linkInstance.onerror = reject;
				});
				setInitialProperties(instance, "link", props);
				resource.instance = instance;
			}
			null === state.stylesheets && (state.stylesheets = /* @__PURE__ */ new Map());
			state.stylesheets.set(resource, hoistableRoot);
			(hoistableRoot = resource.state.preload) && 0 === (resource.state.loading & 3) && (state.count++, resource = onUnsuspend.bind(state), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
		}
	}
	var estimatedBytesWithinLimit = 0;
	function waitForCommitToBeReady(state, timeoutOffset) {
		state.stylesheets && 0 === state.count && insertSuspendedStylesheets(state, state.stylesheets);
		return 0 < state.count || 0 < state.imgCount ? function(commit) {
			var stylesheetTimer = setTimeout(function() {
				state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets);
				if (state.unsuspend) {
					var unsuspend = state.unsuspend;
					state.unsuspend = null;
					unsuspend();
				}
			}, 6e4 + timeoutOffset);
			0 < state.imgBytes && 0 === estimatedBytesWithinLimit && (estimatedBytesWithinLimit = 62500 * estimateBandwidth());
			var imgTimer = setTimeout(function() {
				state.waitingForImages = !1;
				if (0 === state.count && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
					var unsuspend = state.unsuspend;
					state.unsuspend = null;
					unsuspend();
				}
			}, (state.imgBytes > estimatedBytesWithinLimit ? 50 : 800) + timeoutOffset);
			state.unsuspend = commit;
			return function() {
				state.unsuspend = null;
				clearTimeout(stylesheetTimer);
				clearTimeout(imgTimer);
			};
		} : null;
	}
	function checkIfFullyUnsuspended(state) {
		if (0 === state.count && (0 === state.imgCount || !state.waitingForImages)) {
			if (state.stylesheets) insertSuspendedStylesheets(state, state.stylesheets);
			else if (state.unsuspend) {
				var unsuspend = state.unsuspend;
				state.unsuspend = null;
				unsuspend();
			}
		}
	}
	function onUnsuspend() {
		this.count--;
		checkIfFullyUnsuspended(this);
	}
	function onUnsuspendImg() {
		this.imgCount--;
		checkIfFullyUnsuspended(this);
	}
	var precedencesByRoot = null;
	function insertSuspendedStylesheets(state, resources) {
		state.stylesheets = null;
		null !== state.unsuspend && (state.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
	}
	function insertStylesheetIntoRoot(root, resource) {
		if (!(resource.state.loading & 4)) {
			var precedences = precedencesByRoot.get(root);
			if (precedences) var last = precedences.get(null);
			else {
				precedences = /* @__PURE__ */ new Map();
				precedencesByRoot.set(root, precedences);
				for (var nodes = root.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < nodes.length; i++) {
					var node = nodes[i];
					if ("LINK" === node.nodeName || "not all" !== node.getAttribute("media")) precedences.set(node.dataset.precedence, node), last = node;
				}
				last && precedences.set(null, last);
			}
			nodes = resource.instance;
			node = nodes.getAttribute("data-precedence");
			i = precedences.get(node) || last;
			i === last && precedences.set(null, nodes);
			precedences.set(node, nodes);
			this.count++;
			last = onUnsuspend.bind(this);
			nodes.addEventListener("load", last);
			nodes.addEventListener("error", last);
			i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root = 9 === root.nodeType ? root.head : root, root.insertBefore(nodes, root.firstChild));
			resource.state.loading |= 4;
		}
	}
	var HostTransitionContext = {
		$$typeof: REACT_CONTEXT_TYPE,
		Provider: null,
		Consumer: null,
		_currentValue: sharedNotPendingObject,
		_currentValue2: sharedNotPendingObject,
		_threadCount: 0
	};
	function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
		this.tag = 1;
		this.containerInfo = containerInfo;
		this.pingCache = this.current = this.pendingChildren = null;
		this.timeoutHandle = -1;
		this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
		this.callbackPriority = 0;
		this.expirationTimes = createLaneMap(-1);
		this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
		this.entanglements = createLaneMap(0);
		this.hiddenUpdates = createLaneMap(null);
		this.identifierPrefix = identifierPrefix;
		this.onUncaughtError = onUncaughtError;
		this.onCaughtError = onCaughtError;
		this.onRecoverableError = onRecoverableError;
		this.pooledCache = null;
		this.pooledCacheLanes = 0;
		this.formState = formState;
		this.transitionTypes = null;
		this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator) {
		containerInfo = new FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState);
		tag = 1;
		!0 === isStrictMode && (tag |= 24);
		isStrictMode = createFiberImplClass(3, null, null, tag);
		containerInfo.current = isStrictMode;
		isStrictMode.stateNode = containerInfo;
		tag = createCache();
		tag.refCount++;
		containerInfo.pooledCache = tag;
		tag.refCount++;
		isStrictMode.memoizedState = {
			element: initialChildren,
			isDehydrated: hydrate,
			cache: tag
		};
		initializeUpdateQueue(isStrictMode);
		return containerInfo;
	}
	function getContextForSubtree(parentComponent) {
		if (!parentComponent) return emptyContextObject;
		parentComponent = emptyContextObject;
		return parentComponent;
	}
	function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
		parentComponent = getContextForSubtree(parentComponent);
		null === container.context ? container.context = parentComponent : container.pendingContext = parentComponent;
		container = createUpdate(lane);
		container.payload = { element };
		callback = void 0 === callback ? null : callback;
		null !== callback && (container.callback = callback);
		element = enqueueUpdate(rootFiber, container, lane);
		null !== element && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
	}
	function markRetryLaneImpl(fiber, retryLane) {
		fiber = fiber.memoizedState;
		if (null !== fiber && null !== fiber.dehydrated) {
			var a = fiber.retryLane;
			fiber.retryLane = 0 !== a && a < retryLane ? a : retryLane;
		}
	}
	function markRetryLaneIfNotHydrated(fiber, retryLane) {
		markRetryLaneImpl(fiber, retryLane);
		(fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
	}
	function attemptContinuousHydration(fiber) {
		if (13 === fiber.tag || 31 === fiber.tag) {
			var root = enqueueConcurrentRenderForLane(fiber, 67108864);
			null !== root && scheduleUpdateOnFiber(root, fiber, 67108864);
			markRetryLaneIfNotHydrated(fiber, 67108864);
		}
	}
	function attemptHydrationAtCurrentPriority(fiber) {
		if (13 === fiber.tag || 31 === fiber.tag) {
			var lane = requestUpdateLane();
			lane = getBumpedLaneForHydrationByLane(lane);
			var root = enqueueConcurrentRenderForLane(fiber, lane);
			null !== root && scheduleUpdateOnFiber(root, fiber, lane);
			markRetryLaneIfNotHydrated(fiber, lane);
		}
	}
	var _enabled = !0;
	function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
		var prevTransition = ReactSharedInternals.T;
		ReactSharedInternals.T = null;
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
		}
	}
	function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
		var prevTransition = ReactSharedInternals.T;
		ReactSharedInternals.T = null;
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
		}
	}
	function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		if (_enabled) {
			var blockedOn = findInstanceBlockingEvent(nativeEvent);
			if (null === blockedOn) dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer), clearIfContinuousEvent(domEventName, nativeEvent);
			else if (queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)) nativeEvent.stopPropagation();
			else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
				for (; null !== blockedOn;) {
					var fiber = getInstanceFromNode(blockedOn);
					if (null !== fiber) switch (fiber.tag) {
						case 3:
							fiber = fiber.stateNode;
							if (fiber.current.memoizedState.isDehydrated) {
								var lanes = getHighestPriorityLanes(fiber.pendingLanes);
								if (0 !== lanes) {
									var root = fiber;
									root.pendingLanes |= 2;
									for (root.entangledLanes |= 2; lanes;) {
										var lane = 1 << 31 - clz32(lanes);
										root.entanglements[1] |= lane;
										lanes &= ~lane;
									}
									ensureRootIsScheduled(fiber);
									0 === (executionContext & 6) && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0, !1));
								}
							}
							break;
						case 31:
						case 13: root = enqueueConcurrentRenderForLane(fiber, 2), null !== root && scheduleUpdateOnFiber(root, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
					}
					fiber = findInstanceBlockingEvent(nativeEvent);
					null === fiber && dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer);
					if (fiber === blockedOn) break;
					blockedOn = fiber;
				}
				null !== blockedOn && nativeEvent.stopPropagation();
			} else dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, null, targetContainer);
		}
	}
	function findInstanceBlockingEvent(nativeEvent) {
		nativeEvent = getEventTarget(nativeEvent);
		return findInstanceBlockingTarget(nativeEvent);
	}
	var return_targetInst = null;
	function findInstanceBlockingTarget(targetNode) {
		return_targetInst = null;
		targetNode = getClosestInstanceFromNode(targetNode);
		if (null !== targetNode) {
			var nearestMounted = getNearestMountedFiber(targetNode);
			if (null === nearestMounted) targetNode = null;
			else {
				var tag = nearestMounted.tag;
				if (13 === tag) {
					targetNode = getSuspenseInstanceFromFiber(nearestMounted);
					if (null !== targetNode) return targetNode;
					targetNode = null;
				} else if (31 === tag) {
					targetNode = getActivityInstanceFromFiber(nearestMounted);
					if (null !== targetNode) return targetNode;
					targetNode = null;
				} else if (3 === tag) {
					if (nearestMounted.stateNode.current.memoizedState.isDehydrated) return 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
					targetNode = null;
				} else nearestMounted !== targetNode && (targetNode = null);
			}
		}
		return_targetInst = targetNode;
		return null;
	}
	function getEventPriority(domEventName) {
		switch (domEventName) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (getCurrentPriorityLevel()) {
				case ImmediatePriority: return 2;
				case UserBlockingPriority: return 8;
				case NormalPriority$1:
				case LowPriority: return 32;
				case IdlePriority: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hasScheduledReplayAttempt = !1, queuedFocus = null, queuedDrag = null, queuedMouse = null, queuedPointers = /* @__PURE__ */ new Map(), queuedPointerCaptures = /* @__PURE__ */ new Map(), queuedExplicitHydrationTargets = [], discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function clearIfContinuousEvent(domEventName, nativeEvent) {
		switch (domEventName) {
			case "focusin":
			case "focusout":
				queuedFocus = null;
				break;
			case "dragenter":
			case "dragleave":
				queuedDrag = null;
				break;
			case "mouseover":
			case "mouseout":
				queuedMouse = null;
				break;
			case "pointerover":
			case "pointerout":
				queuedPointers.delete(nativeEvent.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": queuedPointerCaptures.delete(nativeEvent.pointerId);
		}
	}
	function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		if (null === existingQueuedEvent || existingQueuedEvent.nativeEvent !== nativeEvent) return existingQueuedEvent = {
			blockedOn,
			domEventName,
			eventSystemFlags,
			nativeEvent,
			targetContainers: [targetContainer]
		}, null !== blockedOn && (blockedOn = getInstanceFromNode(blockedOn), null !== blockedOn && attemptContinuousHydration(blockedOn)), existingQueuedEvent;
		existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
		blockedOn = existingQueuedEvent.targetContainers;
		null !== targetContainer && -1 === blockedOn.indexOf(targetContainer) && blockedOn.push(targetContainer);
		return existingQueuedEvent;
	}
	function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		switch (domEventName) {
			case "focusin": return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(queuedFocus, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "dragenter": return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(queuedDrag, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "mouseover": return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(queuedMouse, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "pointerover":
				var pointerId = nativeEvent.pointerId;
				queuedPointers.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointers.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent));
				return !0;
			case "gotpointercapture": return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointerCaptures.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)), !0;
		}
		return !1;
	}
	function attemptExplicitHydrationTarget(queuedTarget) {
		var targetInst = getClosestInstanceFromNode(queuedTarget.target);
		if (null !== targetInst) {
			var nearestMounted = getNearestMountedFiber(targetInst);
			if (null !== nearestMounted) {
				if (targetInst = nearestMounted.tag, 13 === targetInst) {
					if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), null !== targetInst) {
						queuedTarget.blockedOn = targetInst;
						runWithPriority(queuedTarget.priority, function() {
							attemptHydrationAtCurrentPriority(nearestMounted);
						});
						return;
					}
				} else if (31 === targetInst) {
					if (targetInst = getActivityInstanceFromFiber(nearestMounted), null !== targetInst) {
						queuedTarget.blockedOn = targetInst;
						runWithPriority(queuedTarget.priority, function() {
							attemptHydrationAtCurrentPriority(nearestMounted);
						});
						return;
					}
				} else if (3 === targetInst && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
					queuedTarget.blockedOn = 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
					return;
				}
			}
		}
		queuedTarget.blockedOn = null;
	}
	function attemptReplayContinuousQueuedEvent(queuedEvent) {
		if (null !== queuedEvent.blockedOn) return !1;
		for (var targetContainers = queuedEvent.targetContainers; 0 < targetContainers.length;) {
			var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
			if (null === nextBlockedOn) {
				nextBlockedOn = queuedEvent.nativeEvent;
				var nativeEventClone = new nextBlockedOn.constructor(nextBlockedOn.type, nextBlockedOn);
				currentReplayingEvent = nativeEventClone;
				nextBlockedOn.target.dispatchEvent(nativeEventClone);
				currentReplayingEvent = null;
			} else return targetContainers = getInstanceFromNode(nextBlockedOn), null !== targetContainers && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, !1;
			targetContainers.shift();
		}
		return !0;
	}
	function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
		attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
	}
	function replayUnblockedEvents() {
		hasScheduledReplayAttempt = !1;
		null !== queuedFocus && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null);
		null !== queuedDrag && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null);
		null !== queuedMouse && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null);
		queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap);
		queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
	}
	function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
		queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = !0, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, replayUnblockedEvents)));
	}
	var lastScheduledReplayQueue = null;
	function scheduleReplayQueueIfNeeded(formReplayingQueue) {
		lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, function() {
			lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
			for (var i = 0; i < formReplayingQueue.length; i += 3) {
				var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
				if ("function" !== typeof submitterOrAction) if (null === findInstanceBlockingTarget(submitterOrAction || form)) continue;
				else break;
				var formInst = getInstanceFromNode(form);
				null !== formInst && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(formInst, {
					pending: !0,
					data: formData,
					method: form.method,
					action: submitterOrAction
				}, submitterOrAction, formData));
			}
		}));
	}
	function retryIfBlockedOn(unblocked) {
		function unblock(queuedEvent) {
			return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
		}
		null !== queuedFocus && scheduleCallbackIfUnblocked(queuedFocus, unblocked);
		null !== queuedDrag && scheduleCallbackIfUnblocked(queuedDrag, unblocked);
		null !== queuedMouse && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
		queuedPointers.forEach(unblock);
		queuedPointerCaptures.forEach(unblock);
		for (var i = 0; i < queuedExplicitHydrationTargets.length; i++) {
			var queuedTarget = queuedExplicitHydrationTargets[i];
			queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
		}
		for (; 0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], null === i.blockedOn);) attemptExplicitHydrationTarget(i), null === i.blockedOn && queuedExplicitHydrationTargets.shift();
		i = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
		if (null != i) for (queuedTarget = 0; queuedTarget < i.length; queuedTarget += 3) {
			var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
			if ("function" === typeof submitterOrAction) formProps || scheduleReplayQueueIfNeeded(i);
			else if (formProps) {
				var action = null;
				if (submitterOrAction && submitterOrAction.hasAttribute("formAction")) {
					if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null) action = formProps.formAction;
					else if (null !== findInstanceBlockingTarget(form)) continue;
				} else action = formProps.action;
				"function" === typeof action ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3);
				scheduleReplayQueueIfNeeded(i);
			}
		}
	}
	function defaultOnDefaultTransitionIndicator() {
		function handleNavigate(event) {
			event.canIntercept && "react-transition" === event.info && event.intercept({
				handler: function() {
					return new Promise(function(resolve) {
						return pendingResolve = resolve;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function handleNavigateComplete() {
			null !== pendingResolve && (pendingResolve(), pendingResolve = null);
			isCancelled || setTimeout(startFakeNavigation, 20);
		}
		function startFakeNavigation() {
			if (!isCancelled && !navigation.transition) {
				var currentEntry = navigation.currentEntry;
				currentEntry && null != currentEntry.url && navigation.navigate(currentEntry.url, {
					state: currentEntry.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if ("object" === typeof navigation) {
			var isCancelled = !1, pendingResolve = null;
			navigation.addEventListener("navigate", handleNavigate);
			navigation.addEventListener("navigatesuccess", handleNavigateComplete);
			navigation.addEventListener("navigateerror", handleNavigateComplete);
			setTimeout(startFakeNavigation, 100);
			return function() {
				isCancelled = !0;
				navigation.removeEventListener("navigate", handleNavigate);
				navigation.removeEventListener("navigatesuccess", handleNavigateComplete);
				navigation.removeEventListener("navigateerror", handleNavigateComplete);
				null !== pendingResolve && (pendingResolve(), pendingResolve = null);
			};
		}
	}
	function ReactDOMRoot(internalRoot) {
		this._internalRoot = internalRoot;
	}
	ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
		var root = this._internalRoot;
		if (null === root) throw Error(formatProdErrorMessage(409));
		updateContainerImpl(root.current, requestUpdateLane(), children, root, null, null);
	};
	ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
		var root = this._internalRoot;
		if (null !== root) {
			this._internalRoot = null;
			var container = root.containerInfo;
			updateContainerImpl(root.current, 2, null, root, null, null);
			flushSyncWork$1();
			container[internalContainerInstanceKey] = null;
		}
	};
	function ReactDOMHydrationRoot(internalRoot) {
		this._internalRoot = internalRoot;
	}
	ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target) {
		if (target) {
			var updatePriority = resolveUpdatePriority();
			target = {
				blockedOn: null,
				target,
				priority: updatePriority
			};
			for (var i = 0; i < queuedExplicitHydrationTargets.length && 0 !== updatePriority && updatePriority < queuedExplicitHydrationTargets[i].priority; i++);
			queuedExplicitHydrationTargets.splice(i, 0, target);
			0 === i && attemptExplicitHydrationTarget(target);
		}
	};
	var isomorphicReactPackageVersion$jscomp$inline_2043 = React.version;
	if ("19.3.1" !== isomorphicReactPackageVersion$jscomp$inline_2043) throw Error(formatProdErrorMessage(527, isomorphicReactPackageVersion$jscomp$inline_2043, "19.3.1"));
	ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
		var fiber = componentOrElement._reactInternals;
		if (void 0 === fiber) {
			if ("function" === typeof componentOrElement.render) throw Error(formatProdErrorMessage(188));
			componentOrElement = Object.keys(componentOrElement).join(",");
			throw Error(formatProdErrorMessage(268, componentOrElement));
		}
		componentOrElement = findCurrentFiberUsingSlowPath(fiber);
		componentOrElement = null !== componentOrElement ? findCurrentHostFiberImpl(componentOrElement) : null;
		componentOrElement = null === componentOrElement ? null : componentOrElement.stateNode;
		return componentOrElement;
	};
	var internals$jscomp$inline_2586 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: ReactSharedInternals,
		reconcilerVersion: "19.3.1"
	};
	if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
		var hook$jscomp$inline_2587 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!hook$jscomp$inline_2587.isDisabled && hook$jscomp$inline_2587.supportsFiber) try {
			rendererID = hook$jscomp$inline_2587.inject(internals$jscomp$inline_2586), injectedHook = hook$jscomp$inline_2587;
		} catch (err) {}
	}
	exports.createRoot = function(container, options) {
		if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
		var isStrictMode = !1, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError;
		null !== options && void 0 !== options && (!0 === options.unstable_strictMode && (isStrictMode = !0), void 0 !== options.identifierPrefix && (identifierPrefix = options.identifierPrefix), void 0 !== options.onUncaughtError && (onUncaughtError = options.onUncaughtError), void 0 !== options.onCaughtError && (onCaughtError = options.onCaughtError), void 0 !== options.onRecoverableError && (onRecoverableError = options.onRecoverableError));
		options = createFiberRoot(container, 1, !1, null, null, isStrictMode, identifierPrefix, null, onUncaughtError, onCaughtError, onRecoverableError, defaultOnDefaultTransitionIndicator);
		container[internalContainerInstanceKey] = options.current;
		listenToAllSupportedEvents(container);
		return new ReactDOMRoot(options);
	};
}));
// node_modules/react-dom/client.js
var require_client = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_client_production();
}));
// node_modules/lucide-react/dist/esm/shared/src/utils.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
};
// node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
// node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var import_react$1 = /* @__PURE__ */ __toESM(require_react()), import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var Icon = import_react$1.forwardRef(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => import_react$1.createElement("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => import_react$1.createElement(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
// node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = import_react$1.forwardRef(({ className, ...props }, ref) => import_react$1.createElement(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Anchor = createLucideIcon("anchor", [
	["path", {
		d: "M12 22V8",
		key: "qkxhtm"
	}],
	["path", {
		d: "M5 12H2a10 10 0 0 0 20 0h-3",
		key: "1hv3nh"
	}],
	["circle", {
		cx: "12",
		cy: "5",
		r: "3",
		key: "rqqgnr"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUp = createLucideIcon("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Award = createLucideIcon("award", [["path", {
	d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
	key: "1yiouv"
}], ["circle", {
	cx: "12",
	cy: "8",
	r: "6",
	key: "1vp47v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bot = createLucideIcon("bot", [
	["path", {
		d: "M12 8V4H8",
		key: "hb8ula"
	}],
	["rect", {
		width: "16",
		height: "12",
		x: "4",
		y: "8",
		rx: "2",
		key: "enze0r"
	}],
	["path", {
		d: "M2 14h2",
		key: "vft8re"
	}],
	["path", {
		d: "M20 14h2",
		key: "4cs60a"
	}],
	["path", {
		d: "M15 13v2",
		key: "1xurst"
	}],
	["path", {
		d: "M9 13v2",
		key: "rq6x2g"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Building2 = createLucideIcon("building-2", [
	["path", {
		d: "M10 12h4",
		key: "a56b0p"
	}],
	["path", {
		d: "M10 8h4",
		key: "1sr2af"
	}],
	["path", {
		d: "M14 21v-3a2 2 0 0 0-4 0v3",
		key: "1rgiei"
	}],
	["path", {
		d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
		key: "secmi2"
	}],
	["path", {
		d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",
		key: "16ra0t"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Building = createLucideIcon("building", [
	["path", {
		d: "M12 10h.01",
		key: "1nrarc"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M12 6h.01",
		key: "1vi96p"
	}],
	["path", {
		d: "M16 10h.01",
		key: "1m94wz"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M16 6h.01",
		key: "1x0f13"
	}],
	["path", {
		d: "M8 10h.01",
		key: "19clt8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M8 6h.01",
		key: "1dz90k"
	}],
	["path", {
		d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3",
		key: "cabbwy"
	}],
	["rect", {
		x: "4",
		y: "2",
		width: "16",
		height: "20",
		rx: "2",
		key: "1uxh74"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Calendar = createLucideIcon("calendar", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronLeft = createLucideIcon("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronRight = createLucideIcon("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleAlert = createLucideIcon("circle-alert", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "12",
		key: "1pkeuh"
	}],
	["line", {
		x1: "12",
		x2: "12.01",
		y1: "16",
		y2: "16",
		key: "4dfq90"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheckBig = createLucideIcon("circle-check-big", [["path", {
	d: "M21.801 10A10 10 0 1 1 17 3.335",
	key: "yps3ct"
}], ["path", {
	d: "m9 11 3 3L22 4",
	key: "1pflzl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clock = createLucideIcon("clock", [["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Code = createLucideIcon("code", [["path", {
	d: "m16 18 6-6-6-6",
	key: "eg8j8"
}], ["path", {
	d: "m8 6-6 6 6 6",
	key: "ppft3o"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Cog = createLucideIcon("cog", [
	["path", {
		d: "M11 10.27 7 3.34",
		key: "16pf9h"
	}],
	["path", {
		d: "m11 13.73-4 6.93",
		key: "794ttg"
	}],
	["path", {
		d: "M12 22v-2",
		key: "1osdcq"
	}],
	["path", {
		d: "M12 2v2",
		key: "tus03m"
	}],
	["path", {
		d: "M14 12h8",
		key: "4f43i9"
	}],
	["path", {
		d: "m17 20.66-1-1.73",
		key: "eq3orb"
	}],
	["path", {
		d: "m17 3.34-1 1.73",
		key: "2wel8s"
	}],
	["path", {
		d: "M2 12h2",
		key: "1t8f8n"
	}],
	["path", {
		d: "m20.66 17-1.73-1",
		key: "sg0v6f"
	}],
	["path", {
		d: "m20.66 7-1.73 1",
		key: "1ow05n"
	}],
	["path", {
		d: "m3.34 17 1.73-1",
		key: "nuk764"
	}],
	["path", {
		d: "m3.34 7 1.73 1",
		key: "1ulond"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "8",
		key: "46899m"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("compass", [["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Container = createLucideIcon("container", [
	["path", {
		d: "M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z",
		key: "1t2lqe"
	}],
	["path", {
		d: "M10 21.9V14L2.1 9.1",
		key: "o7czzq"
	}],
	["path", {
		d: "m10 14 11.9-6.9",
		key: "zm5e20"
	}],
	["path", {
		d: "M14 19.8v-8.1",
		key: "159ecu"
	}],
	["path", {
		d: "M18 17.5V9.4",
		key: "11uown"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Download = createLucideIcon("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Earth = createLucideIcon("earth", [
	["path", {
		d: "M21.54 15H17a2 2 0 0 0-2 2v4.54",
		key: "1djwo0"
	}],
	["path", {
		d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
		key: "1tzkfa"
	}],
	["path", {
		d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",
		key: "14pb5j"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Eye = createLucideIcon("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Factory = createLucideIcon("factory", [
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}],
	["path", {
		d: "M16 16h.01",
		key: "1f9h7w"
	}],
	["path", {
		d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
		key: "1iv0i2"
	}],
	["path", {
		d: "M8 16h.01",
		key: "18s6g9"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileCheck2 = createLucideIcon("file-check-2", [
	["path", {
		d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",
		key: "1pf5j1"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "m3 15 2 2 4-4",
		key: "1lhrkk"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileText = createLucideIcon("file-text", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flame = createLucideIcon("flame", [["path", {
	d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
	key: "1slcih"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Globe = createLucideIcon("globe", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
		key: "13o1zl"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Grid3x3 = createLucideIcon("grid-3x3", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M3 9h18",
		key: "1pudct"
	}],
	["path", {
		d: "M3 15h18",
		key: "5xshup"
	}],
	["path", {
		d: "M9 3v18",
		key: "fh3hqa"
	}],
	["path", {
		d: "M15 3v18",
		key: "14nvp0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Handshake = createLucideIcon("handshake", [
	["path", {
		d: "m11 17 2 2a1 1 0 1 0 3-3",
		key: "efffak"
	}],
	["path", {
		d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
		key: "9pr0kb"
	}],
	["path", {
		d: "m21 3 1 11h-2",
		key: "1tisrp"
	}],
	["path", {
		d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
		key: "1uvwmv"
	}],
	["path", {
		d: "M3 4h8",
		key: "1ep09j"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Image = createLucideIcon("image", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2",
		key: "1m3agn"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutDashboard = createLucideIcon("layout-dashboard", [
	["rect", {
		width: "7",
		height: "9",
		x: "3",
		y: "3",
		rx: "1",
		key: "10lvy0"
	}],
	["rect", {
		width: "7",
		height: "5",
		x: "14",
		y: "3",
		rx: "1",
		key: "16une8"
	}],
	["rect", {
		width: "7",
		height: "9",
		x: "14",
		y: "12",
		rx: "1",
		key: "1hutg5"
	}],
	["rect", {
		width: "7",
		height: "5",
		x: "3",
		y: "16",
		rx: "1",
		key: "ldoo1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Link = createLucideIcon("link", [["path", {
	d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
	key: "1cjeqo"
}], ["path", {
	d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
	key: "19qd67"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Linkedin = createLucideIcon("linkedin", [
	["path", {
		d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
		key: "c2jq9f"
	}],
	["rect", {
		width: "4",
		height: "12",
		x: "2",
		y: "9",
		key: "mk3on5"
	}],
	["circle", {
		cx: "4",
		cy: "4",
		r: "2",
		key: "bt5ra8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Lock = createLucideIcon("lock", [["rect", {
	width: "18",
	height: "11",
	x: "3",
	y: "11",
	rx: "2",
	ry: "2",
	key: "1w4ew1"
}], ["path", {
	d: "M7 11V7a5 5 0 0 1 10 0v4",
	key: "fwvmzm"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogIn = createLucideIcon("log-in", [
	["path", {
		d: "m10 17 5-5-5-5",
		key: "1bsop3"
	}],
	["path", {
		d: "M15 12H3",
		key: "6jk70r"
	}],
	["path", {
		d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",
		key: "u53s6r"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogOut = createLucideIcon("log-out", [
	["path", {
		d: "m16 17 5-5-5-5",
		key: "1bji2h"
	}],
	["path", {
		d: "M21 12H9",
		key: "dn1m92"
	}],
	["path", {
		d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
		key: "1uf3rs"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mail = createLucideIcon("mail", [["path", {
	d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
	key: "132q7q"
}], ["rect", {
	x: "2",
	y: "4",
	width: "20",
	height: "16",
	rx: "2",
	key: "izxlao"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MapPin = createLucideIcon("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Menu = createLucideIcon("menu", [
	["path", {
		d: "M4 5h16",
		key: "1tepv9"
	}],
	["path", {
		d: "M4 12h16",
		key: "1lakjw"
	}],
	["path", {
		d: "M4 19h16",
		key: "1djgab"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquare = createLucideIcon("message-square", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Microscope = createLucideIcon("microscope", [
	["path", {
		d: "M6 18h8",
		key: "1borvv"
	}],
	["path", {
		d: "M3 22h18",
		key: "8prr45"
	}],
	["path", {
		d: "M14 22a7 7 0 1 0 0-14h-1",
		key: "1jwaiy"
	}],
	["path", {
		d: "M9 14h2",
		key: "197e7h"
	}],
	["path", {
		d: "M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",
		key: "1bmzmy"
	}],
	["path", {
		d: "M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",
		key: "1drr47"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mountain = createLucideIcon("mountain", [["path", {
	d: "m8 3 4 8 5-5 5 15H2L8 3z",
	key: "otkl63"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Package = createLucideIcon("package", [
	["path", {
		d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
		key: "1a0edw"
	}],
	["path", {
		d: "M12 22V12",
		key: "d0xqtd"
	}],
	["polyline", {
		points: "3.29 7 12 12 20.71 7",
		key: "ousv84"
	}],
	["path", {
		d: "m7.5 4.27 9 5.15",
		key: "1c824w"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Palette = createLucideIcon("palette", [
	["path", {
		d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
		key: "e79jfc"
	}],
	["circle", {
		cx: "13.5",
		cy: "6.5",
		r: ".5",
		fill: "currentColor",
		key: "1okk4w"
	}],
	["circle", {
		cx: "17.5",
		cy: "10.5",
		r: ".5",
		fill: "currentColor",
		key: "f64h9f"
	}],
	["circle", {
		cx: "6.5",
		cy: "12.5",
		r: ".5",
		fill: "currentColor",
		key: "qy21gx"
	}],
	["circle", {
		cx: "8.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "fotxhn"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pause = createLucideIcon("pause", [["rect", {
	x: "14",
	y: "3",
	width: "5",
	height: "18",
	rx: "1",
	key: "kaeet6"
}], ["rect", {
	x: "5",
	y: "3",
	width: "5",
	height: "18",
	rx: "1",
	key: "1wsw3u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Phone = createLucideIcon("phone", [["path", {
	d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
	key: "9njp5v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Play = createLucideIcon("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Plus = createLucideIcon("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Printer = createLucideIcon("printer", [
	["path", {
		d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
		key: "143wyd"
	}],
	["path", {
		d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",
		key: "1itne7"
	}],
	["rect", {
		x: "6",
		y: "14",
		width: "12",
		height: "8",
		rx: "1",
		key: "1ue0tg"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Repeat = createLucideIcon("repeat", [
	["path", {
		d: "m17 2 4 4-4 4",
		key: "nntrym"
	}],
	["path", {
		d: "M3 11v-1a4 4 0 0 1 4-4h14",
		key: "84bu3i"
	}],
	["path", {
		d: "m7 22-4-4 4-4",
		key: "1wqhfi"
	}],
	["path", {
		d: "M21 13v1a4 4 0 0 1-4 4H3",
		key: "1rx37r"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Save = createLucideIcon("save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Scale = createLucideIcon("scale", [
	["path", {
		d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",
		key: "7g6ntu"
	}],
	["path", {
		d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",
		key: "ijws7r"
	}],
	["path", {
		d: "M7 21h10",
		key: "1b0cd5"
	}],
	["path", {
		d: "M12 3v18",
		key: "108xh3"
	}],
	["path", {
		d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",
		key: "3gwbw2"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Settings = createLucideIcon("settings", [["path", {
	d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
	key: "1i5ecw"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldCheck = createLucideIcon("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Ship = createLucideIcon("ship", [
	["path", {
		d: "M12 10.189V14",
		key: "1p8cqu"
	}],
	["path", {
		d: "M12 2v3",
		key: "qbqxhf"
	}],
	["path", {
		d: "M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6",
		key: "qpkstq"
	}],
	["path", {
		d: "M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",
		key: "7tigtc"
	}],
	["path", {
		d: "M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
		key: "1924j5"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SlidersVertical = createLucideIcon("sliders-vertical", [
	["path", {
		d: "M10 8h4",
		key: "1sr2af"
	}],
	["path", {
		d: "M12 21v-9",
		key: "17s77i"
	}],
	["path", {
		d: "M12 8V3",
		key: "13r4qs"
	}],
	["path", {
		d: "M17 16h4",
		key: "h1uq16"
	}],
	["path", {
		d: "M19 12V3",
		key: "o1uvq1"
	}],
	["path", {
		d: "M19 21v-5",
		key: "qua636"
	}],
	["path", {
		d: "M3 14h4",
		key: "bcjad9"
	}],
	["path", {
		d: "M5 10V3",
		key: "cb8scm"
	}],
	["path", {
		d: "M5 21v-7",
		key: "1w1uti"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Tag = createLucideIcon("tag", [["path", {
	d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
	key: "vktsd0"
}], ["circle", {
	cx: "7.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "kqv944"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Target = createLucideIcon("target", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "6",
		key: "1vlfrh"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TrendingDown = createLucideIcon("trending-down", [["path", {
	d: "M16 17h6v-6",
	key: "t6n2it"
}], ["path", {
	d: "m22 17-8.5-8.5-5 5L2 7",
	key: "x473p"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Truck = createLucideIcon("truck", [
	["path", {
		d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
		key: "wrbu53"
	}],
	["path", {
		d: "M15 18H9",
		key: "1lyqi6"
	}],
	["path", {
		d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
		key: "lysw3i"
	}],
	["circle", {
		cx: "17",
		cy: "18",
		r: "2",
		key: "332jqn"
	}],
	["circle", {
		cx: "7",
		cy: "18",
		r: "2",
		key: "19iecd"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Twitter = createLucideIcon("twitter", [["path", {
	d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
	key: "pff0z6"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Upload = createLucideIcon("upload", [
	["path", {
		d: "M12 3v12",
		key: "1x0j5s"
	}],
	["path", {
		d: "m17 8-5-5-5 5",
		key: "7q97r8"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Users = createLucideIcon("users", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["path", {
		d: "M16 3.128a4 4 0 0 1 0 7.744",
		key: "16gr8j"
	}],
	["path", {
		d: "M22 21v-2a4 4 0 0 0-3-3.87",
		key: "kshegd"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Warehouse = createLucideIcon("warehouse", [
	["path", {
		d: "M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11",
		key: "pb2vm6"
	}],
	["path", {
		d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z",
		key: "doq5xv"
	}],
	["path", {
		d: "M6 13h12",
		key: "yf64js"
	}],
	["path", {
		d: "M6 17h12",
		key: "1jwigz"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Youtube = createLucideIcon("youtube", [["path", {
	d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
	key: "1q2vi4"
}], ["path", {
	d: "m10 15 5-3-5-3z",
	key: "1jp15x"
}]]);
// src/data/initialData.ts
var import_client = require_client();
var COMPANY_INFO = {
	name: "RICH-MOUNT METALLIC & ALLIED EXPORTERS PRIVATE LIMITED",
	shortName: "Rich-Mount Metallic & Allied",
	license: "Government of India–Licensed Manufacturer and Trader",
	yearEstablished: "2020",
	gst: "32AAKCR5112R1Z2",
	website: "richexim.com",
	email: "info@richexim.com",
	customerCare: "+91 8105233700",
	whatsApp: "+91 8105233700",
	emergencyContact: "+91 8971482255",
	logo: {
		sourceType: "preset",
		presetId: "mountain",
		height: 48,
		brandName: "RICH-MOUNT",
		brandSubline: "METALLIC & ALLIED EXPORTERS",
		showText: true
	},
	registeredOffice: {
		address: "Richmount House, House No. 4/36, Thankipally Road, Kadakarapally PO, Alleppey District – 688529, Kerala, India",
		mapUrl: "https://maps.google.com/?q=9.709812,76.297684"
	},
	biomassFacility: {
		address: "Survey 90, Plot 30, Hanganwadi Industrial Area, Hanganwadi Village, Harihar Taluk, Davenagere District – 577601, Karnataka, India",
		mapUrl: "https://maps.google.com/?q=4%C2%B029%2722.6%22N+75%C2%B047%2709.6%22E"
	},
	businessHours: "Monday to Saturday, 8:00 AM – 5:00 PM",
	weeklyHoliday: "Sunday"
};
var INITIAL_PRODUCTS = [
	{
		id: "iron-ore",
		name: "Iron Ore & Its Products",
		category: "ores",
		tagline: "Lumps • Fines • Pellet Iron • DRI Pellets • Beneficiated Ore",
		badge: "Core Export",
		image: "/assets/images/hero-iron-ore-quarry.jpg",
		suppliedItems: [
			"Iron Ore Lumps (5-18mm / 10-30mm)",
			"Iron Ore Fines (-10mm)",
			"Pellet Iron (DR & BF Grade)",
			"DRI Pellets",
			"Beneficiated Iron Ore",
			"High-grade Iron Ore (64-67%+ Fe)",
			"Medium & Low-grade Iron Ore"
		],
		specs: [
			{
				parameter: "Fe (Total Iron)",
				requirement: "55% – 67%+ (Tailored to buyer contract)"
			},
			{
				parameter: "Fe₂O₃",
				requirement: "Reported where applicable"
			},
			{
				parameter: "SiO₂ (Silica)",
				requirement: "1.5% – 5.0% max (Buyer specified)"
			},
			{
				parameter: "Al₂O₃ (Alumina)",
				requirement: "1.2% – 3.5% max (Buyer specified)"
			},
			{
				parameter: "P (Phosphorus)",
				requirement: "0.03% – 0.08% max"
			},
			{
				parameter: "S (Sulphur)",
				requirement: "0.02% – 0.05% max"
			},
			{
				parameter: "Moisture (Free H₂O)",
				requirement: "5.0% – 8.0% max (dry basis settlement)"
			},
			{
				parameter: "LOI (Loss on Ignition)",
				requirement: "Reported as per laboratory analysis"
			},
			{
				parameter: "Size / Sizing",
				requirement: "Lump (10–30mm / 5–18mm) / Fines (0–10mm)"
			},
			{
				parameter: "Oversize / Undersize",
				requirement: "Controlled as per contract (typically ≤5%)"
			}
		],
		applications: [
			"Integrated steel plants & Blast furnaces (BF)",
			"Sponge iron & Direct Reduced Iron (DRI) rotary kilns",
			"Pelletizing and Sintering plants",
			"Foundries and electric arc furnaces",
			"Ferroalloy industries"
		],
		standardOrigin: "India (Bellary, Odisha, Barbil, Goa)",
		minOrder: "5,000 MT (Vessel) / 500 MT (Containerized)",
		packingOptions: [
			"Bulk in Vessel holds",
			"Breakbulk",
			"20ft Containerized (approx. 27 MT/container)"
		],
		isFeatured: true
	},
	{
		id: "quartz-ore",
		name: "Quartz Ore / Quartz",
		category: "minerals",
		tagline: "High-Purity Quartz • Quartzite • Silica Sand • Glass Grade",
		badge: "High Purity",
		image: "/assets/images/mineral-high-purity-quartz.jpg",
		suppliedItems: [
			"Quartz Lumps (Translucent & Milky)",
			"High-Purity Quartz (SiO₂ 99.5%–99.9%)",
			"Quartzite Rock",
			"Quartz Sand & Silica Sand",
			"Quartz Grit & Quartz Powder (100–300 Mesh)",
			"Industrial Silica",
			"Low-Iron Quartz (<0.02% Fe₂O₃)",
			"Glass-grade & Optical Quartz"
		],
		specs: [
			{
				parameter: "SiO₂",
				requirement: "Typically 95% – 99.9% (Application dependent)"
			},
			{
				parameter: "Fe₂O₃",
				requirement: "< 0.02% for high purity; max 0.05% for glass"
			},
			{
				parameter: "Al₂O₃",
				requirement: "0.05% – 0.50% max (Buyer specified)"
			},
			{
				parameter: "CaO",
				requirement: "< 0.05% (Buyer specified)"
			},
			{
				parameter: "MgO",
				requirement: "< 0.05% (Buyer specified)"
			},
			{
				parameter: "TiO₂",
				requirement: "< 0.01% critical for optics/glass"
			},
			{
				parameter: "Moisture",
				requirement: "< 0.5% max (Dry basis)"
			},
			{
				parameter: "LOI",
				requirement: "< 0.3% max"
			},
			{
				parameter: "Particle Size",
				requirement: "0.1–0.6mm (Sand) / 10–50mm (Lumps) / 200 Mesh"
			},
			{
				parameter: "Whiteness",
				requirement: "88% – 96%+ (Photometric reflection test)"
			}
		],
		applications: [
			"Solar Photovoltaic Ingot & Semiconductor crucible production",
			"Container & Float Glass manufacturing",
			"Ceramic and Porcelain body & glazes",
			"Ferro-silicon and Silicon metal smelting",
			"Engineered quartz stone slabs & tiles",
			"Refractory crucibles and foundry moulding"
		],
		standardOrigin: "India (Rajasthan, Andhra Pradesh, Telangana)",
		minOrder: "500 MT (Containerized) / 3,000 MT (Bulk)",
		packingOptions: [
			"1.0 – 1.4 MT Jumbo Bags (with liner)",
			"50 kg HDPE Bags",
			"Loose Bulk"
		],
		isFeatured: true
	},
	{
		id: "manganese-ore",
		name: "Manganese Ore",
		category: "ores",
		tagline: "Lumps • Fines • High/Medium/Low Grade • Concentrate",
		badge: "Smelting Grade",
		image: "/assets/images/mineral-manganese-chrome-ore.jpg",
		suppliedItems: [
			"Manganese Ore Lumps (10–75mm)",
			"Manganese Ore Fines (0–10mm)",
			"Manganese Beneficiated Concentrate",
			"High-grade Manganese Ore (Mn 44%–48%+)",
			"Medium-grade Manganese Ore (Mn 36%–42%)",
			"Low-grade Siliceous Manganese Ore (Mn 28%–32%)",
			"Manganese-bearing Industrial Minerals"
		],
		specs: [
			{
				parameter: "Mn (Manganese)",
				requirement: "28% – 48%+ (Major commercial grade marker)"
			},
			{
				parameter: "Fe (Iron)",
				requirement: "4.0% – 8.0% max (Buyer specified)"
			},
			{
				parameter: "SiO₂ (Silica)",
				requirement: "6.0% – 14.0% (Application dependent)"
			},
			{
				parameter: "Al₂O₃ (Alumina)",
				requirement: "3.0% – 6.0% max"
			},
			{
				parameter: "P (Phosphorus)",
				requirement: "0.08% – 0.15% max (Critical for ferroalloys)"
			},
			{
				parameter: "S (Sulphur)",
				requirement: "0.01% – 0.03% max"
			},
			{
				parameter: "Moisture",
				requirement: "5% – 7% max"
			},
			{
				parameter: "Mn/Fe Ratio",
				requirement: "5.5:1 – 7.5:1 (Optimized for ferroalloys)"
			},
			{
				parameter: "Size",
				requirement: "Lump (10–75mm) / Fines / Pellet feed"
			}
		],
		applications: [
			"High-Carbon Ferro Manganese (HC FeMn) production",
			"Silico Manganese (SiMn) smelting",
			"Steel desulfurization and alloying",
			"Dry cell battery & Lithium-ion precursor raw materials",
			"Welding electrodes and flux formulations"
		],
		standardOrigin: "India (Madhya Pradesh, Maharashtra, Odisha)",
		minOrder: "1,000 MT (Container) / 10,000 MT (Vessel)",
		packingOptions: [
			"Bulk in Vessel holds",
			"1.25 MT Jumbo bags",
			"20ft Containerized"
		],
		isFeatured: true
	},
	{
		id: "chrome-ore",
		name: "Chrome Ore",
		category: "ores",
		tagline: "Lumps • Fines • High Cr:Fe Ratio • Metallurgical Grade",
		badge: "Specialty Ore",
		image: "/assets/images/product-chrome-ore.jpg",
		suppliedItems: [
			"Chromite Ore Lumps (10–50mm)",
			"Chromite Fines & Concentrates",
			"High Cr:Fe Ratio Smelting Ore (Cr₂O₃ 42%–52%)",
			"Refractory Grade Chrome Ore",
			"Chemical Grade Chromite"
		],
		specs: [
			{
				parameter: "Cr₂O₃",
				requirement: "38% – 52%+ (Commercial evaluation grade)"
			},
			{
				parameter: "Cr:Fe Ratio",
				requirement: "2.4:1 to 3.0:1 (Critical for Charge Chrome)"
			},
			{
				parameter: "SiO₂",
				requirement: "2.5% – 6.0% max"
			},
			{
				parameter: "Al₂O₃",
				requirement: "10.0% – 14.0% typical"
			},
			{
				parameter: "P (Phosphorus)",
				requirement: "0.007% – 0.015% max"
			},
			{
				parameter: "S (Sulphur)",
				requirement: "0.02% max"
			},
			{
				parameter: "Physical Sizing",
				requirement: "Lumps 10–50mm (min 85%) / Fines 0–3mm"
			}
		],
		applications: [
			"High Carbon Ferrochrome & Charge Chrome production",
			"Stainless Steel manufacturing",
			"Magnesite-Chrome refractory brick production",
			"Foundry sands for heavy alloy casting",
			"Chromium chemicals (Dichromate, pigments)"
		],
		standardOrigin: "India (Sukinda, Odisha) & Global Approved Sources",
		minOrder: "500 MT",
		packingOptions: [
			"Loose Bulk",
			"1.25 MT Big Bags",
			"Containerized"
		],
		isFeatured: true
	},
	{
		id: "mill-scale",
		name: "Mill Scale",
		category: "scrap",
		tagline: "Steel Mill Scale • Hot Rolling Scale • High Total Fe",
		badge: "Circular Resource",
		image: "/assets/images/industrial-mill-scale-steel.jpg",
		suppliedItems: [
			"Steel Mill Scale from Hot Rolling Mills",
			"Continuous Casting Mill Scale",
			"Mill Scale Fines (-5mm)",
			"Processed / Double-Screened Mill Scale",
			"Iron Oxide Scale for Cement Clinker"
		],
		specs: [
			{
				parameter: "Total Fe",
				requirement: "68% – 72%+ (High metallic/oxide concentration)"
			},
			{
				parameter: "FeO",
				requirement: "45% – 60% (Crucial for sinter kinetics)"
			},
			{
				parameter: "Fe₂O₃",
				requirement: "25% – 35%"
			},
			{
				parameter: "Metallic Fe",
				requirement: "1% – 5% where applicable"
			},
			{
				parameter: "SiO₂",
				requirement: "0.5% – 2.0% max"
			},
			{
				parameter: "Al₂O₃",
				requirement: "0.2% – 1.0% max"
			},
			{
				parameter: "CaO + MgO",
				requirement: "0.5% – 1.5% max"
			},
			{
				parameter: "Oil & Grease",
				requirement: "< 0.5% max (Controlled for furnace safety)"
			},
			{
				parameter: "Moisture",
				requirement: "< 3.0% max"
			},
			{
				parameter: "Foreign Matter",
				requirement: "Nil / Strictly magnetically cleaned"
			},
			{
				parameter: "Particle Size",
				requirement: "0 – 10mm (90% passing)"
			}
		],
		applications: [
			"Cement clinker manufacturing (iron corrector component)",
			"Sinter plant feed in integrated steel works",
			"Pelletizing and DRI sponge iron enrichment",
			"Synthetic iron oxide pigments and ferrites",
			"Ferroalloy furnace charge additive"
		],
		standardOrigin: "Primary Indian Steel Mills & Rolling Facilities",
		minOrder: "1,000 MT (Containerized) / 5,000 MT (Bulk Vessel)",
		packingOptions: [
			"Bulk Vessel Cargo",
			"20ft Containerized with plastic liner",
			"Jumbo Bags"
		],
		isFeatured: true
	},
	{
		id: "limestone",
		name: "Limestone & Dolomite",
		category: "minerals",
		tagline: "Lumps • Chips • Powder • Calcitic & High-Calcium Grade",
		badge: "Industrial Flux",
		image: "/assets/images/product-limestone-dolomite.jpg",
		suppliedItems: [
			"Limestone Lumps (20–60mm / 40–80mm)",
			"Limestone Chips (5–20mm)",
			"Limestone Grit & Powder (100–300 Mesh)",
			"Calcitic & High-Calcium Limestone (CaCO₃ > 92%)",
			"Industrial & Chemical Grade Limestone",
			"Cement-grade & Steel-grade Flux Limestone"
		],
		specs: [
			{
				parameter: "CaCO₃",
				requirement: "88% – 96%+ (Major commercial parameter)"
			},
			{
				parameter: "CaO",
				requirement: "48% – 54%+ (Major flux marker)"
			},
			{
				parameter: "MgO",
				requirement: "0.8% – 3.5% max (or tailored for dolomite flux)"
			},
			{
				parameter: "SiO₂",
				requirement: "0.5% – 3.0% max"
			},
			{
				parameter: "Al₂O₃",
				requirement: "0.2% – 1.0% max"
			},
			{
				parameter: "Fe₂O₃",
				requirement: "< 0.3% (Critical for glass & paper grades)"
			},
			{
				parameter: "Sulphur (S)",
				requirement: "< 0.05% max"
			},
			{
				parameter: "Phosphorus (P)",
				requirement: "< 0.02% max"
			},
			{
				parameter: "Moisture",
				requirement: "< 1.5% max"
			},
			{
				parameter: "LOI",
				requirement: "42% – 44%"
			},
			{
				parameter: "Size",
				requirement: "Lumps 20–80mm / Aggregate 10–20mm / Micronized"
			}
		],
		applications: [
			"Blast Furnace & Electric Arc Furnace steelmaking flux",
			"Portland cement raw meal composition",
			"Quicklime (CaO) and Hydrated Lime manufacturing",
			"Flue Gas Desulfurization (FGD) scrubbers in power plants",
			"Glass, ceramics, paints, paper fillers, and agriculture"
		],
		standardOrigin: "India (Rajasthan, Gujarat, Andhra Pradesh, UAE)",
		minOrder: "1,000 MT (Container) / 10,000 MT (Vessel)",
		packingOptions: [
			"Loose Bulk in Vessel",
			"1.35 MT Jumbo Bags",
			"Containerized"
		],
		isFeatured: true
	},
	{
		id: "gypsum",
		name: "Gypsum (Natural & Chemical FGD)",
		category: "minerals",
		tagline: "Natural Rock Gypsum • FGD Gypsum • Plaster Grade",
		badge: "Construction",
		image: "/assets/images/product-gypsum-mineral.jpg",
		suppliedItems: [
			"Natural Rock Gypsum (CaSO₄·2H₂O > 85%–92%)",
			"FGD Gypsum (Flue Gas Desulfurization Grade)",
			"Phospho-gypsum for Cement Retarder",
			"Plaster of Paris (POP) Grade Calcined Gypsum",
			"Agricultural Gypsum Soil Conditioner"
		],
		specs: [
			{
				parameter: "Purity (CaSO₄·2H₂O)",
				requirement: "85% – 94%+"
			},
			{
				parameter: "SO₃",
				requirement: "38% – 44%+"
			},
			{
				parameter: "CaO",
				requirement: "28% – 32%"
			},
			{
				parameter: "SiO₂",
				requirement: "1.0% – 3.5% max"
			},
			{
				parameter: "Chlorides (Cl)",
				requirement: "< 0.02% max"
			},
			{
				parameter: "Free Moisture",
				requirement: "1.0% max (Natural) / < 8% (FGD)"
			},
			{
				parameter: "Size",
				requirement: "0–50mm Rock / Screened powder"
			}
		],
		applications: [
			"Cement set retarder (added at 3–5% during clinker grinding)",
			"Drywall and plasterboard manufacturing",
			"Moulds for ceramic slip casting and dental plaster",
			"Soil saline reclamation in precision agriculture"
		],
		standardOrigin: "India & Oman / Iran approved origins",
		minOrder: "2,000 MT",
		packingOptions: [
			"Bulk Vessel",
			"1 MT Big Bags",
			"Containerized"
		],
		isFeatured: true
	},
	{
		id: "biomass-fuel",
		name: "Biomass Fuel & Briquettes",
		category: "allied",
		tagline: "Wood Chips • Rice Husk Pellets • Biochar • Activated Carbon",
		badge: "Clean Energy",
		image: "/assets/images/industrial-biomass-pellets.jpg",
		suppliedItems: [
			"Biomass Wood Chips & Sawdust Pellets",
			"Rice Husk Pellets & Briquettes",
			"Groundnut Shell & Coffee Husk Pellets",
			"Palm Kernel Shell (PKS) & Palm Seed Husks",
			"Biochar Carbonized Materials",
			"Activated Charcoal for Water & Gas Filtration",
			"White Coal Industrial Briquettes (90mm / 70mm)"
		],
		specs: [
			{
				parameter: "Gross Calorific Value (GCV)",
				requirement: "3,800 – 4,800+ kcal/kg"
			},
			{
				parameter: "Moisture",
				requirement: "< 8% – 10% max"
			},
			{
				parameter: "Ash Content",
				requirement: "< 3% – 8% (Depending on agro feedstock)"
			},
			{
				parameter: "Volatile Matter",
				requirement: "65% – 75%"
			},
			{
				parameter: "Fixed Carbon",
				requirement: "15% – 22%"
			},
			{
				parameter: "Sulphur",
				requirement: "< 0.05% (Virtually zero SOx emissions)"
			},
			{
				parameter: "Chlorine",
				requirement: "< 0.03% (Boiler tube protection)"
			}
		],
		applications: [
			"Thermal power plant co-firing & industrial boilers",
			"Cement kiln alternative fuel (TDF/AFR substitution)",
			"Process heating in textile, food, and chemical processing",
			"Activated carbon manufacturing and water filtration",
			"Carbon sequestration and regenerative agriculture"
		],
		standardOrigin: "Rich-Mount Facility (Davenagere, Karnataka, India)",
		minOrder: "50 MT (Trucks) / 200 MT (Export Container)",
		packingOptions: [
			"50kg Woven PP Bags",
			"1 MT Jumbo Bags",
			"Loose Bulk"
		],
		isFeatured: true
	},
	{
		id: "scrap-metals",
		name: "Ferrous & Non-Ferrous Scrap",
		category: "scrap",
		tagline: "HMS 1&2 • Shredded 211 • Copper • Aluminium • Brass",
		badge: "Recycling",
		image: "/assets/images/product-metal-scrap-yard.jpg",
		suppliedItems: [
			"Heavy Melting Steel Scrap (HMS 1 & 2 80:20)",
			"ISRI 210 / 211 Shredded Steel Scrap",
			"Cast Iron Scrap & Steel Turnings",
			"Aluminium Tense, Tabor & Extrusion 6063 Scrap",
			"Copper Millberry (ISRI Berry / Barley 99.9%)",
			"Honey Brass & Mixed Non-Ferrous Scrap"
		],
		specs: [
			{
				parameter: "Quality Grade",
				requirement: "ISRI Standard Compliant"
			},
			{
				parameter: "Metallic Yield",
				requirement: "92% – 98%+"
			},
			{
				parameter: "Radiation Inspection",
				requirement: "0.00 μSv/h (Guaranteed Radiation-Free)"
			},
			{
				parameter: "Explosives / Arms",
				requirement: "100% Free from arms, munitions, pressurized tanks"
			},
			{
				parameter: "Moisture & Oil",
				requirement: "< 1.0% max"
			},
			{
				parameter: "Non-metallic Impurities",
				requirement: "< 1% max"
			}
		],
		applications: [
			"Induction furnace and Electric Arc Furnace (EAF) steelmaking",
			"Secondary Aluminium smelting ingots",
			"Copper wire rod extrusion & brass billets",
			"Foundry casting melt charges"
		],
		standardOrigin: "Domestic Industrial Dismantling & Global Sourced",
		minOrder: "100 MT (Containerized)",
		packingOptions: ["20ft Containerized Loose", "Bundled & Baled"],
		isFeatured: false
	},
	{
		id: "spices-agricultural",
		name: "Spices & Agricultural Commodities",
		category: "allied",
		tagline: "Direct Farmer Sourcing • Black Pepper • Cardamom • Ginger",
		badge: "Direct Farm",
		image: "/assets/images/product-spices-export.jpg",
		suppliedItems: [
			"Malabar Black Pepper (Garbled / Ungarbled 500–550 GL)",
			"Green Cardamom (Alleppey Green Extra Bold 8mm+)",
			"Cochin Dry Ginger (Bleached & Unbleached)",
			"Turmeric Fingers (High Curcumin > 3.5%–5%)",
			"Clove & Nutmeg Whole",
			"Value-added spice oleoresins and oils"
		],
		specs: [
			{
				parameter: "Purity",
				requirement: "99.5% minimum mechanically cleaned"
			},
			{
				parameter: "Moisture",
				requirement: "< 11.5% max"
			},
			{
				parameter: "Aflatoxin",
				requirement: "< 5 ppb (EU / US FDA standard compliant)"
			},
			{
				parameter: "Volatile Oil",
				requirement: "Spices Board of India certified"
			}
		],
		applications: [
			"Commercial spice extraction & oleoresins",
			"Food processing and seasoning blends",
			"Pharmaceutical & nutraceutical supplements",
			"Private kitchen gourmet retail"
		],
		standardOrigin: "Kerala & Western Ghats, India",
		minOrder: "5 MT (LCL/FCL)",
		packingOptions: ["25kg Multi-wall Kraft paper bags with PE liner", "50kg Jute bags"],
		isFeatured: false
	},
	{
		id: "fmcg-others",
		name: "FMCG Products, Silica Sand & Sea Shells",
		category: "allied",
		tagline: "Industrial Silica Sand • Calcined Sea Shells • Packaged FMCG",
		badge: "Allied Range",
		image: "/assets/images/mineral-high-purity-quartz.jpg",
		suppliedItems: [
			"Washed Silica Sand (Foundry & Glass grade)",
			"Marine Sea Shells & Crushed Oyster Shells (High Bio-Calcium)",
			"Branded FMCG Commodities",
			"Specialty Minerals & Processing Aids"
		],
		specs: [
			{
				parameter: "Silica Sand SiO₂",
				requirement: "98.5% – 99.2%"
			},
			{
				parameter: "Sea Shell CaCO₃",
				requirement: "95% – 98% Bioactive Calcium"
			},
			{
				parameter: "Grain Fineness Number (GFN)",
				requirement: "45 – 65 AFS"
			}
		],
		applications: [
			"Foundry mould core sand",
			"Poultry & aquaculture calcium mineral supplement",
			"Water filtration bed media",
			"Export FMCG supply channels"
		],
		standardOrigin: "Coastal India & Verified Manufacturing Partners",
		minOrder: "20 MT",
		packingOptions: ["50kg PP Bags", "1.25 MT Jumbo Bags"],
		isFeatured: false
	}
];
var INITIAL_BLOG_POSTS = [
	{
		id: "blog-1",
		title: "Iron Ore Fe 55% to 67%+ Grading: Sourcing Metrics & Furnace Efficiency",
		slug: "iron-ore-fe-grading-furnace-efficiency",
		category: "Ores & Metallurgy",
		author: "Eng. K. V. Mohan",
		authorRole: "Chief Metallurgical Advisor, Rich-Mount",
		publishedDate: "Sep 14, 2026",
		readTime: "6 min read",
		image: "/assets/images/hero-steel-metallurgy.jpg",
		excerpt: "An in-depth technical analysis on how varying Fe grades, gangue ratios (Al₂O₃ + SiO₂), and sizing impact productivity in Blast Furnaces and DRI rotary kilns.",
		content: `### Sourcing High-Yield Iron Ore in a Volatile Global Market

For integrated steel mills and sponge iron producers, iron ore is not merely a bulk commodity—it is a chemical recipe that directly governs furnace slag volume, coke rate, and thermal equilibrium. 

#### 1. Understanding Fe Thresholds
- **High-Grade Ores (64%–67%+ Fe):** Minimize slag generation, cut blast furnace flux consumption by up to 18%, and significantly reduce carbon intensity per ton of hot metal (THM).
- **Medium-Grade Ores (58%–63% Fe):** The workhorse for modern sinter plants when blended with high-grade concentrates to achieve optimal basicity.
- **Low-Grade Ores (55%–57% Fe):** Economical feedstocks requiring beneficiation, dense media cyclone separation, and magnetic roasting prior to pelletizing.

#### 2. The Critical Gangue Ratio (Al₂O₃ / SiO₂)
While Fe percentage drives the price index, metallurgical engineers evaluate the **Alumina-to-Silica ratio**. High alumina (>2.5%) increases slag viscosity at elevated temperatures, requiring higher furnace hearth temperatures and increased coke consumption. At Rich-Mount, our quality control protocols ensure rigorous gangue profiling and customized sizing contracts to maintain seamless furnace tapping.

#### 3. DRI Pellets vs. Lumps for Kiln Operation
Rotary kiln direct reduction processes require uniform thermal degradation indices. Our supplied DRI-grade pellets offer high cold crushing strength (CCS > 250 kg/pellet) and low degradation indices (RDI < 12%), mitigating catastrophic ring formation inside kilns.`,
		isPublished: true,
		tags: [
			"Iron Ore",
			"Steelmaking",
			"Blast Furnace",
			"DRI Pellets",
			"Metallurgy"
		]
	},
	{
		id: "blog-2",
		title: "High-Purity Quartz (SiO₂ > 99.8%) in Solar PV & Advanced Glass Manufacturing",
		slug: "high-purity-quartz-solar-pv-glass",
		category: "Industrial Minerals",
		author: "Dr. Anita Roy",
		authorRole: "Mineral Processing Specialist",
		publishedDate: "Aug 29, 2026",
		readTime: "5 min read",
		image: "/assets/images/mineral-high-purity-quartz.jpg",
		excerpt: "Why low iron (Fe₂O₃ < 0.02%) and trace titanium purity in quartz ore are paramount for high-transmittance solar cover glass and semiconductor crucibles.",
		content: `### The Surging Demand for High-Purity Silica

As global solar photovoltaic installations surge past terawatt milestones, the demand for optical-grade low-iron silica sand and high-purity quartz has outpaced standard mining capacity.

#### Key Buyer Specifications:
1. **SiO₂ Concentration:** Minimum 99.5% for glass, exceeding 99.9% for quartz crucibles.
2. **Iron Contamination:** Even 50 ppm of Fe₂O₃ introduces a greenish tint, diminishing solar panel light transmission and photovoltaic cell conversion efficiency.
3. **Trace Element Limits:** Stringent thresholds on boron (<0.1 ppm), lithium, and aluminum to avoid crystallization defects during high-temperature fused silica manufacturing.

Rich-Mount’s dedicated quartz processing networks in southern and western India employ multi-stage acid leaching, flotation, and magnetic separation to guarantee consistent, low-iron quartz lumps and micronized silica powders.`,
		isPublished: true,
		tags: [
			"Quartz",
			"Silica",
			"Solar Energy",
			"Glass Manufacturing",
			"High Purity"
		]
	},
	{
		id: "blog-3",
		title: "Mill Scale Valorization: Economical Feedstock for Cement Clinker & Sinter Plants",
		slug: "mill-scale-cement-clinker-sinter",
		category: "Industrial Recycling",
		author: "Rajesh Varma",
		authorRole: "Head of Industrial Procurement",
		publishedDate: "Aug 10, 2026",
		readTime: "4 min read",
		image: "/assets/images/industrial-mill-scale-steel.jpg",
		excerpt: "How secondary steel mill scale (68–72% Fe) provides an optimal iron corrector in cement kiln raw meals and reduces energy costs in sintering.",
		content: `### Transforming By-Products into Circular Industrial Value

During hot rolling of steel billets and slabs, high-temperature oxidation generates mill scale—a dense, iron-rich oxide consisting of wüstite (FeO), hematite (Fe₂O₃), and magnetite (Fe₃O₄).

#### Primary Industrial Uses:
- **Cement Clinker Production:** Cement kilns require an iron corrective component (typically 1.5%–3.5% of raw meal) to form the tetracalcium aluminoferrite (C₄AF) flux phase. Mill scale's high total iron (>68% Fe) and minimal alumina content make it significantly superior to low-grade iron ore or laterite.
- **Sinter Plant Recycling:** In integrated steelworks, screened mill scale reduces fuel consumption in sinter strands due to the exothermic oxidation of FeO to Fe₂O₃.
- **Ferroalloy Additives:** Used as an oxidizer and iron source in ferro-silicon smelting.

Rich-Mount supplies screened, oil-controlled mill scale in containerized 20ft shipments with moisture barriers and vessel lots for international cement conglomerates.`,
		isPublished: true,
		tags: [
			"Mill Scale",
			"Cement Plants",
			"Circular Economy",
			"Steel Recycling"
		]
	},
	{
		id: "blog-4",
		title: "Biomass Fuel Pellets & Briquettes: Decarbonizing Boilers with Agro-Waste",
		slug: "biomass-pellets-industrial-decarbonization",
		category: "Renewable Fuel",
		author: "S. N. Hegde",
		authorRole: "Plant Director, Davenagere Facility",
		publishedDate: "Jul 22, 2026",
		readTime: "7 min read",
		image: "/assets/images/industrial-biomass-pellets.jpg",
		excerpt: "Operating from our Davenagere biomass facility, Rich-Mount manufactures high-calorific white coal briquettes and wood pellets to displace fossil coal.",
		content: `### Clean Industrial Thermal Energy

Industrial process boilers in textiles, pharmaceuticals, food processing, and chemical sectors face increasing carbon compliance penalties. Biomass briquettes and pellets present an immediate drop-in replacement for fossil thermal coal.

#### Feedstock Diversity at our Davenagere Facility:
- **Sawdust & Wood Shavings:** Premium high-density pellets with GCV > 4,400 kcal/kg and <1.5% ash.
- **Rice Husk & Groundnut Shells:** High volatile matter ensures rapid ignition and stable furnace temperature gradients.
- **Coffee Husk & Palm Waste:** Formulated briquettes with mechanical binding resistance for long-haul maritime container transport.

#### Environmental Impact:
By utilizing agricultural residues that would otherwise be open-field incinerated, our biomass products provide carbon-neutral combustion with near-zero sulfur dioxide (SOx) emissions.`,
		isPublished: true,
		tags: [
			"Biomass",
			"Renewable Energy",
			"Pellets",
			"Industrial Boilers",
			"Decarbonization"
		]
	},
	{
		id: "blog-5",
		title: "The International Export Handbook: Navigating SGS Inspection, COA, and CIF Incoterms",
		slug: "international-export-handbook-inspection-incoterms",
		category: "Global Trade & Logistics",
		author: "V. Ramanathan",
		authorRole: "Director of International Trade",
		publishedDate: "Jun 30, 2026",
		readTime: "8 min read",
		image: "/assets/images/hero-maritime-export-port.jpg",
		excerpt: "Comprehensive guidance on securing third-party inspection (SGS, Intertek, Bureau Veritas), managing letter of credit conditions, and mitigating moisture risk in bulk vessel charters.",
		content: `### Risk Mitigation in Bulk Mineral Export

Cross-border commodity procurement demands stringent verification before cargo leaves port berths. At Rich-Mount Metallic & Allied Exporters, our export operations adhere to international trade standard operating procedures.

#### 1. Independent Third-Party Inspection
Never rely solely on mill test certificates. For high-volume iron ore, manganese, and quartz shipments, independent inspection agencies (SGS, Intertek, Bureau Veritas) conduct:
- Draft survey at loading and discharge ports for precise weight determination.
- Incremental sampling during vessel conveyor loading as per ISO 3082 standards.
- Laboratory Certificate of Analysis (COA) specifying moisture, Fe, SiO₂, and trace impurities.

#### 2. CIF vs. FOB Trade Terms
- **FOB (Free on Board):** Buyer assumes maritime chartering freight risk. Ideal for large trading houses with dedicated vessel fleets.
- **CIF / CFR (Cost, Insurance & Freight):** Seller coordinates ocean freight, bunker adjustment factors (BAF), and Institute Cargo Clauses (A) insurance covering 110% of invoice value.

#### 3. Complete Export Documentation Dossier
Every commercial shipment includes Commercial Invoice, Certificate of Origin, Bill of Lading, Weight Certificate, Fumigation Certificate, Non-Hazardous Declaration, and Radiation Screening certificates.`,
		isPublished: true,
		tags: [
			"Export",
			"SGS Inspection",
			"Incoterms",
			"Maritime Logistics",
			"Trade Finance"
		]
	}
];
var QUALITY_DOCS_LIST = [
	{
		id: "1",
		title: "Commercial Invoice & Packing List",
		desc: "Legally compliant international export invoice detailing commodity HS codes, net/gross weights, and itemization."
	},
	{
		id: "2",
		"title": "Certificate of Origin (CoO)",
		desc: "Government / Chamber of Commerce certified document for preferential customs duty treatment."
	},
	{
		id: "3",
		title: "Certificate of Analysis (COA)",
		desc: "Comprehensive chemical composition breakdown, tested against ISO and ASTM laboratory standards."
	},
	{
		id: "4",
		title: "Material Test Certificate (MTC) / Lab Report",
		desc: "Batch-specific testing report showing mechanical strength, sieve analysis, and moisture content."
	},
	{
		id: "5",
		title: "Weight Certificate & Draft Survey Report",
		desc: "Certified weighbridge records or marine draft survey verification at loading berth."
	},
	{
		id: "6",
		title: "Third-Party Inspection Certificate (SGS / Intertek / BV)",
		desc: "Independent surveyor confirmation of specification compliance, cargo condition, and quantity."
	},
	{
		id: "7",
		title: "Photos & Loading Evidence Dossier",
		desc: "High-resolution photographic records of cargo, container stuffing, hatch sealing, and vessel holds."
	},
	{
		id: "8",
		title: "Fumigation Certificate",
		desc: "Government-authorized quarantine fumigation for timber pallets and agricultural cargo."
	},
	{
		id: "9",
		title: "Phytosanitary Certificate",
		desc: "Export plant health certification for spices, biomass, and agro commodities."
	},
	{
		id: "10",
		title: "Material Safety Data Sheet (MSDS / SDS)",
		desc: "Safety classification, handling guidelines, storage requirements, and non-flammability statements."
	},
	{
		id: "11",
		title: "Radiation Screening Inspection",
		desc: "Strict radioactive dosimeter test report (0.00 μSv/h) mandated for scrap metal and mineral shipments."
	},
	{
		id: "12",
		title: "Non-Hazardous Declaration",
		desc: "Official steamship line declaration confirming non-IMO, non-DG cargo status for smooth port handling."
	},
	{
		id: "13",
		title: "Export Documentation & Shipping Bill",
		desc: "Indian Customs ICEGATE clearance and shipping bill documentation."
	},
	{
		id: "14",
		title: "Ocean Bill of Lading (Clean on Board B/L)",
		desc: "Negotiable maritime document issued by premier container liners and shipowners."
	},
	{
		id: "15",
		title: "Marine Cargo Insurance Policy",
		desc: "All-risk coverage under Institute Cargo Clauses (A) up to 110% of CIF transaction value."
	}
];
var PRE_SHIPMENT_STEPS = [
	{
		step: "01",
		title: "Source Identification",
		desc: "Screening qualified mines, beneficiation plants, and certified processing hubs."
	},
	{
		step: "02",
		title: "Supplier Verification",
		desc: "Auditing statutory mining leases, GST compliance, and production capacity."
	},
	{
		step: "03",
		title: "Sample Collection",
		desc: "Representative sampling as per ISO 3082 standards across stockpiles."
	},
	{
		step: "04",
		title: "Laboratory Testing",
		desc: "XRF spectrometry, moisture titration, and physical sieve distribution tests."
	},
	{
		step: "05",
		title: "Buyer Spec Matching",
		desc: "Cross-verifying empirical test results against the buyer’s technical contract."
	},
	{
		step: "06",
		title: "Commercial Offer",
		desc: "Issuing transparent FOB, CFR, or CIF pricing with defined payment terms."
	},
	{
		step: "07",
		title: "Pre-Shipment Inspection",
		desc: "Engagement of SGS, Intertek, or Bureau Veritas for independent verification."
	},
	{
		step: "08",
		title: "Loading Supervision",
		desc: "Continuous tally, hatch inspection, and container stuffing monitoring."
	},
	{
		step: "09",
		title: "Documentation",
		desc: "Issuance of COA, CoO, draft survey, weight slips, and custom clearances."
	},
	{
		step: "10",
		title: "Global Shipment",
		desc: "Tracking vessel departures and courier delivery of original negotiable trade documents."
	}
];
var EXPORT_FORMAT_MATRIX = [
	{
		label: "Origin",
		value: "India (Mine-mouth / Processing Hubs) & Approved International Sourcing"
	},
	{
		label: "Supply Modes",
		value: "Bulk Vessel (Handysize / Supramax) • Breakbulk • 20ft Containerized (FCL)"
	},
	{
		label: "Trade Terms",
		value: "FOB (Indian Ports) • CFR • CIF (Destination Ports Worldwide)"
	},
	{
		label: "Packing Formats",
		value: "Loose Bulk in Ship Holds • 1.0–1.4 MT Jumbo Bags • 50 kg HDPE Bags • Buyer Custom"
	},
	{
		label: "Quantity Flexibility",
		value: "Trial Shipments (500–1,000 MT) • Spot Cargoes • Monthly Long-term Supply Contracts"
	},
	{
		label: "Inspection Protocol",
		value: "SGS / Intertek / Bureau Veritas / Mine-site Laboratory Inspection Available"
	},
	{
		label: "Payment Terms",
		value: "Irrevocable Letter of Credit (LC at sight) • TT (Telegraphic Transfer) as agreed"
	}
];
var INITIAL_ENQUIRIES = [
	{
		id: "RFQ-2026-8941",
		product: "Iron Ore Lumps (10-30mm)",
		requiredGrade: "Fe 64.5% Basis (63.5% reject)",
		chemicalSpec: "Fe: 64.5%, SiO2: 2.8% max, Al2O3: 2.2% max, P: 0.05%, Moisture: 6% max",
		size: "10 - 30 mm (min 88%)",
		quantity: "55,000 MT",
		monthlyRequirement: "Recurring (1 Supramax per month for 12 months)",
		destinationPort: "Qingdao Port, China",
		shipmentTerms: "CFR",
		packingRequirement: "Bulk in Vessel holds",
		inspectionRequirement: "SGS Inspection at Loading Port",
		paymentTerms: "100% Irrevocable LC at sight from Top 25 Prime Bank",
		buyerName: "David Chen",
		companyName: "Apex Steel & Metallurgy Ltd",
		email: "d.chen@apexsteel-metals.com",
		phone: "+86 21 5889 4432",
		notes: "Please quote CFR Qingdao with laycan within 30 days. Need moisture guarantee.",
		createdAt: "2026-09-18 14:20",
		status: "Under Review"
	},
	{
		id: "RFQ-2026-8940",
		product: "High-Purity Quartz Lumps",
		requiredGrade: "SiO2 99.7% min, Fe2O3 < 0.02%",
		chemicalSpec: "SiO2: 99.8%, Fe2O3: 0.015%, Al2O3: 0.08%, Whiteness: 92%+",
		size: "20 - 60 mm Lumps",
		quantity: "1,200 MT",
		monthlyRequirement: "200 MT monthly contract",
		destinationPort: "Jebel Ali Port, UAE",
		shipmentTerms: "CIF",
		packingRequirement: "1.25 MT UV-resistant Jumbo Bags with inner polyethylene liner",
		inspectionRequirement: "Bureau Veritas Quality & Packing Certificate",
		paymentTerms: "30% Advance TT, 70% against BL and COA copy",
		buyerName: "Tariq Al-Mansoor",
		companyName: "Gulf Engineered Stone & Ceramics PJSC",
		email: "tariq@gulfstone-ceramics.ae",
		phone: "+971 4 883 9021",
		notes: "Sample required before dispatch. Whiteness is critical for artificial marble slabs.",
		createdAt: "2026-09-17 09:45",
		status: "Commercial Offer Sent"
	},
	{
		id: "RFQ-2026-8939",
		product: "Steel Mill Scale",
		requiredGrade: "Total Fe 69% min, FeO 50% min",
		chemicalSpec: "Total Fe: 70.2%, FeO: 52%, Oil: <0.3%, Moisture: <2.5%",
		size: "0 - 10 mm screened fines",
		quantity: "2,500 MT",
		monthlyRequirement: "Spot cargo trial",
		destinationPort: "Chittagong Port, Bangladesh",
		shipmentTerms: "CFR",
		packingRequirement: "20ft Containerized (27 MT per container, bulk stuffed with liner)",
		inspectionRequirement: "SGS Weight & Chemical Analysis",
		paymentTerms: "LC at sight 90 days",
		buyerName: "Mohammed Kabir",
		companyName: "Dhaka Cement Industries Ltd",
		email: "m.kabir@dhakacement.bd",
		phone: "+880 1711 498231",
		notes: "Urgent procurement for clinker production raw mix.",
		createdAt: "2026-09-15 16:30",
		status: "New"
	}
];
// node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = Symbol.for("react.fragment");
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
// src/components/RichmountLogo.tsx
var import_jsx_runtime = (/* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
})))();
var RichmountLogo = ({ config, variant = "light", className = "", customHeight }) => {
	const [imageError, setImageError] = import_react.useState(false);
	const height = customHeight || config?.height || 46;
	const isDark = variant === "dark";
	const brandName = config?.brandName || "RICH-MOUNT";
	const brandSubline = config?.brandSubline || "METALLIC & ALLIED EXPORTERS";
	const showText = config?.showText ?? true;
	const sourceType = config?.sourceType || "preset";
	const presetId = config?.presetId || "mountain";
	const renderMountainPreset = () => /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		height,
		viewBox: "0 0 54 54",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		className: "shrink-0 transition-transform group-hover:scale-105 duration-300 drop-shadow-xs",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "rm-grad-1",
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#10b981"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#047857"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "rm-grad-2",
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#84cc16"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#15803d"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "rm-grad-3",
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: isDark ? "#a7f3d0" : "#093c23"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: isDark ? "#34d399" : "#062917"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: "rm-gold",
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#facc15"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#ca8a04"
					})]
				})
			] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "2",
				y: "2",
				width: "50",
				height: "50",
				rx: "12",
				fill: isDark ? "rgba(6, 78, 59, 0.45)" : "#f0fdf4",
				stroke: isDark ? "rgba(52, 211, 153, 0.35)" : "#bbf7d0",
				strokeWidth: "1.5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "27,10 13,38 27,38",
				fill: "url(#rm-grad-1)"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "27,10 41,38 27,38",
				fill: "url(#rm-grad-2)"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "27,10 21,38 33,38",
				fill: "url(#rm-grad-3)",
				opacity: "0.9"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "27,24 35,38 27,44 19,38",
				fill: isDark ? "#ecfdf5" : "#ffffff",
				opacity: "0.95"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "27,27 32,38 27,42 22,38",
				fill: "url(#rm-gold)"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "13",
				y: "41",
				width: "28",
				height: "3",
				rx: "1.5",
				fill: isDark ? "#86efac" : "#093c23"
			})
		]
	});
	const renderShieldPreset = () => /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		height,
		viewBox: "0 0 54 54",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		className: "shrink-0 transition-transform group-hover:scale-105 duration-300 drop-shadow-xs",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("defs", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: "shield-grad",
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
					offset: "0%",
					stopColor: "#059669"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
					offset: "100%",
					stopColor: "#064e3b"
				})]
			}) }),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "27,4 47,15 47,39 27,50 7,39 7,15",
				fill: isDark ? "#064e3b" : "#f0fdf4",
				stroke: isDark ? "#34d399" : "#15803d",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "27,14 39,27 27,40 15,27",
				fill: "url(#shield-grad)"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M20 27L27 18L34 27M27 18V36M18 36H36",
				stroke: isDark ? "#a7f3d0" : "#ffffff",
				strokeWidth: "2.5",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		]
	});
	const renderMonogramPreset = () => /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		height,
		viewBox: "0 0 54 54",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		className: "shrink-0 transition-transform group-hover:scale-105 duration-300 drop-shadow-xs",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "3",
				y: "3",
				width: "48",
				height: "48",
				rx: "10",
				fill: isDark ? "#093c23" : "#093c23",
				stroke: isDark ? "#4ade80" : "#84cc16",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("text", {
				x: "13",
				y: "36",
				fontFamily: "system-ui, -apple-system, sans-serif",
				fontWeight: "900",
				fontSize: "24",
				fill: "#ffffff",
				letterSpacing: "-1",
				children: "R"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("text", {
				x: "28",
				y: "36",
				fontFamily: "system-ui, -apple-system, sans-serif",
				fontWeight: "900",
				fontSize: "24",
				fill: "#84cc16",
				letterSpacing: "-1",
				children: "M"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "43",
				cy: "15",
				r: "3",
				fill: "#4ade80"
			})
		]
	});
	const renderGraphic = () => {
		if (sourceType === "svg" && config?.svgCode) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "flex items-center justify-center overflow-hidden shrink-0",
			style: {
				height: `${height}px`,
				maxHeight: `${height}px`
			},
			dangerouslySetInnerHTML: { __html: config.svgCode }
		});
		if ((sourceType === "upload" || sourceType === "url") && !imageError) {
			const activeImg = isDark && config?.darkImageUrl ? config.darkImageUrl : config?.imageUrl;
			if (activeImg) return /* @__PURE__ */ import_jsx_runtime.jsx("img", {
				src: activeImg,
				alt: brandName,
				onError: () => setImageError(true),
				className: "shrink-0 object-contain transition-transform group-hover:scale-105 duration-200",
				style: {
					height: `${height}px`,
					maxHeight: `${height}px`,
					maxWidth: showText ? "140px" : "220px"
				}
			});
		}
		if (presetId === "shield") return renderShieldPreset();
		if (presetId === "monogram") return renderMonogramPreset();
		return renderMountainPreset();
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `flex items-center gap-3 select-none ${className}`,
		children: [renderGraphic(), showText && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col justify-center",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: `font-black tracking-tight leading-tight transition-colors ${isDark ? "text-white group-hover:text-lime-300" : "text-[#093c23] group-hover:text-emerald-800"}`,
					style: { fontSize: `${Math.max(16, Math.round(height * .42))}px` },
					children: brandName
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: `text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded tracking-wider ${isDark ? "bg-emerald-900/90 text-lime-400 border border-emerald-700/60" : "bg-emerald-50 text-emerald-800 border border-emerald-200"}`,
					children: "EXIM"
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: `font-bold tracking-widest uppercase transition-colors ${isDark ? "text-emerald-300 group-hover:text-emerald-200" : "text-emerald-700 group-hover:text-emerald-900"}`,
				style: {
					fontSize: `${Math.max(8, Math.round(height * .19))}px`,
					letterSpacing: "0.12em"
				},
				children: brandSubline
			})]
		})]
	});
};
// src/components/Navbar.tsx
var Navbar = ({ onOpenRFQ, onOpenAdmin, onSelectCategory, enquiriesCount, companyInfo }) => {
	const [mobileMenuOpen, setMobileMenuOpen] = import_react.useState(false);
	const [productsDropdownOpen, setProductsDropdownOpen] = import_react.useState(false);
	const info = companyInfo || COMPANY_INFO;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("header", {
		className: "sticky top-0 z-40 w-full bg-white shadow-xs border-b border-slate-200",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "bg-[#093c23] text-emerald-100 text-xs py-2 px-4 border-b border-emerald-900/60",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-4 flex-wrap",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "inline-flex items-center gap-1.5 font-medium text-emerald-300",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-3.5 h-3.5 text-lime-400" }), "Govt. of India Licensed Exporter"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "hidden sm:inline text-emerald-400/50",
								children: "•"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "hidden sm:inline text-slate-300",
								children: ["GST: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-white font-mono",
									children: info.gst
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "hidden md:inline text-emerald-400/50",
								children: "•"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "hidden md:inline text-slate-300",
								children: ["Est. ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-white",
									children: info.yearEstablished
								})]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-4 ml-auto",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
								href: `tel:${info.customerCare.replace(/\s+/g, "")}`,
								className: "flex items-center gap-1 hover:text-white transition-colors",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "w-3.5 h-3.5 text-lime-400" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "hidden sm:inline",
										children: "Call:"
									}),
									" ",
									info.customerCare
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
								href: `https://wa.me/918105233700?text=${encodeURIComponent("Hello Rich-Mount Export Desk, I am inquiring about industrial minerals supply.")}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "flex items-center gap-1 bg-emerald-700/60 hover:bg-emerald-600 px-2 py-0.5 rounded text-white transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "w-3.5 h-3.5 text-lime-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "WhatsApp" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: onOpenAdmin,
								className: "flex items-center gap-1.5 bg-lime-400/20 hover:bg-lime-400/30 text-lime-300 px-2.5 py-0.5 rounded border border-lime-400/30 transition-colors font-medium cursor-pointer",
								title: "Open Website Admin Management Panel (Manage Logo, Content, RFQs)",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-3 h-3 text-lime-400" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Admin Portal" }),
									enquiriesCount > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "bg-lime-400 text-slate-950 font-bold px-1.5 rounded-full text-[10px] leading-tight",
										children: enquiriesCount
									})
								]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between h-20",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "#",
							className: "flex items-center group py-2",
							title: "Rich-Mount Metallic & Allied Exporters",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(RichmountLogo, {
								config: info.logo,
								variant: "light"
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("nav", {
							className: "hidden lg:flex items-center space-x-1 xl:space-x-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#home",
									className: "px-3 py-2 text-sm font-semibold text-[#093c23] border-b-2 border-emerald-600",
									children: "Home"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#about",
									className: "px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors",
									children: "About Us"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative",
									onMouseLeave: () => setProductsDropdownOpen(false),
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										onClick: () => setProductsDropdownOpen(!productsDropdownOpen),
										onMouseEnter: () => setProductsDropdownOpen(true),
										className: "flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Products" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronDown, { className: "w-4 h-4 text-slate-400" })]
									}), productsDropdownOpen && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "absolute left-0 mt-1 w-64 rounded-xl shadow-xl bg-white border border-slate-100 py-2 z-50 animate-fadeIn",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: "#products",
												onClick: () => onSelectCategory && onSelectCategory("all"),
												className: "block px-4 py-2 text-sm text-slate-800 font-semibold hover:bg-emerald-50 hover:text-emerald-800",
												children: "All Industrial Minerals & Ores"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-px bg-slate-100 my-1" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: "#products",
												onClick: () => onSelectCategory && onSelectCategory("ores"),
												className: "block px-4 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-800",
												children: "• Iron Ore, Manganese & Chrome"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: "#products",
												onClick: () => onSelectCategory && onSelectCategory("minerals"),
												className: "block px-4 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-800",
												children: "• High-Purity Quartz, Limestone & Gypsum"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: "#products",
												onClick: () => onSelectCategory && onSelectCategory("scrap"),
												className: "block px-4 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-800",
												children: "• Mill Scale & Metal Scrap"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: "#products",
												onClick: () => onSelectCategory && onSelectCategory("allied"),
												className: "block px-4 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-800",
												children: "• Biomass Fuels, Spices & FMCG"
											})
										]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#quality",
									className: "px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors",
									children: "Quality & QC"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#global-trade",
									className: "px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors",
									children: "Global Trade"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
									href: "#blog",
									className: "px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors flex items-center gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(FileText, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Market Blog" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#contact",
									className: "px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 transition-colors",
									children: "Contact"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "hidden sm:flex items-center gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: "#products",
								className: "p-2 text-slate-500 hover:text-emerald-700 rounded-full hover:bg-emerald-50 transition-colors",
								title: "Search and filter specifications",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: () => onOpenRFQ(),
								className: "inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#072f1b] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer group",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Request a Quote" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-lime-400 group-hover:scale-125 transition-transform" })]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex lg:hidden items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: () => onOpenRFQ(),
								className: "bg-[#093c23] text-white text-xs font-semibold px-3 py-1.5 rounded-full",
								children: "Quote"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: () => setMobileMenuOpen(!mobileMenuOpen),
								className: "p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-hidden",
								"aria-label": "Toggle navigation menu",
								children: mobileMenuOpen ? /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-6 h-6" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Menu, { className: "w-6 h-6" })
							})]
						})
					]
				})
			}),
			mobileMenuOpen && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-fadeIn",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "#home",
						onClick: () => setMobileMenuOpen(false),
						className: "block px-3 py-2 rounded-lg text-base font-semibold text-emerald-800 bg-emerald-50",
						children: "Home"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "#about",
						onClick: () => setMobileMenuOpen(false),
						className: "block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50",
						children: "About Us"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "#products",
						onClick: () => setMobileMenuOpen(false),
						className: "block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50",
						children: "Our Products & Specifications"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "#quality",
						onClick: () => setMobileMenuOpen(false),
						className: "block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50",
						children: "Quality Assurance & 10-Step QC"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "#global-trade",
						onClick: () => setMobileMenuOpen(false),
						className: "block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50",
						children: "Export Supply Formats (FOB/CIF)"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "#blog",
						onClick: () => setMobileMenuOpen(false),
						className: "block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50",
						children: "Industry Blog & Market Insights"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "#contact",
						onClick: () => setMobileMenuOpen(false),
						className: "block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50",
						children: "Contact & Facilities"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-4 border-t border-slate-100 flex flex-col gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: () => {
								setMobileMenuOpen(false);
								onOpenRFQ();
							},
							className: "w-full text-center bg-[#093c23] text-white font-semibold py-2.5 rounded-lg shadow-xs",
							children: "Request a Technical & Commercial Offer"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							onClick: () => {
								setMobileMenuOpen(false);
								onOpenAdmin();
							},
							className: "w-full flex items-center justify-center gap-2 text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2 rounded-lg",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-4 h-4 text-emerald-700" }), "Website Admin Panel"]
						})]
					})
				]
			})
		]
	});
};
// src/components/SafeImage.tsx
/**
* Resolves local `/assets/...` paths cleanly across root domains (Hostinger)
* and subpath deployments (GitHub Pages `https://<user>.github.io/<repo>/`).
*/
function resolveAssetSrc(src) {
	if (!src) return src;
	if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("data:") || src.startsWith("blob:")) return src;
	const base = "./";
	if (src.startsWith("/")) return `${base.replace(/\/$/, "")}/${src.slice(1)}`;
	return src;
}
var SafeImage = ({ src, alt, className = "", fallbackTitle, ...rest }) => {
	const [hasError, setHasError] = import_react.useState(false);
	const resolvedSrc = resolveAssetSrc(src);
	if (!resolvedSrc || hasError) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `flex flex-col items-center justify-center bg-gradient-to-br from-[#093c23] via-[#0e4f2f] to-[#052616] text-emerald-100 p-4 text-center ${className}`,
		role: "img",
		"aria-label": alt || fallbackTitle || "Rich-Mount industrial image",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Mountain, { className: "w-8 h-8 text-lime-400/80 mb-2" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "text-xs font-semibold tracking-wide text-white/90 line-clamp-2 max-w-[85%]",
			children: fallbackTitle || alt || "Rich-Mount Minerals"
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx("img", {
		src: resolvedSrc,
		alt,
		referrerPolicy: "no-referrer",
		onError: () => setHasError(true),
		className,
		...rest
	});
};
// src/components/Hero.tsx
var HERO_SLIDES = [
	{
		id: "iron-ore-supply",
		indexLabel: "01",
		tabTitle: "Industrial Ores & Minerals",
		tabSubtitle: "Iron Ore · Manganese · Chrome",
		kicker: "Global Supply · Sustainable Growth",
		headline: "Industrial Raw Materials & Minerals",
		subline: [
			"Reliable Sourcing",
			"Quality-Controlled Supply",
			"Global Export"
		],
		description: "We supply and export industrial minerals, ores, metallurgical raw materials, ferrous and non-ferrous scrap to manufacturers, steel mills, foundries, ferroalloy producers, cement plants, refractory manufacturers, and mineral-processing industries worldwide.",
		image: "/assets/images/hero-iron-ore-quarry.jpg",
		imageAlt: "Open-cast iron ore quarry with heavy mining excavator loading haul truck at golden hour",
		primaryCta: "Request a Technical & Commercial Offer",
		secondaryCta: "Explore Our Products",
		secondaryHref: "#products",
		highlightLabel: "Metallurgical Ore Benchmarks",
		metrics: [
			{
				label: "Iron Ore Grade",
				value: "Fe 55–67%+"
			},
			{
				label: "Sampling Standard",
				value: "ISO 3082"
			},
			{
				label: "Parcel Capacity",
				value: "5K–55K MT"
			}
		],
		icon: /* @__PURE__ */ import_jsx_runtime.jsx(Layers, { className: "w-4 h-4" })
	},
	{
		id: "maritime-export",
		indexLabel: "02",
		tabTitle: "Global Maritime Logistics",
		tabSubtitle: "Vessel Charters · 20ft FCL",
		kicker: "Indian Gateway Ports · Worldwide Maritime Delivery",
		headline: "Bulk Vessel Charters & Containerized Export",
		subline: [
			"Handysize & Supramax Parcels",
			"FOB, CFR & CIF Incoterms",
			"SGS / Intertek Verified"
		],
		description: "Direct mine-mouth to port consolidation across Mangalore, Cochin, Chennai, Haldia, and Mundra—supported by independent marine draft surveys, moisture protection, and full negotiable trade documentation.",
		image: "/assets/images/hero-maritime-export-port.jpg",
		imageAlt: "Bulk mineral carrier ship loading industrial ore at maritime export terminal at sunrise",
		primaryCta: "Request Port Freight Quote",
		secondaryCta: "Explore Global Trade",
		secondaryHref: "#global-trade",
		highlightLabel: "Maritime Dispatch Capabilities",
		metrics: [
			{
				label: "Export Reach",
				value: "30+ Nations"
			},
			{
				label: "20ft FCL Payload",
				value: "27.5 MT Max"
			},
			{
				label: "Cargo Insurance",
				value: "110% ICC-A"
			}
		],
		icon: /* @__PURE__ */ import_jsx_runtime.jsx(Ship, { className: "w-4 h-4" })
	},
	{
		id: "high-purity-quartz",
		indexLabel: "03",
		tabTitle: "High-Purity Minerals",
		tabSubtitle: "Quartz · Limestone · Gypsum",
		kicker: "Solar PV · Float Glass · Cement & Ceramics",
		headline: "High-Purity Quartz, Silica & Flux Minerals",
		subline: [
			"SiO₂ up to 99.9%",
			"Low-Iron < 0.02% Fe₂O₃",
			"Custom Particle Sizing"
		],
		description: "Beneficiated high-purity quartz lumps, washed foundry silica sand, high-calcium calcitic limestone, and natural or FGD gypsum engineered for solar ingot, container glass, refractory, and cement operations.",
		image: "/assets/images/mineral-high-purity-quartz.jpg",
		imageAlt: "High-purity white crystalline quartz lumps and processed silica sand yard",
		primaryCta: "Request Mineral Specification Offer",
		secondaryCta: "View Mineral Catalog",
		secondaryHref: "#products",
		highlightLabel: "Chemical Purity Thresholds",
		metrics: [
			{
				label: "Quartz Purity",
				value: "99.9% SiO₂"
			},
			{
				label: "Iron Limit",
				value: "< 0.02% Fe₂O₃"
			},
			{
				label: "Export Packing",
				value: "1.25 MT FIBC"
			}
		],
		icon: /* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-4 h-4" })
	},
	{
		id: "steel-metallurgy",
		indexLabel: "04",
		tabTitle: "Steelworks & Circular Inputs",
		tabSubtitle: "Mill Scale · Scrap · Biomass",
		kicker: "Integrated Steel Plants · Foundries · Clean Boilers",
		headline: "Furnace-Ready Mill Scale, Scrap & Biomass",
		subline: [
			"68–72%+ Total Fe Mill Scale",
			"ISRI Certified Metal Scrap",
			"Clean Agro Biomass Fuel"
		],
		description: "High-yield iron oxide mill scale for clinker and sinter enrichment, 100% radiation-screened HMS 1&2 and non-ferrous scrap, plus high-calorific industrial biomass pellets from our Davanagere production facility.",
		image: "/assets/images/hero-steel-metallurgy.jpg",
		imageAlt: "Integrated steelworks pouring molten steel ladle beneath overhead heavy bridge cranes",
		primaryCta: "Consult Our Metallurgical Desk",
		secondaryCta: "View Quality Protocols",
		secondaryHref: "#quality",
		highlightLabel: "Furnace & Safety Verification",
		metrics: [
			{
				label: "Mill Scale Fe",
				value: "68–72%+"
			},
			{
				label: "Radiation Scan",
				value: "0.00 μSv/h"
			},
			{
				label: "Biomass GCV",
				value: "4,800 kcal"
			}
		],
		icon: /* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "w-4 h-4" })
	}
];
var SLIDE_DURATION_MS = 6500;
var Hero = ({ onOpenRFQ }) => {
	const [activeIndex, setActiveIndex] = import_react.useState(0);
	const [isPaused, setIsPaused] = import_react.useState(false);
	const [isHovered, setIsHovered] = import_react.useState(false);
	const touchStartX = import_react.useRef(null);
	const totalSlides = HERO_SLIDES.length;
	const goToNext = import_react.useCallback(() => {
		setActiveIndex((prev) => (prev + 1) % totalSlides);
	}, [totalSlides]);
	const goToPrev = import_react.useCallback(() => {
		setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
	}, [totalSlides]);
	import_react.useEffect(() => {
		if (isPaused || isHovered) return;
		const timer = window.setInterval(goToNext, SLIDE_DURATION_MS);
		return () => window.clearInterval(timer);
	}, [
		isPaused,
		isHovered,
		goToNext,
		activeIndex
	]);
	const handleKeyDown = (e) => {
		if (e.key === "ArrowRight") goToNext();
		if (e.key === "ArrowLeft") goToPrev();
	};
	const handleTouchStart = (e) => {
		touchStartX.current = e.touches[0].clientX;
	};
	const handleTouchEnd = (e) => {
		if (touchStartX.current === null) return;
		const diff = touchStartX.current - e.changedTouches[0].clientX;
		if (Math.abs(diff) > 48) {
			if (diff > 0) goToNext();
			else goToPrev();
		}
		touchStartX.current = null;
	};
	const currentSlide = HERO_SLIDES[activeIndex];
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "home",
		tabIndex: 0,
		onKeyDown: handleKeyDown,
		onMouseEnter: () => setIsHovered(true),
		onMouseLeave: () => setIsHovered(false),
		onTouchStart: handleTouchStart,
		onTouchEnd: handleTouchEnd,
		"aria-label": "Featured industrial mineral capabilities showcase",
		className: "relative bg-[#052616] text-white overflow-hidden outline-hidden",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative min-h-[600px] sm:min-h-[640px] lg:min-h-[700px] flex flex-col justify-between",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "absolute inset-0 z-0 overflow-hidden bg-[#052616]",
					children: [
						HERO_SLIDES.map((slide, idx) => {
							const isActive = idx === activeIndex;
							return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								"aria-hidden": !isActive,
								className: `absolute inset-0 transition-opacity duration-700 ease-out ${isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"}`,
								children: /* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
									src: slide.image,
									alt: slide.imageAlt,
									fallbackTitle: slide.headline,
									className: `w-full h-full object-cover object-center ${isActive ? "animate-ken-burns" : ""}`
								})
							}, slide.id);
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 z-20 bg-gradient-to-r from-[#041d11]/95 via-[#072e1b]/80 to-[#041d11]/45" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 z-20 bg-gradient-to-t from-[#041d11] via-transparent to-[#041d11]/35" })
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "relative z-30 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 flex-1 flex items-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end w-full",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "lg:col-span-8 space-y-5 animate-fadeIn",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide text-lime-300",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-mono tabular-nums text-white/80",
											children: [
												currentSlide.indexLabel,
												" / 0",
												totalSlides
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "w-8 h-px bg-lime-400/70",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: currentSlide.kicker })
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
									className: "text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.08] max-w-3xl [text-wrap:balance]",
									children: currentSlide.headline
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm sm:text-lg font-semibold text-emerald-100 flex flex-wrap items-center gap-x-2.5 gap-y-1",
									children: currentSlide.subline.map((item, i) => /* @__PURE__ */ import_jsx_runtime.jsxs(import_react.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: item }), i < currentSlide.subline.length - 1 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-lime-400",
										"aria-hidden": "true",
										children: "·"
									})] }, i))
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-emerald-50/85 text-sm sm:text-base leading-relaxed max-w-2xl",
									children: currentSlide.description
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										onClick: onOpenRFQ,
										className: "inline-flex items-center justify-center gap-2.5 bg-lime-400 hover:bg-lime-300 text-[#052616] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl cursor-pointer group whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: currentSlide.primaryCta }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: currentSlide.secondaryHref,
										className: "inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl border border-white/25 transition-all cursor-pointer whitespace-nowrap shrink-0",
										children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: currentSlide.secondaryCta })
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-emerald-100/90 border-t border-white/15 max-w-2xl",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-lime-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Government of India Licensed" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-lime-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "SGS / Intertek / BV Inspection" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-lime-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Vessel, Bulk & Containerized" })]
										})
									]
								})
							]
						}, currentSlide.id), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "lg:col-span-4 flex flex-col justify-end space-y-4",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "bg-[#062415]/80 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 shadow-2xl",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between pb-3 mb-4 border-b border-white/15",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-xs font-semibold text-lime-300 tracking-wide",
											children: currentSlide.highlightLabel
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-emerald-200/80",
											children: currentSlide.icon
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-3.5",
										children: currentSlide.metrics.map((m, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-0.5 lg:pb-2.5 lg:border-b lg:border-white/10 last:border-b-0 last:pb-0",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] sm:text-xs text-emerald-200/80",
												children: m.label
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-sm sm:text-base font-bold font-mono tabular-nums text-white",
												children: m.value
											})]
										}, idx))
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => setIsPaused((p) => !p),
											className: "inline-flex items-center gap-1.5 text-xs font-medium text-emerald-100 hover:text-lime-300 transition-colors cursor-pointer",
											"aria-label": isPaused ? "Resume slideshow" : "Pause slideshow",
											children: [isPaused ? /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isPaused ? "Resume" : "Autoplay" })]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: goToPrev,
												"aria-label": "Previous slide",
												className: "w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })
											}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: goToNext,
												"aria-label": "Next slide",
												className: "w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer",
												children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" })
											})]
										})]
									})
								]
							})
						})]
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "relative z-30 border-t border-white/15 bg-[#041b10]/85 backdrop-blur-md",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10",
							children: HERO_SLIDES.map((slide, idx) => {
								const isActive = idx === activeIndex;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setActiveIndex(idx),
									"aria-current": isActive ? "true" : void 0,
									className: `relative text-left px-3 py-3.5 sm:px-4 sm:py-4 transition-colors cursor-pointer group flex items-center gap-3 ${isActive ? "bg-white/10" : "hover:bg-white/5"}`,
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "absolute top-0 left-0 right-0 h-0.5 bg-white/10 overflow-hidden",
											children: isActive && /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: `h-full bg-lime-400 ${isPaused || isHovered ? "w-full" : "animate-slide-progress"}` }, `${slide.id}-${isPaused || isHovered ? "paused" : "play"}`)
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "hidden sm:block w-14 h-10 rounded-lg overflow-hidden shrink-0 border border-white/20 bg-[#093c23]",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
												src: slide.image,
												alt: slide.tabTitle,
												className: "w-full h-full object-cover"
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-lime-300/90",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: slide.indexLabel }),
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-white/40",
														"aria-hidden": "true",
														children: "·"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "truncate font-sans text-emerald-200/80",
														children: slide.tabSubtitle
													})
												]
											}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: `text-xs sm:text-sm font-bold truncate mt-0.5 transition-colors ${isActive ? "text-white" : "text-emerald-100/70 group-hover:text-white"}`,
												children: slide.tabTitle
											})]
										})
									]
								}, slide.id);
							})
						})
					})
				})
			]
		})
	});
};
// src/components/ValuePillars.tsx
var ValuePillars = () => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "bg-white border-y border-emerald-100/80 py-6 sm:py-8 shadow-2xs",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8",
				children: [
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(Layers, { className: "w-6 h-6 text-emerald-700" }),
						title: "Wide Product Range",
						desc: "From ores to industrial minerals"
					},
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-6 h-6 text-emerald-700" }),
						title: "Quality Assured",
						desc: "As per international standards"
					},
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(Earth, { className: "w-6 h-6 text-emerald-700" }),
						title: "Global Supply",
						desc: "Bulk, containerized & vessel quantities"
					},
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(Handshake, { className: "w-6 h-6 text-emerald-700" }),
						title: "Reliable Partner",
						desc: "Long-term business relationships"
					}
				].map((item, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-4 p-3 rounded-2xl transition-all hover:bg-emerald-50/60",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "w-12 h-12 rounded-full bg-emerald-100/70 flex items-center justify-center shrink-0 border border-emerald-200",
						children: item.icon
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-base font-bold text-slate-900 leading-tight",
						children: item.title
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-slate-500 mt-0.5",
						children: item.desc
					})] })]
				}, idx))
			})
		})
	});
};
// src/components/AboutSection.tsx
var AboutSection = () => {
	const [showFullDetails, setShowFullDetails] = import_react.useState(false);
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "about",
		className: "py-16 sm:py-24 bg-[#f8faf8] relative overflow-hidden",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-6 space-y-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ABOUT US" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-6 h-0.5 bg-[#84cc16] rounded-full" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight leading-tight",
							children: "Global Supply of Industrial Minerals & Raw Materials"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-slate-700 text-sm sm:text-base leading-relaxed",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-slate-900 font-bold",
									children: COMPANY_INFO.name
								}),
								" is a Government of India–licensed manufacturer and trader established in ",
								COMPANY_INFO.yearEstablished,
								", serving domestic and global markets with industrial raw materials, minerals, metals, and scrap."
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-slate-600 text-sm sm:text-base leading-relaxed",
							children: [
								"Our sourcing network enables us to offer materials in ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-[#093c23] font-semibold",
									children: "bulk, containerized, and vessel quantities"
								}),
								", subject to availability and buyer specifications. All materials can be supplied against ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-slate-900 font-semibold",
									children: "buyer-approved specifications, inspection requirements, and applicable international trade standards"
								}),
								"."
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3 text-xs",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-slate-400 font-semibold block uppercase text-[10px]",
										children: "Nature of Business"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-bold text-slate-800",
										children: "Manufacture & Trading"
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-slate-400 font-semibold block uppercase text-[10px]",
										children: "GST Number"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-bold text-emerald-800 font-mono",
										children: COMPANY_INFO.gst
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-slate-400 font-semibold block uppercase text-[10px]",
										children: "Year Established"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-bold text-slate-800",
										children: [COMPANY_INFO.yearEstablished, " (Active Export)"]
									})] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-slate-400 font-semibold block uppercase text-[10px]",
										children: "Global Web Portal"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
										href: `https://${COMPANY_INFO.website}`,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "font-bold text-emerald-700 hover:underline inline-flex items-center gap-1",
										children: [COMPANY_INFO.website, /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "w-3 h-3" })]
									})] })
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-xs text-slate-600",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-semibold text-slate-700",
										children: "Brands & Divisions:"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md font-medium text-[11px]",
										children: "Iron Ore & Ores"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md font-medium text-[11px]",
										children: "Biomass Fuel"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md font-medium text-[11px]",
										children: "Spices Export"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "bg-emerald-50 text-emerald-900 px-2 py-0.5 rounded-md font-medium text-[11px]",
										children: "FMCG Products"
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "pt-2",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: () => setShowFullDetails(!showFullDetails),
								className: "inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white font-bold text-sm px-6 py-3 rounded-full transition-all shadow-sm hover:shadow-md cursor-pointer group",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: showFullDetails ? "Hide Detailed Profile" : "Learn More About Us" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 text-lime-400 group-hover:translate-x-1 transition-transform" })]
							})
						}),
						showFullDetails && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "bg-white rounded-2xl p-6 border border-emerald-200 shadow-sm space-y-4 animate-fadeIn text-xs text-slate-600",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
									className: "font-bold text-slate-900 text-sm",
									children: "Rich-Mount Operational Footprint"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "With primary administrative headquarters in Alleppey, Kerala and heavy biomass manufacturing facilities in Davanagere, Karnataka, Rich-Mount operates integrated logistics connecting mining concessions in Karnataka, Odisha, and Rajasthan directly to major maritime gateway ports including Mangalore, Cochin, Chennai, Haldia, and Mundra." }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "p-3 bg-emerald-50/50 rounded-xl border border-emerald-100",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-bold text-[#093c23] block text-xs",
											children: "Registered Head Office"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-slate-600 text-[11px]",
											children: "Alleppey, Kerala, India"
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "p-3 bg-emerald-50/50 rounded-xl border border-emerald-100",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-bold text-[#093c23] block text-xs",
											children: "Biomass Production Facility"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-slate-600 text-[11px]",
											children: "Davanagere, Karnataka, India"
										})]
									})]
								})
							]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "lg:col-span-6 relative",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
								src: "/assets/images/hero-maritime-export-port.jpg",
								alt: "Bulk mineral vessel cargo loading at maritime seaport terminal",
								fallbackTitle: "Rich-Mount Maritime Export Operations",
								className: "w-full h-[400px] sm:h-[460px] object-cover"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#093c23]/80 via-black/30 to-transparent" }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "absolute top-6 left-6 right-6 sm:max-w-md bg-[#093c23]/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-emerald-500/30 text-white shadow-xl",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-4xl sm:text-5xl font-serif text-lime-400 leading-none block mb-1",
										children: "“"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
										className: "text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white",
										children: [
											"Trusted Materials ",
											/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
											"for a Stronger, ",
											/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-lime-300",
												children: "Sustainable World."
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "w-12 h-1 bg-lime-400 rounded-full mt-4" })
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-xs p-3.5 rounded-xl border border-white/10 flex items-center justify-between text-white text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-4 h-4 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-semibold",
										children: "Vessel Charter & Container Loading"
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-emerald-300 font-mono text-[11px]",
									children: "FOB / CFR / CIF Incoterms"
								})]
							})
						]
					})
				})]
			})
		})
	});
};
// src/components/IndustriesSection.tsx
var IndustriesSection = () => {
	const [selectedIndustry, setSelectedIndustry] = import_react.useState(null);
	const industries = [
		{
			id: 0,
			name: "Steel Mills",
			icon: /* @__PURE__ */ import_jsx_runtime.jsx(Factory, { className: "w-7 h-7 text-emerald-800" }),
			tagline: "Integrated steel plants, mini steel mills, EAF/IF, blast furnaces, DRI sponge iron, sinter & pellet plants",
			materials: [
				"Iron Ore Lumps & Fines",
				"DRI Pellets",
				"Manganese Ore",
				"Limestone Flux",
				"Mill Scale"
			]
		},
		{
			id: 1,
			name: "Foundries",
			icon: /* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "w-7 h-7 text-emerald-800" }),
			tagline: "Iron & steel foundries, non-ferrous casting, moulding sands, desulfurization fluxes",
			materials: [
				"Quartz Foundry Sand",
				"High-grade Manganese",
				"Cast Iron Scrap",
				"Lime Flux"
			]
		},
		{
			id: 2,
			name: "Ferroalloy Producers",
			icon: /* @__PURE__ */ import_jsx_runtime.jsx(Layers, { className: "w-7 h-7 text-emerald-800" }),
			tagline: "High-Carbon Ferro Manganese (HC FeMn), Silico Manganese (SiMn), Charge Chrome & Ferro-Silicon",
			materials: [
				"Manganese Ore (High Mn/Fe)",
				"Quartzite Lumps",
				"Chrome Ore",
				"Mill Scale"
			]
		},
		{
			id: 3,
			name: "Cement Plants",
			icon: /* @__PURE__ */ import_jsx_runtime.jsx(Building, { className: "w-7 h-7 text-emerald-800" }),
			tagline: "Raw meal iron corrector, clinker flux, cement retarders, and kiln alternative fuels",
			materials: [
				"Limestone (High CaO)",
				"Mill Scale (68%+ Total Fe)",
				"Gypsum (FGD/Natural)",
				"Biomass Fuel"
			]
		},
		{
			id: 4,
			name: "Refractory Manufacturers",
			icon: /* @__PURE__ */ import_jsx_runtime.jsx(Grid3x3, { className: "w-7 h-7 text-emerald-800" }),
			tagline: "High-alumina & silica bricks, magnesite-chrome refractories, monolithic castables",
			materials: [
				"High-Purity Quartz",
				"Refractory Chrome Ore",
				"Industrial Silica",
				"Calcined Minerals"
			]
		},
		{
			id: 5,
			name: "Mineral Processing Industries",
			icon: /* @__PURE__ */ import_jsx_runtime.jsx(Cog, { className: "w-7 h-7 text-emerald-800" }),
			tagline: "Beneficiation plants, micronizing facilities, synthetic pigments, and chemical processors",
			materials: [
				"Quartz Powder & Silica",
				"Manganese Concentrate",
				"Sea Shell Calcium",
				"Biochar"
			]
		},
		{
			id: 6,
			name: "Manufacturing Companies",
			icon: /* @__PURE__ */ import_jsx_runtime.jsx(Warehouse, { className: "w-7 h-7 text-emerald-800" }),
			tagline: "Glass container manufacturing, ceramics, solar PV ingot crucibles, paints, and biomass boilers",
			materials: [
				"Low-Iron Quartz Glass Grade",
				"Biomass Pellets & Briquettes",
				"FMCG & Agro Commodities"
			]
		}
	];
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "py-16 sm:py-20 bg-white border-t border-slate-100",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center max-w-3xl mx-auto mb-12",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-6 h-0.5 bg-[#84cc16] rounded-full" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "KEY INDUSTRIES WE SERVE" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-6 h-0.5 bg-[#84cc16] rounded-full" })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight",
							children: "Engineered Sourcing for Heavy Manufacturing"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-slate-600 text-sm sm:text-base mt-2",
							children: "Tailoring chemical purity, physical sizing, and delivery schedules to the exact operational needs of industrial consumers worldwide."
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4",
					children: industries.map((ind) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						onClick: () => setSelectedIndustry(selectedIndustry === ind.id ? null : ind.id),
						className: `p-4 rounded-2xl flex flex-col items-center text-center transition-all duration-200 cursor-pointer border ${selectedIndustry === ind.id ? "bg-emerald-800 text-white shadow-md border-emerald-900 scale-105" : "bg-[#edf7f0] hover:bg-[#e2f1e6] text-slate-800 border-emerald-100 hover:shadow-xs"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-colors ${selectedIndustry === ind.id ? "bg-emerald-900/60" : "bg-white shadow-2xs"}`,
							children: import_react.cloneElement(ind.icon, { className: `w-7 h-7 ${selectedIndustry === ind.id ? "text-lime-300" : "text-emerald-800"}` })
						}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: `text-xs sm:text-sm font-bold leading-snug ${selectedIndustry === ind.id ? "text-white" : "text-slate-900"}`,
							children: ind.name
						})]
					}, ind.id))
				}),
				selectedIndustry !== null && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-200 animate-fadeIn",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col md:flex-row md:items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[10px] font-bold uppercase tracking-wider text-emerald-800",
								children: "Industrial Supply Profile"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
								className: "text-xl font-bold text-[#093c23]",
								children: industries[selectedIndustry].name
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-slate-600 mt-1 max-w-2xl",
								children: industries[selectedIndustry].tagline
							})
						] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex flex-wrap gap-2",
							children: industries[selectedIndustry].materials.map((mat, i) => /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "bg-white text-[#093c23] border border-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-2xs",
								children: mat
							}, i))
						})]
					})
				})
			]
		})
	});
};
// src/components/ProductsSection.tsx
var ProductsSection = ({ products, onSelectProduct, onOpenRFQForProduct, activeCategoryFilter, setActiveCategoryFilter }) => {
	const [searchQuery, setSearchQuery] = import_react.useState("");
	const categories = [
		{
			id: "all",
			label: "All Products"
		},
		{
			id: "ores",
			label: "Ores & Metallurgical"
		},
		{
			id: "minerals",
			label: "Industrial Minerals"
		},
		{
			id: "scrap",
			label: "Mill Scale & Scrap"
		},
		{
			id: "allied",
			label: "Biomass & Allied Supplies"
		}
	];
	const filteredProducts = products.filter((item) => {
		const matchesCategory = activeCategoryFilter === "all" || item.category === activeCategoryFilter;
		const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) || item.suppliedItems.some((sub) => sub.toLowerCase().includes(searchQuery.toLowerCase())) || item.specs.some((s) => s.parameter.toLowerCase().includes(searchQuery.toLowerCase()) || s.requirement.toLowerCase().includes(searchQuery.toLowerCase()));
		return matchesCategory && matchesSearch;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "products",
		className: "py-16 sm:py-24 bg-white relative",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "OUR PRODUCTS" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-6 h-0.5 bg-[#84cc16] rounded-full" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight",
							children: "A Complete Range of Industrial Minerals"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-slate-600 text-sm sm:text-base mt-1 max-w-2xl",
							children: "Sourced according to the technical requirements of the end-use industry against buyer-approved chemical and physical specifications."
						})
					] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						onClick: () => {
							setActiveCategoryFilter("all");
							setSearchQuery("");
						},
						className: "inline-flex items-center gap-1.5 text-sm font-bold text-[#093c23] hover:text-[#15803d] transition-colors shrink-0 group cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "View All Products" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" })]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-100",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 no-scrollbar",
						children: categories.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: () => setActiveCategoryFilter(cat.id),
							className: `px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${activeCategoryFilter === cat.id ? "bg-[#093c23] text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"}`,
							children: cat.label
						}, cat.id))
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative w-full sm:w-72",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							placeholder: "Search mineral, Fe %, SiO₂...",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8",
					children: filteredProducts.map((product) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "group bg-white rounded-2xl border border-slate-200/90 hover:border-emerald-300 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							onClick: () => onSelectProduct(product),
							className: "relative aspect-4/3 overflow-hidden bg-[#093c23] cursor-pointer",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
									src: product.image,
									alt: product.name,
									fallbackTitle: product.name,
									className: `w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${product.id === "fmcg-others" ? "object-right" : "object-center"}`
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#052616]/80 via-[#052616]/15 to-transparent" }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-semibold text-white",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-lime-300 tracking-wide",
										children: product.badge || "Industrial Supply"
									}), product.standardOrigin && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-emerald-100/90 truncate max-w-[60%] text-right",
										children: product.standardOrigin.split(",")[0]
									})]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									onClick: () => onSelectProduct(product),
									className: "text-xl font-bold text-slate-900 group-hover:text-[#093c23] transition-colors leading-snug cursor-pointer",
									children: product.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500 font-medium mt-1 line-clamp-2 leading-relaxed",
									children: product.tagline
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-4 pt-3 border-t border-slate-100 space-y-1.5",
									children: product.specs.slice(0, 2).map((spec, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between text-xs gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-slate-500 font-medium shrink-0",
											children: [spec.parameter, ":"]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-bold text-slate-800 font-mono tabular-nums text-[11px] text-right truncate max-w-[190px]",
											children: spec.requirement
										})]
									}, i))
								})
							] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-3 border-t border-slate-100 flex items-center justify-between",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									onClick: () => onSelectProduct(product),
									className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#093c23] hover:text-[#15803d] transition-colors group/link cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "View Details" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5 text-emerald-600 group-hover/link:translate-x-1 transition-transform" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									onClick: () => onOpenRFQForProduct(product.name),
									className: "text-xs font-semibold text-emerald-700 hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-full transition-colors cursor-pointer",
									children: "Request Quote"
								})]
							})]
						})]
					}, product.id))
				}),
				filteredProducts.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-slate-500 text-sm",
						children: [
							"No mineral products found matching \"",
							searchQuery,
							"\"."
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: () => {
							setSearchQuery("");
							setActiveCategoryFilter("all");
						},
						className: "mt-3 text-xs font-bold text-emerald-700 underline",
						children: "Reset Filters"
					})]
				})
			]
		})
	});
};
// src/components/ProductDetailModal.tsx
var ProductDetailModal = ({ product, onClose, onOpenRFQForProduct }) => {
	if (!product) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-slate-100",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "bg-gradient-to-r from-[#093c23] to-[#125c38] text-white p-6 sm:p-8 flex items-start justify-between relative",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1 pr-8",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 flex-wrap",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "bg-lime-400 text-[#093c23] text-xs font-black uppercase px-2.5 py-0.5 rounded-full",
									children: product.badge || "Verified Supply"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-emerald-200 text-xs uppercase tracking-wider font-semibold",
									children: ["Category: ", product.category.toUpperCase()]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-2xl sm:text-3xl font-extrabold text-white",
								children: product.name
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-emerald-100/90 text-sm font-medium",
								children: product.tagline
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: onClose,
						className: "rounded-full p-2 text-emerald-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer",
						"aria-label": "Close modal",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-6 h-6" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "overflow-y-auto p-6 sm:p-8 space-y-8 divide-y divide-slate-100",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 md:grid-cols-12 gap-6 items-center",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "md:col-span-4 rounded-2xl overflow-hidden shadow-md aspect-4/3 sm:aspect-square bg-[#093c23]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
									src: product.image,
									alt: product.name,
									fallbackTitle: product.name,
									className: "w-full h-full object-cover"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "md:col-span-8 space-y-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
										className: "text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Tag, { className: "w-3.5 h-3.5" }), "Products & Grades We Supply"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "flex flex-wrap gap-1.5",
										children: product.suppliedItems.map((item, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "inline-flex items-center gap-1 bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs px-2.5 py-1 rounded-lg font-medium",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3 text-emerald-600" }), item]
										}, i))
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "bg-slate-50 p-2.5 rounded-xl border border-slate-200/70",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[10px] text-slate-400 block font-bold uppercase",
													children: "Standard Origin"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-xs font-semibold text-slate-800",
													children: product.standardOrigin || "India / Approved Origins"
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "bg-slate-50 p-2.5 rounded-xl border border-slate-200/70",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[10px] text-slate-400 block font-bold uppercase",
													children: "Min Order Quantity"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-xs font-semibold text-slate-800",
													children: product.minOrder || "Container / Bulk Vessel"
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "bg-slate-50 p-2.5 rounded-xl border border-slate-200/70 col-span-2 sm:col-span-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[10px] text-slate-400 block font-bold uppercase",
													children: "Packing Format"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-xs font-semibold text-slate-800",
													children: product.packingOptions?.[0] || "Bulk / Jumbo Bags"
												})]
											})
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-6 space-y-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-lg font-bold text-slate-900",
									children: "Key Technical Specifications"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500",
									children: "Supplied strictly against buyer-approved chemical, physical, and size parameters."
								})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200",
									children: "Lab Tested (XRF / Wet Chemical)"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
									className: "w-full text-left text-xs sm:text-sm",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", {
										className: "bg-[#093c23] text-white uppercase text-[11px] tracking-wider font-semibold",
										children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											className: "py-3 px-4 sm:px-6 w-1/3",
											children: "Parameter"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("th", {
											className: "py-3 px-4 sm:px-6",
											children: "Buyer Evaluation / Typical Requirement"
										})] })
									}), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
										className: "divide-y divide-slate-100 bg-white",
										children: product.specs.map((spec, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
											className: idx % 2 === 0 ? "bg-white" : "bg-slate-50/70 hover:bg-emerald-50/40",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("td", {
												className: "py-2.5 px-4 sm:px-6 font-bold text-slate-900 whitespace-nowrap",
												children: spec.parameter
											}), /* @__PURE__ */ import_jsx_runtime.jsx("td", {
												className: "py-2.5 px-4 sm:px-6 text-slate-700 font-medium",
												children: spec.requirement
											})]
										}, idx))
									})]
								})
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-6 space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-base font-bold text-slate-900",
								children: "Target Industrial Applications"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
								children: product.applications.map((app, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: app })]
								}, i))
							})]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "bg-slate-50 border-t border-slate-200 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs text-slate-500 text-center sm:text-left",
						children: [
							"Third-party inspection by ",
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "SGS / Intertek / Bureau Veritas" }),
							" can be arranged upon request."
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 w-full sm:w-auto",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
							href: `https://wa.me/918105233700?text=${encodeURIComponent(`Hello Rich-Mount, I would like to request technical specifications and quotation for ${product.name}.`)}`,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-600 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full transition-colors",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "WhatsApp Inquiry" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							onClick: () => {
								onClose();
								onOpenRFQForProduct(product.name);
							},
							className: "flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Request Technical Offer" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 text-lime-400" })]
						})]
					})]
				})
			]
		})
	});
};
// src/components/StatsBanner.tsx
var StatsBanner = ({ onOpenRFQ }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "bg-[#093c23] text-white relative overflow-hidden py-12 sm:py-16",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-emerald-800/60",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-10 h-10 rounded-full bg-emerald-800/80 flex items-center justify-center mb-2 text-lime-400",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Globe, { className: "w-5 h-5" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs text-emerald-200 font-medium",
									children: "Global Reach"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-2xl sm:text-3xl font-extrabold text-white font-mono mt-0.5",
									children: "30+"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-emerald-300/80",
									children: "Countries Served"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-10 h-10 rounded-full bg-emerald-800/80 flex items-center justify-center mb-2 text-lime-400",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Truck, { className: "w-5 h-5" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs text-emerald-200 font-medium",
									children: "Flexible Supply"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-sm sm:text-base font-bold text-white mt-1 leading-snug",
									children: "Bulk, Containerized"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-emerald-300/80",
									children: "& Vessel Quantities"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-10 h-10 rounded-full bg-emerald-800/80 flex items-center justify-center mb-2 text-lime-400",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-5 h-5" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs text-emerald-200 font-medium",
									children: "Quality Focus"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-2xl sm:text-3xl font-extrabold text-lime-300 font-mono mt-0.5",
									children: "100%"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-emerald-300/80",
									children: "Compliance Driven"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-4 sm:pt-0 sm:px-4 text-center sm:text-left flex flex-col items-center sm:items-start",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-10 h-10 rounded-full bg-emerald-800/80 flex items-center justify-center mb-2 text-lime-400",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Users, { className: "w-5 h-5" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs text-emerald-200 font-medium",
									children: "Trusted Partner"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-sm sm:text-base font-bold text-white mt-1 leading-snug",
									children: "Long-term"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-emerald-300/80",
									children: "Business Relationships"
								})
							]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-4 bg-[#dcfce7] text-[#093c23] p-6 sm:p-7 rounded-3xl border border-emerald-300 shadow-xl flex flex-col justify-between space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-[11px] font-extrabold uppercase tracking-wider text-[#15803d] flex items-center gap-1.5 mb-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2 h-2 rounded-full bg-[#15803d]" }), "LET'S WORK TOGETHER"]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
						className: "text-2xl font-extrabold text-[#093c23] leading-tight",
						children: [
							"Reliable Supply. ",
							/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[#15803d]",
								children: "Sustainable Growth."
							})
						]
					})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						onClick: onOpenRFQ,
						className: "w-full inline-flex items-center justify-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white font-bold text-sm px-5 py-3 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer group",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Request a Quote" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 text-lime-400 group-hover:translate-x-1 transition-transform" })]
					}) })]
				})]
			})
		})]
	});
};
// src/components/QualitySection.tsx
var QualitySection = () => {
	const [activeTab, setActiveTab] = import_react.useState("flow");
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "quality",
		className: "py-16 sm:py-24 bg-white relative",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center max-w-3xl mx-auto mb-10",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "QUALITY ASSURANCE & TECHNICAL VERIFICATION" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight",
							children: "Pre-Shipment Quality Control & Trade Documentation"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-slate-600 text-sm sm:text-base mt-2",
							children: "Every shipment undergoes systematic testing, third-party inspection (SGS, Intertek, Bureau Veritas), and comprehensive compliance documentation before vessel dispatch."
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex justify-center mb-10",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "inline-flex bg-slate-100 p-1.5 rounded-full border border-slate-200",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: () => setActiveTab("flow"),
								className: `px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${activeTab === "flow" ? "bg-[#093c23] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
								children: "10-Step Pre-Shipment QC Process"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: () => setActiveTab("testing"),
								className: `px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${activeTab === "testing" ? "bg-[#093c23] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
								children: "Laboratory & Testing Scope"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: () => setActiveTab("docs"),
								className: `px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${activeTab === "docs" ? "bg-[#093c23] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
								children: "Export Documentation (15+ Dossiers)"
							})
						]
					})
				}),
				activeTab === "flow" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-8 animate-fadeIn",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4",
						children: PRE_SHIPMENT_STEPS.map((item, index) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "bg-[#f8faf8] hover:bg-emerald-50/70 p-5 rounded-2xl border border-slate-200/80 transition-all hover:border-emerald-300 relative group",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between mb-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-2xl font-black font-mono text-emerald-800/30 group-hover:text-emerald-700 transition-colors",
										children: item.step
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2 h-2 rounded-full bg-lime-500" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-bold text-[#093c23] mb-1.5 leading-snug",
									children: item.title
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500 leading-relaxed",
									children: item.desc
								})
							]
						}, index))
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-5 h-5 text-emerald-700 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-slate-700",
								children: [
									"Inspections conducted strictly against ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "ISO 3082, ASTM & ISRI" }),
									" global standards with independent draft survey and surveyor seal verification."
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-bold text-[#093c23] whitespace-nowrap",
							children: "Zero Compromise on Contract Purity"
						})]
					})]
				}),
				activeTab === "testing" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "bg-[#f8faf8] rounded-3xl border border-emerald-200 overflow-hidden flex flex-col",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative h-44 bg-[#093c23] overflow-hidden",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
									src: "/assets/images/product-chrome-ore.jpg",
									alt: "Graded chromite and metallurgical ore stockpiles ready for ISO 3082 sampling",
									fallbackTitle: "Minerals & Ores Laboratory Testing",
									className: "w-full h-full object-cover"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/30 to-transparent" }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-lime-300 shrink-0",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Microscope, { className: "w-5 h-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-base sm:text-lg font-bold text-white leading-tight",
										children: "Minerals & Ores Laboratory Testing"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-emerald-100/90",
										children: "XRF spectrometry, gravimetric & wet chemical analysis"
									})] })]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "p-6 sm:p-7 space-y-4",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "space-y-2.5",
								children: [
									{
										param: "Chemical Composition",
										desc: "XRF & wet titration analysis for Fe, SiO₂, Al₂O₃, Mn, CaCO₃, CaO, MgO, etc."
									},
									{
										param: "Free Moisture (H₂O)",
										desc: "Dry-basis oven determination at 105°C to avoid transporting excess moisture cargo."
									},
									{
										param: "Loss on Ignition (LOI)",
										desc: "Thermal mass reduction analysis at 1000°C for volatiles and carbonate dissociation."
									},
									{
										param: "Particle-Size Distribution",
										desc: "Screen sieve testing for lump, fines, oversize and undersize control compliance."
									},
									{
										param: "Bulk Density & Angle of Repose",
										desc: "Maritime stowage factor calculations for safe vessel stability in bulk holds."
									},
									{
										param: "Major & Minor Trace Elements",
										desc: "ICP-MS detection for phosphorus, sulfur, alkalis, titanium, and heavy metals."
									},
									{
										param: "Foreign Matter & Sieve Residue",
										desc: "Magnetic separation and physical impurity screening protocols."
									}
								].map((t, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "bg-white p-3 rounded-xl border border-slate-200/80 flex items-start gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs font-bold text-slate-900",
										children: [t.param, ": "]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs text-slate-600",
										children: t.desc
									})] })]
								}, idx))
							})
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "bg-[#f8faf8] rounded-3xl border border-emerald-200 overflow-hidden flex flex-col",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative h-44 bg-[#093c23] overflow-hidden",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
									src: "/assets/images/product-metal-scrap-yard.jpg",
									alt: "Sorted ferrous HMS, copper millberry, and aluminum scrap bays prepared for radiation screening",
									fallbackTitle: "Metal Scrap Verification Protocols",
									className: "w-full h-full object-cover"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/30 to-transparent" }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-lime-300 shrink-0",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Scale, { className: "w-5 h-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-base sm:text-lg font-bold text-white leading-tight",
										children: "Metal Scrap Verification Protocols"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-emerald-100/90",
										children: "ISRI standards, radiation screening & zero-hazard guarantee"
									})] })]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "p-6 sm:p-7 space-y-4",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "space-y-2.5",
								children: [
									{
										param: "Chemical Composition & Metallics",
										desc: "Optical emission spectrometry for ferrous and alloy chemistry verification."
									},
									{
										param: "Visual & Grade Verification",
										desc: "Screening to ensure HMS 1/2, ISRI 211, or clean aluminium/copper conformity."
									},
									{
										param: "Size & Weight Profile",
										desc: "Dimensions compliant with furnace charging door constraints (max 1.5m x 0.5m)."
									},
									{
										param: "Foreign Material & Slag",
										desc: "Zero non-metallic slag inclusions, concrete residue, or dirt."
									},
									{
										param: "Non-Metallic Contamination",
										desc: "Separation of plastics, rubber, dirt, and combustible residues."
									},
									{
										param: "Moisture & Hydrocarbons",
										desc: "Strict absence of explosive trapped fluids, sealed cylinders, or free oil."
									},
									{
										param: "Radiation Screening",
										desc: "100% dosimeter portal scan and handheld gamma inspection (Certificate of 0.00 μSv/h)."
									}
								].map((t, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "bg-white p-3 rounded-xl border border-slate-200/80 flex items-start gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs font-bold text-slate-900",
										children: [t.param, ": "]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs text-slate-600",
										children: t.desc
									})] })]
								}, idx))
							})
						})]
					})]
				}),
				activeTab === "docs" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn",
					children: QUALITY_DOCS_LIST.map((doc) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "bg-[#f8faf8] hover:bg-emerald-50/80 p-4 rounded-2xl border border-slate-200/90 transition-all space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(FileText, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("h4", {
								className: "text-xs sm:text-sm font-bold text-slate-900 leading-snug",
								children: doc.title
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-slate-500 pl-6 leading-relaxed",
							children: doc.desc
						})]
					}, doc.id))
				})
			]
		})
	});
};
// src/components/ExportMatrixSection.tsx
var ORIGIN_HUB = {
	x: 682,
	y: 256,
	label: "India Gateway Ports",
	ports: "Mangalore · Cochin · Chennai · Haldia · Mundra"
};
var TRADE_CORRIDORS = [
	{
		id: "east-asia",
		region: "East Asia",
		ports: "Qingdao, Shanghai, Busan",
		originPorts: "Haldia, Paradip, Mangalore",
		transitDays: "14–18 Days",
		commodities: "Iron Ore Lumps & Fines, Manganese Ore, Chromite Concentrates",
		vesselModes: "Supramax (50,000+ MT) & 20ft FCL",
		incoterms: "FOB · CFR · CIF",
		destX: 834,
		destY: 186,
		ctrlX: 778,
		ctrlY: 295
	},
	{
		id: "middle-east",
		region: "Middle East & GCC",
		ports: "Jebel Ali, Sohar, Dammam",
		originPorts: "Mundra, Mangalore, Cochin",
		transitDays: "5–7 Days",
		commodities: "High-Purity Quartz, Calcitic Limestone, Natural & FGD Gypsum",
		vesselModes: "Handysize Bulk & 20ft Heavy-Duty FCL",
		incoterms: "FOB · CFR · CIF",
		destX: 604,
		destY: 224,
		ctrlX: 642,
		ctrlY: 224
	},
	{
		id: "south-asia",
		region: "South Asia",
		ports: "Chittagong, Colombo, Mongla",
		originPorts: "Haldia, Chennai, Tuticorin",
		transitDays: "4–6 Days",
		commodities: "Steel Mill Scale (68–72% Fe), Limestone Flux, Biomass Briquettes",
		vesselModes: "Coastal Bulk Carrier & 20ft FCL",
		incoterms: "CFR · CIF · FOB",
		destX: 730,
		destY: 244,
		ctrlX: 708,
		ctrlY: 274
	},
	{
		id: "southeast-asia",
		region: "Southeast Asia",
		ports: "Singapore, Port Klang, Haiphong",
		originPorts: "Chennai, Cochin, Visakhapatnam",
		transitDays: "6–9 Days",
		commodities: "Industrial Silica Sand, Ferroalloy Ores, Metal Scrap, Spices",
		vesselModes: "20ft FCL Containerized & Breakbulk",
		incoterms: "FOB · CIF · CFR",
		destX: 780,
		destY: 294,
		ctrlX: 736,
		ctrlY: 298
	},
	{
		id: "europe",
		region: "Europe & Mediterranean",
		ports: "Rotterdam, Antwerp, Genoa",
		originPorts: "Mundra, Cochin, Nhava Sheva",
		transitDays: "21–26 Days",
		commodities: "Solar-Grade Quartz, Low-Iron Silica, Chrome Ore, Malabar Spices",
		vesselModes: "20ft Lined FCL & 1.25 MT Jumbo FIBC",
		incoterms: "CIF · CFR · FOB",
		destX: 486,
		destY: 132,
		ctrlX: 548,
		ctrlY: 238
	},
	{
		id: "africa",
		region: "East & Southern Africa",
		ports: "Mombasa, Dar es Salaam, Durban",
		originPorts: "Mundra, Mangalore, Cochin",
		transitDays: "10–15 Days",
		commodities: "Gypsum, Limestone Flux, Mill Scale, Industrial Minerals",
		vesselModes: "Handysize Bulk & Containerized FCL",
		incoterms: "CIF · CFR",
		destX: 556,
		destY: 344,
		ctrlX: 625,
		ctrlY: 325
	}
];
var INCOTERMS_COMPARISON = [
	{
		code: "FOB",
		name: "Free On Board",
		summary: "Rich-Mount handles mine haulage, lab assay, Indian customs, and vessel loading.",
		sellerSteps: 3
	},
	{
		code: "CFR",
		name: "Cost & Freight",
		summary: "Includes ocean charter freight paid to your named destination port.",
		sellerSteps: 4
	},
	{
		code: "CIF",
		name: "Cost, Insurance & Freight",
		summary: "End-to-end freight plus Institute Cargo Clauses (A) marine insurance at 110% value.",
		sellerSteps: 5
	}
];
var INCOTERM_STAGES = [
	"Mine Haulage",
	"Export Customs",
	"Vessel Loading & Survey",
	"Ocean Freight",
	"Marine Insurance (110%)"
];
var EXECUTION_PIPELINE = [
	{
		step: "01",
		title: "Mine-Mouth Consolidation",
		desc: "Direct sourcing from Karnataka, Odisha, Rajasthan & Davanagere processing hubs.",
		icon: /* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "w-4 h-4" })
	},
	{
		step: "02",
		title: "ISO 3082 Assay & Inspection",
		desc: "Independent XRF testing, moisture verification & SGS / Intertek / BV survey.",
		icon: /* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "w-4 h-4" })
	},
	{
		step: "03",
		title: "Gateway Port Loading",
		desc: "High-speed bulk conveyor loading or 27.5 MT heavy-duty 20ft FCL stuffing.",
		icon: /* @__PURE__ */ import_jsx_runtime.jsx(Package, { className: "w-4 h-4" })
	},
	{
		step: "04",
		title: "Ocean Transit & Clean B/L",
		desc: "Negotiable Bill of Lading, COA, CoO & live maritime laycan tracking worldwide.",
		icon: /* @__PURE__ */ import_jsx_runtime.jsx(FileCheck2, { className: "w-4 h-4" })
	}
];
var ExportMatrixSection = ({ onOpenRFQ }) => {
	const [activeCorridorId, setActiveCorridorId] = import_react.useState("east-asia");
	const activeCorridor = TRADE_CORRIDORS.find((c) => c.id === activeCorridorId) || TRADE_CORRIDORS[0];
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "global-trade",
		className: "py-16 sm:py-24 bg-[#f4f8f5] relative overflow-hidden",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col lg:flex-row lg:items-end justify-between gap-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "max-w-3xl",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Anchor, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "GLOBAL MARITIME TRADE & EXPORT LOGISTICS" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight leading-tight",
								children: "Worldwide Maritime Corridors & Trade Execution"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-slate-600 text-sm sm:text-base mt-2 leading-relaxed",
								children: "Connecting Indian mineral belts and processing plants directly to steel mills, glassworks, and cement ports across 30+ countries via bulk vessel charters and heavy-duty containerized shipping."
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-6 text-xs sm:text-sm border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-200",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "block text-2xl font-extrabold font-mono tabular-nums text-[#093c23]",
								children: "5"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-slate-500 text-xs",
								children: "Indian Gateway Ports"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-px h-9 bg-slate-200",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "block text-2xl font-extrabold font-mono tabular-nums text-[#093c23]",
								children: "30+"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-slate-500 text-xs",
								children: "Buyer Countries"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-px h-9 bg-slate-200",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "block text-2xl font-extrabold font-mono tabular-nums text-[#15803d]",
								children: "55K MT"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-slate-500 text-xs",
								children: "Max Single Parcel"
							})] })
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "bg-[#052616] text-white rounded-3xl border border-emerald-900/70 shadow-xl overflow-hidden",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "px-5 py-4 sm:px-7 border-b border-white/10 flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-[#041d11]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Compass, { className: "w-5 h-5 text-lime-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-sm sm:text-base font-bold text-white leading-tight",
								children: "Active Maritime Export Corridors"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-emerald-200/75",
								children: "Select a destination region or port pin to inspect transit time, vessel mode, and commodities"
							})] })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0 no-scrollbar",
							children: TRADE_CORRIDORS.map((corridor) => {
								const isSelected = corridor.id === activeCorridorId;
								return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setActiveCorridorId(corridor.id),
									className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${isSelected ? "bg-lime-400 text-[#052616] shadow-xs" : "bg-white/5 text-emerald-100 hover:bg-white/15"}`,
									children: corridor.region
								}, corridor.id);
							})
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 lg:grid-cols-12 items-stretch",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "lg:col-span-8 relative p-4 sm:p-6 bg-[radial-gradient(ellipse_at_center,_#0b4528_0%,_#052616_72%)] flex flex-col justify-between min-h-[320px] sm:min-h-[410px]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
								viewBox: "0 0 1000 460",
								className: "w-full h-auto max-h-[380px] select-none",
								role: "img",
								"aria-label": "Global maritime trade routes radiating from Indian export ports to East Asia, Middle East, South Asia, Southeast Asia, Europe, and Africa",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
											id: "landGrad",
											x1: "0%",
											y1: "0%",
											x2: "0%",
											y2: "100%",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
												offset: "0%",
												stopColor: "#165b38",
												stopOpacity: "0.92"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
												offset: "100%",
												stopColor: "#0d3d25",
												stopOpacity: "0.95"
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
											id: "indiaGrad",
											x1: "0%",
											y1: "0%",
											x2: "100%",
											y2: "100%",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
												offset: "0%",
												stopColor: "#84cc16",
												stopOpacity: "0.45"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
												offset: "100%",
												stopColor: "#22c55e",
												stopOpacity: "0.35"
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("filter", {
											id: "glowSoft",
											x: "-30%",
											y: "-30%",
											width: "160%",
											height: "160%",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("feGaussianBlur", {
												stdDeviation: "3.5",
												result: "blur"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("feMerge", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("feMergeNode", { in: "blur" }), /* @__PURE__ */ import_jsx_runtime.jsx("feMergeNode", { in: "SourceGraphic" })] })]
										})
									] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
										stroke: "#34d399",
										strokeOpacity: "0.09",
										strokeWidth: "1",
										children: [[
											80,
											155,
											230,
											305,
											380
										].map((y) => /* @__PURE__ */ import_jsx_runtime.jsx("line", {
											x1: "20",
											y1: y,
											x2: "980",
											y2: y
										}, `lat-${y}`)), [
											120,
											240,
											360,
											480,
											600,
											720,
											840
										].map((x) => /* @__PURE__ */ import_jsx_runtime.jsx("line", {
											x1: x,
											y1: "20",
											x2: x,
											y2: "440"
										}, `lon-${x}`))]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
										fill: "url(#landGrad)",
										stroke: "#4ade80",
										strokeOpacity: "0.22",
										strokeWidth: "1",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M58,86 L128,64 L218,68 L272,102 L254,142 L212,174 L178,202 L166,226 L142,216 L116,184 L84,158 L62,126 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M294,42 L352,36 L376,68 L340,94 L302,82 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M204,242 L256,246 L296,284 L286,336 L252,396 L226,422 L212,374 L198,308 L188,266 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M438,144 L452,110 L488,90 L534,76 L584,84 L604,114 L574,144 L538,154 L498,156 L464,162 L440,158 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M442,108 L456,104 L460,126 L444,128 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M440,178 L496,170 L554,182 L592,226 L608,266 L584,322 L554,378 L516,386 L494,334 L478,284 L436,246 L426,208 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M598,322 L610,318 L612,354 L598,358 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M566,182 L616,178 L636,214 L608,242 L574,230 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M584,84 L684,68 L792,76 L886,96 L912,134 L868,168 L848,208 L810,236 L776,256 L752,248 L724,234 L696,226 L652,216 L616,178 L588,148 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", {
												d: "M652,208 L704,206 L724,234 L694,284 L676,286 L654,242 Z",
												fill: "url(#indiaGrad)",
												stroke: "#a3e635",
												strokeOpacity: "0.7",
												strokeWidth: "1.4"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M694,292 L702,292 L700,304 L692,302 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M754,264 L774,268 L784,296 L768,300 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M768,312 L818,316 L826,328 L774,326 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M828,282 L846,278 L852,304 L832,306 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M878,154 L894,148 L898,186 L878,196 Z" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M800,348 L866,338 L912,368 L904,412 L856,422 L808,402 L794,376 Z" })
										]
									}),
									TRADE_CORRIDORS.filter((c) => c.id !== activeCorridorId).map((corridor) => /* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: `M ${ORIGIN_HUB.x} ${ORIGIN_HUB.y} Q ${corridor.ctrlX} ${corridor.ctrlY} ${corridor.destX} ${corridor.destY}`,
										fill: "none",
										stroke: "#86efac",
										strokeOpacity: "0.28",
										strokeWidth: "1.75",
										strokeDasharray: "4 5"
									}, `arc-inactive-${corridor.id}`)),
									/* @__PURE__ */ import_jsx_runtime.jsx("path", {
										d: `M ${ORIGIN_HUB.x} ${ORIGIN_HUB.y} Q ${activeCorridor.ctrlX} ${activeCorridor.ctrlY} ${activeCorridor.destX} ${activeCorridor.destY}`,
										fill: "none",
										stroke: "#a3e635",
										strokeWidth: "3",
										filter: "url(#glowSoft)",
										className: "animate-route-flow"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
										transform: `translate(${ORIGIN_HUB.x}, ${ORIGIN_HUB.y})`,
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												r: "13",
												fill: "#a3e635",
												fillOpacity: "0.18",
												stroke: "#a3e635",
												strokeWidth: "1.2"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												r: "5.5",
												fill: "#a3e635"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("text", {
												x: "0",
												y: "26",
												textAnchor: "middle",
												className: "fill-lime-300 text-[11px] font-bold",
												children: "INDIA PORTS"
											})
										]
									}),
									TRADE_CORRIDORS.map((corridor) => {
										const isSelected = corridor.id === activeCorridorId;
										return /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
											transform: `translate(${corridor.destX}, ${corridor.destY})`,
											onClick: () => setActiveCorridorId(corridor.id),
											className: "cursor-pointer",
											role: "button",
											tabIndex: 0,
											"aria-label": `Select ${corridor.region} maritime trade route`,
											onKeyDown: (e) => {
												if (e.key === "Enter" || e.key === " ") {
													e.preventDefault();
													setActiveCorridorId(corridor.id);
												}
											},
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
													r: isSelected ? 15 : 10,
													fill: isSelected ? "#a3e635" : "#34d399",
													fillOpacity: isSelected ? .22 : .14
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
													r: isSelected ? 6 : 4,
													fill: isSelected ? "#bef264" : "#ffffff",
													stroke: "#052616",
													strokeWidth: "1.5"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("text", {
													x: "0",
													y: corridor.id === "south-asia" ? -13 : -14,
													textAnchor: "middle",
													className: `text-[11px] font-bold transition-all ${isSelected ? "fill-white" : "fill-emerald-200/80"}`,
													children: corridor.region
												})
											]
										}, `node-${corridor.id}`);
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-emerald-200/80",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-center gap-4",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-lime-400" }),
											"Origin: ",
											ORIGIN_HUB.ports
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-4 h-0.5 bg-lime-400" }), "Active Sea Corridor"]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono tabular-nums text-lime-300/90",
									children: "Incoterms® 2020 Compliant"
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "lg:col-span-4 bg-[#07311c] p-6 sm:p-7 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-6",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-5 animate-fadeIn",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between text-xs text-lime-300 font-semibold",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Selected Export Lane" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "inline-flex items-center gap-1 font-mono tabular-nums text-white",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-3.5 h-3.5 text-lime-400" }), activeCorridor.transitDays]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
										className: "text-2xl font-extrabold text-white mt-1",
										children: activeCorridor.region
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-emerald-200/85 mt-1",
										children: ["Key Ports: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", {
											className: "text-white",
											children: activeCorridor.ports
										})]
									})
								] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-3.5 text-xs border-y border-white/10 py-4",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-emerald-300/75 block font-semibold mb-0.5",
											children: "Loading Ports (India)"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-white font-medium",
											children: activeCorridor.originPorts
										})] }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-emerald-300/75 block font-semibold mb-0.5",
											children: "Primary Exported Materials"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-white font-medium leading-relaxed block",
											children: activeCorridor.commodities
										})] }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "grid grid-cols-2 gap-3 pt-1",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-emerald-300/75 block font-semibold mb-0.5",
												children: "Vessel / Mode"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-white font-medium",
												children: activeCorridor.vesselModes
											})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-emerald-300/75 block font-semibold mb-0.5",
												children: "Trade Terms"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-lime-300 font-mono font-bold",
												children: activeCorridor.incoterms
											})] })]
										})
									]
								})]
							}, activeCorridor.id), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: onOpenRFQ,
									className: "w-full inline-flex items-center justify-center gap-2 bg-lime-400 hover:bg-lime-300 text-[#052616] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md cursor-pointer group",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
										"Request Freight Quote (",
										activeCorridor.region,
										")"
									] }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] text-emerald-200/70 text-center",
									children: "Spot ocean freight & vessel laycan confirmed within 24 business hours."
								})]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-lg sm:text-xl font-extrabold text-[#093c23]",
							children: "End-to-End Export Execution Pipeline"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs sm:text-sm text-slate-500",
							children: "Standardized chain-of-custody from Indian mineral concession to buyer discharge berth"
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-xs font-semibold text-emerald-800 inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Earth, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ISO 3082 & ICEGATE Customs Cleared" })]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative",
						children: EXECUTION_PIPELINE.map((stage, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative bg-[#f8faf8] rounded-2xl p-5 border border-slate-200/80 flex flex-col justify-between space-y-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-9 h-9 rounded-xl bg-[#093c23] text-lime-300 flex items-center justify-center",
										children: stage.icon
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono tabular-nums text-xs font-bold text-emerald-800/60",
										children: ["Stage ", stage.step]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
									className: "text-sm font-bold text-slate-900",
									children: stage.title
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-600 mt-1 leading-relaxed",
									children: stage.desc
								})] }),
								idx < EXECUTION_PIPELINE.length - 1 && /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "hidden lg:block w-4 h-4 text-emerald-600/60 absolute -right-4 top-1/2 -translate-y-1/2 z-10" })
							]
						}, stage.step))
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "lg:col-span-7 space-y-6",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-2xs space-y-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-lg font-extrabold text-[#093c23]",
									children: "Incoterms® 2020 Responsibility Matrix"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500",
									children: "Visual scope breakdown of Rich-Mount seller coverage vs. buyer coverage"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-4 text-[11px] font-semibold",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1.5 text-[#093c23]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-3 h-2.5 rounded-xs bg-[#093c23]" }), "Rich-Mount (Seller)"]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1.5 text-slate-500",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-3 h-2.5 rounded-xs bg-slate-200" }), "Buyer"]
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "space-y-4",
								children: INCOTERMS_COMPARISON.map((term) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-4 rounded-2xl bg-[#f8faf8] border border-slate-200/80 space-y-2.5",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-wrap items-baseline justify-between gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-baseline gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-mono font-extrabold text-sm text-[#093c23]",
													children: term.code
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-xs font-bold text-slate-700",
													children: term.name
												})]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "text-[11px] font-mono tabular-nums font-semibold text-emerald-700",
												children: [term.sellerSteps, "/5 Stages Covered by Seller"]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "grid grid-cols-5 gap-1.5",
											children: INCOTERM_STAGES.map((stageName, sIdx) => {
												const coveredBySeller = sIdx < term.sellerSteps;
												return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: `h-2.5 rounded-full transition-colors ${coveredBySeller ? "bg-[#093c23]" : "bg-slate-200"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "block text-[10px] leading-tight text-slate-500 truncate",
														children: stageName
													})]
												}, stageName);
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-slate-600",
											children: term.summary
										})
									]
								}, term.code))
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "px-5 py-4 bg-[#093c23] text-white flex items-center justify-between",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-sm font-bold",
									children: "Commercial Export Supply Parameters"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-lime-300 font-mono",
									children: "Standard Contract Terms"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "divide-y divide-slate-100",
								children: EXPORT_FORMAT_MATRIX.map((row, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 hover:bg-emerald-50/40 transition-colors",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs font-bold text-[#093c23] w-40 shrink-0",
										children: row.label
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs sm:text-sm font-medium text-slate-700",
										children: row.value
									})]
								}, idx))
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "lg:col-span-5 space-y-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative h-44 bg-[#093c23]",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
											src: "/assets/images/hero-maritime-export-port.jpg",
											alt: "Bulk mineral vessel loading at seaport conveyor berth",
											fallbackTitle: "Bulk Vessel Charters",
											className: "w-full h-full object-cover"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/25 to-transparent" }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-white",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Ship, { className: "w-4 h-4 text-lime-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-sm font-bold",
													children: "Bulk Vessel Charters"
												})]
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] font-mono tabular-nums text-lime-300",
												children: "25K–55K+ MT"
											})]
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-5 sm:p-6 space-y-2.5",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
											className: "text-base font-bold text-slate-900",
											children: "Handysize & Supramax Ocean Parcels"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-slate-600 leading-relaxed",
											children: "Built for integrated steelworks and cement conglomerates requiring 25,000 to 55,000+ MT per single parcel with high-speed port conveyor loading and independent draft survey certification."
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-emerald-800",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), "Draft Survey Verified"]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), "Hold Moisture Sealing"]
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative h-44 bg-[#093c23]",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
											src: "/assets/images/product-metal-scrap-yard.jpg",
											alt: "Containerized export terminal and sorted industrial cargo yard",
											fallbackTitle: "20ft Heavy-Duty Containerized Freight",
											className: "w-full h-full object-cover"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/25 to-transparent" }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-white",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Container, { className: "w-4 h-4 text-lime-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-sm font-bold",
													children: "20ft Heavy-Duty FCL"
												})]
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] font-mono tabular-nums text-lime-300",
												children: "27.5 MT / Box"
											})]
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-5 sm:p-6 space-y-2.5",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
											className: "text-base font-bold text-slate-900",
											children: "Maximized Containerized Payload Stuffing"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-slate-600 leading-relaxed",
											children: "Up to 27.5–28 MT per 20ft container using heavy-duty moisture-barrier liners or 1.25 MT UV-stabilized FIBC jumbo bags for high-purity quartz, mill scale, manganese ore, and metal scrap."
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-emerald-800",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), "Lined 1.25 MT Jumbo Bags"]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), "Full Loading Photo Dossier"]
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "p-6 bg-gradient-to-br from-[#093c23] to-[#125c38] text-white rounded-3xl shadow-md space-y-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
										className: "font-bold text-base text-lime-300",
										children: "Need a Custom Port CIF Freight Quote?"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-emerald-100 leading-relaxed",
										children: "Specify your discharge port (Qingdao, Jebel Ali, Chittagong, Rotterdam, Mombasa, or any global seaport) and our logistics desk will quote live ocean freight and vessel laycan."
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: onOpenRFQ,
										className: "inline-flex items-center gap-2 bg-white text-[#093c23] hover:bg-emerald-50 text-xs font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Request Port Freight Offer" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
									})
								]
							})
						]
					})]
				})
			]
		})
	});
};
// src/components/WhyUsSection.tsx
var WhyUsSection = () => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "py-16 sm:py-24 bg-white border-t border-slate-100",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center max-w-3xl mx-auto mb-12",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-6 h-0.5 bg-[#84cc16] rounded-full" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "WHY BUY FROM US" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-6 h-0.5 bg-[#84cc16] rounded-full" })
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight",
						children: "Built for Industrial Reliability & Trust"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-slate-600 text-sm sm:text-base mt-2",
						children: "Why steel plants, foundries, and cement conglomerates choose Rich-Mount Metallic & Allied Exporters as their long-term supply partner."
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8",
				children: [
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(Target, { className: "w-6 h-6 text-emerald-700" }),
						title: "Industrial-Grade Sourcing",
						desc: "Materials are sourced strictly according to the technical requirements and furnace thermodynamics of the end-use industry."
					},
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(SlidersVertical, { className: "w-6 h-6 text-emerald-700" }),
						title: "Specification-Based Supply",
						desc: "We work against the buyer’s required chemical, physical, and size specifications rather than offering generic commodity grades."
					},
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheckBig, { className: "w-6 h-6 text-emerald-700" }),
						title: "Quality Verification",
						desc: "Independent third-party inspection (SGS, Intertek, Bureau Veritas) and laboratory testing can be arranged for qualifying transactions."
					},
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(Repeat, { className: "w-6 h-6 text-emerald-700" }),
						title: "Consistent Supply Programs",
						desc: "For suitable commodities and approved sources, we develop recurring monthly supply contracts and guaranteed laycan schedules."
					},
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(FileCheck2, { className: "w-6 h-6 text-emerald-700" }),
						title: "Export Documentation",
						desc: "We handle complete documentation required for international commodity shipments including COA, Certificate of Origin, and B/L."
					},
					{
						icon: /* @__PURE__ */ import_jsx_runtime.jsx(TrendingDown, { className: "w-6 h-6 text-emerald-700" }),
						title: "Competitive Procurement",
						desc: "Our sourcing network enables us to consolidate material directly from primary producers, processors, and industrial generators."
					}
				].map((item, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "bg-[#f8faf8] hover:bg-emerald-50/50 p-6 sm:p-7 rounded-3xl border border-slate-200/80 transition-all hover:border-emerald-300 hover:shadow-md flex flex-col justify-between space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "w-12 h-12 rounded-2xl bg-emerald-100/70 flex items-center justify-center shrink-0 border border-emerald-200",
						children: item.icon
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-lg font-bold text-slate-900 mb-1.5 leading-snug",
						children: item.title
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
						children: item.desc
					})] })]
				}, idx))
			})]
		})
	});
};
// src/components/BlogSection.tsx
var BlogSection = ({ posts, onSelectPost }) => {
	const [selectedCategory, setSelectedCategory] = import_react.useState("All");
	const [searchQuery, setSearchQuery] = import_react.useState("");
	const categories = [
		"All",
		"Ores & Metallurgy",
		"Industrial Minerals",
		"Industrial Recycling",
		"Renewable Fuel",
		"Global Trade & Logistics"
	];
	const filteredPosts = posts.filter((post) => {
		if (!post.isPublished) return false;
		const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
		const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) || post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
		return matchesCategory && matchesSearch;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "blog",
		className: "py-16 sm:py-24 bg-[#f8faf8] relative border-t border-slate-200",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(FileText, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "MARKET REPORTS & TECHNICAL INSIGHTS" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight",
							children: "Industrial Minerals & Export Whitepapers"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-slate-600 text-sm sm:text-base mt-1 max-w-2xl",
							children: "Metallurgical insights, export logistics guides, and raw material grading standards authored by Rich-Mount specialists."
						})
					] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative w-full sm:w-64",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							placeholder: "Search articles...",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "w-full bg-white border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-emerald-600 shadow-2xs"
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar",
					children: categories.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: () => setSelectedCategory(cat),
						className: `px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${selectedCategory === cat ? "bg-[#093c23] text-white shadow-xs" : "bg-white text-slate-700 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-900"}`,
						children: cat
					}, cat))
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8",
					children: filteredPosts.map((post) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						onClick: () => onSelectPost(post),
						className: "group bg-white rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:border-emerald-300 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative aspect-16/10 overflow-hidden bg-[#093c23]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
									src: post.image,
									alt: post.title,
									fallbackTitle: post.title,
									className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#052616]/75 via-transparent to-transparent" }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-semibold text-white",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-lime-300",
										children: post.category
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1 text-emerald-100",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-3 h-3 text-lime-300" }), post.readTime]
									})]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-6 flex-1 flex flex-col justify-between space-y-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-xs text-slate-400",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "w-3.5 h-3.5" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: post.publishedDate }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "•" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-slate-600 font-medium",
												children: post.author
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-lg font-bold text-slate-900 group-hover:text-[#093c23] transition-colors leading-snug",
										children: post.title
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-slate-500 line-clamp-3 leading-relaxed",
										children: post.excerpt
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-3 border-t border-slate-100 flex items-center justify-between",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs font-bold text-[#093c23] group-hover:text-emerald-600 flex items-center gap-1 transition-colors",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Read Full Paper" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex items-center gap-1",
									children: post.tags.slice(0, 2).map((tag, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md",
										children: ["#", tag]
									}, i))
								})]
							})]
						})]
					}, post.id))
				})
			]
		})
	});
};
// src/components/BlogDetailModal.tsx
var BlogDetailModal = ({ post, onClose, onOpenRFQ }) => {
	if (!post) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col border border-slate-100",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "bg-[#093c23] text-lime-300 text-[11px] font-bold uppercase px-3 py-1 rounded-full",
							children: post.category
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-xs text-slate-500 flex items-center gap-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-3.5 h-3.5" }), post.readTime]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: () => window.print(),
							className: "p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer hidden sm:block",
							title: "Print Article",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Printer, { className: "w-4 h-4" })
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: onClose,
							className: "p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-200 rounded-full transition-colors cursor-pointer",
							"aria-label": "Close",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-6 h-6" })
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "overflow-y-auto p-6 sm:p-10 space-y-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight",
							children: post.title
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3 py-2 border-y border-slate-100 text-xs text-slate-500",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-8 h-8 rounded-full bg-emerald-100 text-[#093c23] font-bold flex items-center justify-center",
								children: post.author.charAt(0)
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-bold text-slate-900 block",
								children: post.author
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-[11px] text-slate-400",
								children: [
									post.authorRole,
									" • ",
									post.publishedDate
								]
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "rounded-2xl overflow-hidden aspect-16/9 bg-[#093c23] shadow-xs",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
								src: post.image,
								alt: post.title,
								fallbackTitle: post.title,
								className: "w-full h-full object-cover"
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4",
							children: post.content.split("\n\n").map((paragraph, i) => {
								if (paragraph.startsWith("### ")) return /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-xl font-bold text-[#093c23] pt-3 pb-1 border-b border-emerald-100",
									children: paragraph.replace("### ", "")
								}, i);
								if (paragraph.startsWith("#### ")) return /* @__PURE__ */ import_jsx_runtime.jsx("h4", {
									className: "text-base font-bold text-slate-900 pt-2",
									children: paragraph.replace("#### ", "")
								}, i);
								if (paragraph.startsWith("- ")) return /* @__PURE__ */ import_jsx_runtime.jsx("ul", {
									className: "list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700",
									children: paragraph.split("\n").map((li, j) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: li.replace("- ", "") }, j))
								}, i);
								if (paragraph.startsWith("1. ") || paragraph.startsWith("2. ") || paragraph.startsWith("3. ")) return /* @__PURE__ */ import_jsx_runtime.jsx("ol", {
									className: "list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700",
									children: paragraph.split("\n").map((li, j) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: li.replace(/^\d+\.\s*/, "") }, j))
								}, i);
								return /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-slate-700 text-xs sm:text-sm leading-relaxed",
									children: paragraph
								}, i);
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Tag, { className: "w-3.5 h-3.5 text-slate-400" }), post.tags.map((tag, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-lg font-medium",
								children: ["#", tag]
							}, i))]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "p-4 sm:p-6 bg-[#f0fdf4] border-t border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-xs text-[#093c23] font-medium text-center sm:text-left",
						children: "Have questions about the technical specifications discussed in this paper?"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						onClick: () => {
							onClose();
							onOpenRFQ();
						},
						className: "inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full cursor-pointer transition-all shadow-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Consult our Metallurgical Desk" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 text-lime-400" })]
					})]
				})
			]
		})
	});
};
// src/components/RFQSection.tsx
var RFQSection = ({ products, prefilledProduct, onEnquirySubmitted }) => {
	const [formData, setFormData] = import_react.useState({
		product: prefilledProduct || "Iron Ore & Its Products",
		requiredGrade: "",
		chemicalSpec: "",
		size: "Lump (10 - 30 mm)",
		quantity: "5,000 MT",
		monthlyRequirement: "Spot Cargo Trial",
		destinationPort: "Jebel Ali Port, UAE",
		shipmentTerms: "CIF",
		packingRequirement: "Loose Bulk in Vessel holds",
		inspectionRequirement: "SGS Inspection at Loading Port",
		paymentTerms: "100% Irrevocable LC at sight",
		buyerName: "",
		companyName: "",
		email: "",
		phone: "",
		notes: ""
	});
	const [submittedId, setSubmittedId] = import_react.useState(null);
	const [submitting, setSubmitting] = import_react.useState(false);
	import_react.useEffect(() => {
		if (prefilledProduct) setFormData((prev) => ({
			...prev,
			product: prefilledProduct
		}));
	}, [prefilledProduct]);
	const handleSubmit = (e) => {
		e.preventDefault();
		setSubmitting(true);
		const newEnquiry = {
			id: `RFQ-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(1e3 + Math.random() * 9e3)}`,
			product: formData.product,
			requiredGrade: formData.requiredGrade || "Standard Export Grade",
			chemicalSpec: formData.chemicalSpec || "As per technical datasheet",
			size: formData.size,
			quantity: formData.quantity,
			monthlyRequirement: formData.monthlyRequirement,
			destinationPort: formData.destinationPort,
			shipmentTerms: formData.shipmentTerms,
			packingRequirement: formData.packingRequirement,
			inspectionRequirement: formData.inspectionRequirement,
			paymentTerms: formData.paymentTerms,
			buyerName: formData.buyerName || "Valued Industrial Buyer",
			companyName: formData.companyName || "Industrial Consumer Corp",
			email: formData.email,
			phone: formData.phone,
			notes: formData.notes,
			createdAt: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 16),
			status: "New"
		};
		setTimeout(() => {
			onEnquirySubmitted(newEnquiry);
			setSubmittedId(newEnquiry.id);
			setSubmitting(false);
		}, 600);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "rfq",
		className: "py-16 sm:py-24 bg-gradient-to-b from-white to-[#f0f7f2] relative",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center max-w-3xl mx-auto mb-12",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2 h-2 rounded-full bg-lime-500 animate-pulse" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "COMMERCIAL DESK" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight",
						children: "Request a Technical & Commercial Offer"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-slate-600 text-sm sm:text-base mt-2",
						children: "Submit your specific chemical thresholds, quantity, destination port, and delivery schedule. Our technical team responds within 24 business hours."
					})
				]
			}), submittedId ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-emerald-200 shadow-xl text-center space-y-4 animate-fadeIn",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-10 h-10 text-emerald-600" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-2xl font-extrabold text-[#093c23]",
						children: "Enquiry Submitted Successfully"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "bg-emerald-50 py-3 px-6 rounded-2xl inline-block border border-emerald-200",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs text-slate-500 block uppercase font-bold",
							children: "Your Reference Number"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-lg font-mono font-bold text-[#093c23]",
							children: submittedId
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-slate-600 text-sm max-w-lg mx-auto leading-relaxed",
						children: [
							"Thank you for your interest in ",
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: formData.product }),
							". A copy of your specifications has been dispatched to our international sales team and recorded in our live inquiry dashboard."
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-4 flex flex-col sm:flex-row items-center justify-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: () => setSubmittedId(null),
							className: "bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-6 py-3 rounded-full cursor-pointer transition-all",
							children: "Submit Another Specification"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: `https://wa.me/918105233700?text=${encodeURIComponent(`Hello Rich-Mount, I just submitted RFQ ${submittedId} for ${formData.product} (${formData.quantity}). Please follow up.`)}`,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold px-6 py-3 rounded-full transition-all",
							children: "Fast-Track via WhatsApp (+91 8105233700)"
						})]
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleSubmit,
				className: "max-w-5xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 pb-3 border-b border-slate-100 mb-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "w-6 h-6 rounded-full bg-[#093c23] text-lime-400 font-bold text-xs flex items-center justify-center",
							children: "1"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-base font-bold text-slate-900",
							children: "Material & Technical Specifications"
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Product *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
								value: formData.product,
								onChange: (e) => setFormData({
									...formData,
									product: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								required: true,
								children: products.map((p) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: p.name,
									children: p.name
								}, p.id))
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Required Grade"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								placeholder: "e.g. Fe 64.5% / SiO2 99.5% / Mn 44%",
								value: formData.requiredGrade,
								onChange: (e) => setFormData({
									...formData,
									requiredGrade: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Physical Size / Sieve"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								placeholder: "e.g. Lumps 10-30mm / Fines -10mm / 200 Mesh",
								value: formData.size,
								onChange: (e) => setFormData({
									...formData,
									size: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "sm:col-span-2 lg:col-span-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
									children: "Chemical Thresholds & Rejection Limits"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									placeholder: "e.g. Fe: 64% basis, SiO2: max 3.0%, Al2O3: max 2.5%, P: max 0.06%, Moisture: max 7%",
									value: formData.chemicalSpec,
									onChange: (e) => setFormData({
										...formData,
										chemicalSpec: e.target.value
									}),
									className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
								})]
							})
						]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 pb-3 border-b border-slate-100 mb-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "w-6 h-6 rounded-full bg-[#093c23] text-lime-400 font-bold text-xs flex items-center justify-center",
							children: "2"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-base font-bold text-slate-900",
							children: "Commercial & Shipping Logistics"
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Quantity (Metric Tons) *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								placeholder: "e.g. 5,000 MT / 55,000 MT",
								value: formData.quantity,
								onChange: (e) => setFormData({
									...formData,
									quantity: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								required: true
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Supply Program"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: formData.monthlyRequirement,
								onChange: (e) => setFormData({
									...formData,
									monthlyRequirement: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Spot Cargo Trial",
										children: "Spot Cargo Trial"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Monthly Contract (3 - 6 Months)",
										children: "Monthly Contract (3 - 6 Months)"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Annual Supply Contract (12 Months)",
										children: "Annual Supply Contract (12 Months)"
									})
								]
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Destination Port *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								placeholder: "e.g. Jebel Ali, Qingdao, Chittagong, Rotterdam",
								value: formData.destinationPort,
								onChange: (e) => setFormData({
									...formData,
									destinationPort: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								required: true
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Shipment Terms (Incoterms)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-3 gap-2",
								children: [
									"FOB",
									"CFR",
									"CIF"
								].map((term) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setFormData({
										...formData,
										shipmentTerms: term
									}),
									className: `py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${formData.shipmentTerms === term ? "bg-[#093c23] text-white border-[#093c23]" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`,
									children: term
								}, term))
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Packing Requirement"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: formData.packingRequirement,
								onChange: (e) => setFormData({
									...formData,
									packingRequirement: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Loose Bulk in Vessel holds",
										children: "Loose Bulk in Vessel holds"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "1.0 - 1.4 MT Jumbo Bags",
										children: "1.0 - 1.4 MT Jumbo Bags"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "50 kg HDPE Bags",
										children: "50 kg HDPE Bags"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "20ft Containerized with Liner",
										children: "20ft Containerized with Liner"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Buyer Custom Packing",
										children: "Buyer Custom Packing"
									})
								]
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Inspection Requirement"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: formData.inspectionRequirement,
								onChange: (e) => setFormData({
									...formData,
									inspectionRequirement: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "SGS Inspection at Loading Port",
										children: "SGS Inspection at Loading Port"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Intertek Inspection",
										children: "Intertek Inspection"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Bureau Veritas Inspection",
										children: "Bureau Veritas Inspection"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Mine Laboratory COA Only",
										children: "Mine Laboratory COA Only"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "Buyer Representative Joint Inspection",
										children: "Buyer Representative Joint Inspection"
									})
								]
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "sm:col-span-2 lg:col-span-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
									children: "Proposed Payment Terms"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									value: formData.paymentTerms,
									onChange: (e) => setFormData({
										...formData,
										paymentTerms: e.target.value
									}),
									className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "100% Irrevocable LC at sight from Top 25 Prime Bank",
											children: "100% Irrevocable LC at sight from Top 25 Prime Bank"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "30% Advance TT, 70% against B/L and Inspection copy",
											children: "30% Advance TT, 70% against B/L and Inspection copy"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "Usance LC (60 / 90 Days)",
											children: "Usance LC (60 / 90 Days)"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("option", {
											value: "CAD (Cash Against Documents) via Bank",
											children: "CAD (Cash Against Documents) via Bank"
										})
									]
								})]
							})
						]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 pb-3 border-b border-slate-100 mb-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "w-6 h-6 rounded-full bg-[#093c23] text-lime-400 font-bold text-xs flex items-center justify-center",
							children: "3"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-base font-bold text-slate-900",
							children: "Buyer Information & Notes"
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Contact Name *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								placeholder: "Full Name",
								value: formData.buyerName,
								onChange: (e) => setFormData({
									...formData,
									buyerName: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								required: true
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Company Name *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								placeholder: "Company / Steel Plant",
								value: formData.companyName,
								onChange: (e) => setFormData({
									...formData,
									companyName: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								required: true
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Email Address *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "email",
								placeholder: "procurement@company.com",
								value: formData.email,
								onChange: (e) => setFormData({
									...formData,
									email: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								required: true
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
								children: "Phone / WhatsApp *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "tel",
								placeholder: "+Country Code & Number",
								value: formData.phone,
								onChange: (e) => setFormData({
									...formData,
									phone: e.target.value
								}),
								className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white",
								required: true
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "sm:col-span-2 lg:col-span-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-bold text-slate-700 uppercase mb-1.5",
									children: "Additional Instructions / Laycan Timeline"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
									rows: 2,
									placeholder: "Specific moisture ceiling, delivery laycan preference, target price expectations, or laboratory sampling requirements...",
									value: formData.notes,
									onChange: (e) => setFormData({
										...formData,
										notes: e.target.value
									}),
									className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-medium text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:bg-white"
								})]
							})
						]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-xs text-slate-500",
							children: "All inquiries are treated under strict commercial confidentiality and recorded in our live export desk."
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "submit",
							disabled: submitting,
							className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50",
							children: submitting ? /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Processing Specifications..." }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Submit Enquiry" }), /* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "w-4 h-4 text-lime-400" })] })
						})]
					})
				]
			})]
		})
	});
};
// src/components/ContactSection.tsx
var ContactSection = () => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		id: "contact",
		className: "py-16 sm:py-24 bg-white relative",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center max-w-3xl mx-auto mb-12",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center justify-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "CONNECT WITH OUR GLOBAL EXPORT DESK" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight",
							children: "Registered Offices & Production Facilities"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-slate-600 text-sm sm:text-base mt-2",
							children: "Reach our administrative headquarters in Kerala or our heavy biomass production unit in Karnataka."
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "lg:col-span-6 bg-[#f8faf8] rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col justify-between",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative h-44 bg-[#093c23] overflow-hidden",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
									src: "/assets/images/hero-maritime-export-port.jpg",
									alt: "Rich-Mount export port hub and international logistics desk",
									fallbackTitle: "Registered Head Office & Export Desk",
									className: "w-full h-full object-cover"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/25 to-transparent" }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-lime-300 shrink-0",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Building2, { className: "w-5 h-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] font-semibold text-lime-300 block",
										children: "Corporate Headquarters · Alleppey, Kerala"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-lg sm:text-xl font-extrabold text-white leading-tight",
										children: "Registered Head Office"
									})] })]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-4 bg-white rounded-2xl border border-slate-200/80 text-xs text-slate-700 space-y-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "font-bold text-slate-900 text-sm",
											children: COMPANY_INFO.name
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "leading-relaxed text-slate-600",
											children: COMPANY_INFO.registeredOffice.address
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "pt-2 flex items-center gap-4 text-[11px] text-slate-500",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["State: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Kerala, India" })] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["PIN: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "688529" })] })]
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-emerald-900 font-medium",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "w-4 h-4 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "GPS: 9.709812, 76.297684" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
										href: COMPANY_INFO.registeredOffice.mapUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1 text-[#093c23] hover:underline font-bold text-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Google Maps" }), /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "w-3 h-3" })]
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
									href: `tel:${COMPANY_INFO.customerCare.replace(/\s+/g, "")}`,
									className: "inline-flex items-center gap-1.5 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "w-3.5 h-3.5 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["Call: ", COMPANY_INFO.customerCare] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
									href: `https://wa.me/918105233700`,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1.5 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-600 text-xs font-bold px-4 py-2.5 rounded-full transition-all",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "WhatsApp Desk" })]
								})]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "lg:col-span-6 bg-[#f8faf8] rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col justify-between",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative h-44 bg-[#093c23] overflow-hidden",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SafeImage, {
									src: "/assets/images/industrial-biomass-pellets.jpg",
									alt: "Rich-Mount Davanagere biomass briquettes and wood pellet production plant",
									fallbackTitle: "Biomass Production Facility",
									className: "w-full h-full object-cover"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#052616]/85 via-[#052616]/25 to-transparent" }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "absolute bottom-3.5 left-5 right-5 flex items-center gap-3 text-white",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-lime-300 shrink-0",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "w-5 h-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] font-semibold text-lime-300 block",
										children: "Heavy Manufacturing Unit · Davanagere, Karnataka"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-lg sm:text-xl font-extrabold text-white leading-tight",
										children: "Biomass Production Facility"
									})] })]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-4 bg-white rounded-2xl border border-slate-200/80 text-xs text-slate-700 space-y-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "font-bold text-slate-900 text-sm",
											children: "White Coal Briquettes & Agro-Pellet Unit"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "leading-relaxed text-slate-600",
											children: COMPANY_INFO.biomassFacility.address
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "pt-2 flex items-center gap-4 text-[11px] text-slate-500",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["State: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Karnataka, India" })] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["PIN: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "577601" })] })]
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-emerald-900 font-medium",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "w-4 h-4 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "GPS: 4°29'22.6\"N 75°47'09.6\"E" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
										href: COMPANY_INFO.biomassFacility.mapUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1 text-[#093c23] hover:underline font-bold text-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Google Maps" }), /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "w-3 h-3" })]
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
									href: `mailto:${COMPANY_INFO.email}`,
									className: "inline-flex items-center gap-1.5 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Mail, { className: "w-3.5 h-3.5 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: COMPANY_INFO.email })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
									href: `tel:${COMPANY_INFO.emergencyContact.replace(/\s+/g, "")}`,
									className: "inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-4 py-2.5 rounded-full transition-all",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["Emergency: ", COMPANY_INFO.emergencyContact] })]
								})]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-8 p-6 bg-[#093c23] text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-5 h-5 text-lime-400 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-bold text-sm block",
							children: "Business Operating Hours"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-emerald-200",
							children: [
								COMPANY_INFO.businessHours,
								" • Weekly Holiday: ",
								COMPANY_INFO.weeklyHoliday
							]
						})] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-4 text-emerald-200",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["GST: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", {
								className: "text-white font-mono",
								children: COMPANY_INFO.gst
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "•" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Government of India Licensed" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "•" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: `https://${COMPANY_INFO.website}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-lime-300 underline font-bold",
								children: COMPANY_INFO.website
							})
						]
					})]
				})
			]
		})
	});
};
// src/components/Footer.tsx
var Footer = ({ onOpenRFQ, onOpenAdmin, companyInfo }) => {
	const info = companyInfo || COMPANY_INFO;
	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("footer", {
		className: "bg-[#052616] text-white border-t border-emerald-950 pt-16 pb-12",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center pb-10 border-b border-emerald-900/60 space-y-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs sm:text-sm font-extrabold tracking-widest text-lime-400 uppercase",
							children: "INDUSTRIAL RAW MATERIALS • MINERALS • METALS • SCRAP • SPICES • BIOMASS FUEL • FMCG"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-xl sm:text-2xl font-black text-white",
							children: "Reliable Sourcing. Verified Quality. Global Supply."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "pt-2 flex items-center justify-center gap-4 text-xs font-semibold text-emerald-300",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#contact",
									className: "hover:text-white transition-colors",
									children: "Contact Us"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "|" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									onClick: onOpenRFQ,
									className: "hover:text-white transition-colors cursor-pointer",
									children: "Request a Quote"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "|" }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									onClick: scrollToTop,
									className: "hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Back to Top" }), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowUp, { className: "w-3 h-3" })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "md:col-span-4 flex items-center",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: "#",
								className: "group",
								title: "Rich-Mount Metallic & Allied Exporters",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(RichmountLogo, {
									config: info.logo,
									variant: "dark"
								})
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "md:col-span-5 flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-xs font-semibold text-slate-300",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#home",
									className: "hover:text-lime-300 transition-colors",
									children: "Home"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#about",
									className: "hover:text-lime-300 transition-colors",
									children: "About Us"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#products",
									className: "hover:text-lime-300 transition-colors",
									children: "Products"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#quality",
									className: "hover:text-lime-300 transition-colors",
									children: "Quality"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#global-trade",
									className: "hover:text-lime-300 transition-colors",
									children: "Global Trade"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#blog",
									className: "hover:text-lime-300 transition-colors",
									children: "Blog"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "#contact",
									className: "hover:text-lime-300 transition-colors",
									children: "Contact"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "md:col-span-3 flex items-center justify-center md:justify-end gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-3",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: "#",
										className: "w-8 h-8 rounded-full bg-emerald-900/80 hover:bg-emerald-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors",
										"aria-label": "LinkedIn",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Linkedin, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: "#",
										className: "w-8 h-8 rounded-full bg-emerald-900/80 hover:bg-emerald-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors",
										"aria-label": "Twitter",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Twitter, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: "#",
										className: "w-8 h-8 rounded-full bg-emerald-900/80 hover:bg-emerald-800 flex items-center justify-center text-slate-300 hover:text-white transition-colors",
										"aria-label": "YouTube",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Youtube, { className: "w-4 h-4" })
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "hidden sm:flex items-center gap-1.5 pl-3 border-l border-emerald-900/80 text-xs text-lime-300 font-bold",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Minerals for a Better Tomorrow" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2 h-2 rounded-full bg-lime-400" })]
							})]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pt-8 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ",
						COMPANY_INFO.name,
						". All rights reserved. (GST: ",
						COMPANY_INFO.gst,
						")"
					] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: "#",
								className: "hover:text-slate-200 transition-colors",
								children: "Privacy Policy"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "•" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: "#",
								className: "hover:text-slate-200 transition-colors",
								children: "Terms of Use"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "•" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: onOpenAdmin,
								className: "text-lime-400 hover:underline cursor-pointer",
								children: "Admin Login"
							})
						]
					})]
				})
			]
		})
	});
};
// src/components/ChatWidget.tsx
var ChatWidget = ({ onOpenRFQForProduct }) => {
	const [isOpen, setIsOpen] = import_react.useState(false);
	const [messages, setMessages] = import_react.useState([{
		id: "1",
		sender: "bot",
		text: `Welcome to the Rich-Mount & Richexim Export Desk. I can help you with technical specifications (Fe %, SiO₂, Mn %), inspection standards, container stuffing, or shipping incoterms (FOB/CFR/CIF).`,
		timestamp: "Just now",
		quickActions: [
			{
				label: "Iron Ore Grades & Fe %",
				action: "iron-ore"
			},
			{
				label: "Quartz SiO₂ for Glass",
				action: "quartz"
			},
			{
				label: "Mill Scale Total Fe & Oil",
				action: "mill-scale"
			},
			{
				label: "SGS Inspection & COA",
				action: "sgs"
			},
			{
				label: "WhatsApp Live Chat",
				action: "whatsapp"
			}
		]
	}]);
	const [inputText, setInputText] = import_react.useState("");
	const [isTyping, setIsTyping] = import_react.useState(false);
	const messagesEndRef = import_react.useRef(null);
	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};
	import_react.useEffect(() => {
		if (isOpen) scrollToBottom();
	}, [messages, isOpen]);
	const handleSend = (textToSend) => {
		const text = textToSend || inputText;
		if (!text.trim()) return;
		const userMsg = {
			id: Date.now().toString(),
			sender: "user",
			text,
			timestamp: "Just now"
		};
		setMessages((prev) => [...prev, userMsg]);
		if (!textToSend) setInputText("");
		setIsTyping(true);
		setTimeout(() => {
			let botResponse = "";
			let actions = void 0;
			const lower = text.toLowerCase();
			if (lower.includes("iron") || lower.includes("fe")) {
				botResponse = `Rich-Mount supplies Iron Ore from 55% up to 67%+ Fe content in Lumps (10-30mm / 5-18mm), Fines (-10mm), Pellet Iron, and DRI Pellets. Moisture is maintained <6-8% max, and gangue (SiO₂ + Al₂O₃) is tailored strictly to your furnace specification. We ship in 20ft containerized lots (approx. 27 MT/container) or Supramax vessel parcels.`;
				actions = [{
					label: "Request Iron Ore Quote",
					action: "rfq-iron"
				}, {
					label: "Connect to WhatsApp",
					action: "whatsapp"
				}];
			} else if (lower.includes("quartz") || lower.includes("silica")) {
				botResponse = `Our Quartz Ore supplies range from SiO₂ 95% to 99.9% high-purity grade. For glass and solar photovoltaic crucibles, we supply low-iron quartz with Fe₂O₃ < 0.02%, whiteness > 92%, and tightly classified grain sizes (0.1–0.6mm sand or 20–60mm lumps). Packed in 1.25 MT UV-protected jumbo bags.`;
				actions = [{
					label: "Request Quartz Quote",
					action: "rfq-quartz"
				}, {
					label: "Chat on WhatsApp",
					action: "whatsapp"
				}];
			} else if (lower.includes("mill scale") || lower.includes("scale")) {
				botResponse = `We supply heavy Steel Mill Scale generated during hot rolling and continuous casting, featuring Total Fe of 68% to 72%+, high FeO (>45-55%), and controlled oil/grease (<0.5%). Widely utilized in cement clinker production and sinter plants. Shipments available in 20ft lined containers or bulk vessels.`;
				actions = [{
					label: "Request Mill Scale Quote",
					action: "rfq-millscale"
				}];
			} else if (lower.includes("manganese") || lower.includes("mn")) botResponse = `Manganese Ore is available in grades from Mn 28% up to 48%+ with optimized Mn/Fe ratios (5.5:1 to 7.5:1) tailored for High-Carbon Ferro Manganese (HC FeMn) and Silico Manganese (SiMn) smelting, with phosphorus strictly capped <0.10-0.15%.`;
			else if (lower.includes("limestone") || lower.includes("cao") || lower.includes("caco3")) botResponse = `We supply high-calcium Calcitic Limestone with CaCO₃ 90-96%+ and CaO 50-54%+, suitable for steelmaking flux, cement raw meal, and quicklime kilns. Sized in lumps 20-80mm or fine aggregates.`;
			else if (lower.includes("sgs") || lower.includes("inspection") || lower.includes("coa")) botResponse = `Yes! All commercial export shipments can be inspected by independent third-party agencies including SGS, Intertek, or Bureau Veritas at the loading port. A complete Certificate of Analysis (COA), draft survey weight certificate, and photos dossier are provided with every transaction.`;
			else if (lower.includes("biomass") || lower.includes("pellet") || lower.includes("wood")) botResponse = `Operated from our Davenagere facility in Karnataka, we manufacture high-calorific white coal briquettes, wood sawdust pellets, and agro-pellets (rice husk, groundnut shell) with GCV of 3,800 to 4,800+ kcal/kg, low moisture, and virtually zero sulfur.`;
			else if (lower.includes("whatsapp") || lower.includes("call") || lower.includes("contact")) {
				botResponse = `You can connect directly with our export desk via WhatsApp or phone at +91 8105233700, or emergency line +91 8971482255. Our office hours are Monday–Saturday 8:00 AM to 5:00 PM IST.`;
				actions = [{
					label: "Open WhatsApp Now",
					action: "whatsapp"
				}];
			} else if (lower.includes("price") || lower.includes("quote") || lower.includes("cost") || lower.includes("cif") || lower.includes("fob")) {
				botResponse = `Industrial mineral prices fluctuate based on international index benchmarks (e.g. Platts 62% Fe, Fastmarkets, Metal Bulletin) and maritime ocean freight. Please provide your destination port, required chemical purity, and quantity in our RFQ form for an exact FOB or CIF quote.`;
				actions = [{
					label: "Submit Technical RFQ",
					action: "rfq"
				}, {
					label: "WhatsApp Trade Desk",
					action: "whatsapp"
				}];
			} else {
				botResponse = `Thank you for contacting Rich-Mount Metallic & Allied Exporters. We supply Iron Ore, High-Purity Quartz, Manganese Ore, Mill Scale, Limestone, Gypsum, Biomass Fuel, and Metal Scrap under strict quality control. How may our export desk assist your procurement today?`;
				actions = [{
					label: "Request Technical Offer",
					action: "rfq"
				}, {
					label: "Direct WhatsApp Connect",
					action: "whatsapp"
				}];
			}
			const botMsg = {
				id: (Date.now() + 1).toString(),
				sender: "bot",
				text: botResponse,
				timestamp: "Just now",
				quickActions: actions
			};
			setMessages((prev) => [...prev, botMsg]);
			setIsTyping(false);
		}, 500);
	};
	const handleActionClick = (action) => {
		if (action === "whatsapp") window.open(`https://wa.me/918105233700?text=${encodeURIComponent("Hello Rich-Mount Export Desk, I am chatting via your website regarding mineral procurement.")}`, "_blank");
		else if (action === "rfq-iron") {
			onOpenRFQForProduct?.("Iron Ore & Its Products");
			setIsOpen(false);
		} else if (action === "rfq-quartz") {
			onOpenRFQForProduct?.("Quartz Ore / Quartz");
			setIsOpen(false);
		} else if (action === "rfq-millscale") {
			onOpenRFQForProduct?.("Mill Scale");
			setIsOpen(false);
		} else if (action === "rfq") {
			onOpenRFQForProduct?.("Industrial Raw Materials");
			setIsOpen(false);
		} else if (action === "iron-ore") handleSend("What are the key technical specifications for your Iron Ore products?");
		else if (action === "quartz") handleSend("What is the SiO2 purity and iron content for quartz used in glass?");
		else if (action === "mill-scale") handleSend("Tell me about Steel Mill Scale specifications and applications.");
		else if (action === "sgs") handleSend("Do you provide SGS inspection and Certificate of Analysis?");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "fixed bottom-6 right-6 z-50",
		children: [!isOpen && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
			onClick: () => setIsOpen(true),
			className: "relative group flex items-center gap-3 bg-[#093c23] hover:bg-[#062917] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-lime-400 cursor-pointer",
			"aria-label": "Open Richexim Chat",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "w-6 h-6 text-lime-400" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full" })
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "hidden sm:flex flex-col items-start text-left",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-[11px] font-extrabold uppercase tracking-wider text-lime-300 leading-none",
					children: "Richexim Trade Desk"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-xs font-bold text-white mt-0.5",
					children: "Chat or WhatsApp Live"
				})]
			})]
		}), isOpen && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "bg-white rounded-3xl shadow-2xl border border-slate-200 w-[90vw] sm:w-[380px] h-[520px] flex flex-col overflow-hidden animate-fadeIn",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "bg-gradient-to-r from-[#093c23] to-[#125c38] text-white p-4 flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-9 h-9 rounded-full bg-emerald-950 flex items-center justify-center border border-lime-400",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Bot, { className: "w-5 h-5 text-lime-300" })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "absolute bottom-0 right-0 w-2.5 h-2.5 bg-lime-400 rounded-full border-2 border-[#093c23]" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
							className: "text-sm font-bold text-white leading-tight",
							children: "Rich-Mount Export Advisor"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-[11px] text-emerald-200 flex items-center gap-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Online" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "•" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Direct WhatsApp Available" })
							]
						})] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: () => setIsOpen(false),
						className: "p-1.5 text-emerald-200 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
					href: `https://wa.me/918105233700?text=${encodeURIComponent("Hello Rich-Mount Export Desk, I am inquiring about industrial minerals supply.")}`,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 px-4 py-2 flex items-center justify-between text-xs font-bold transition-colors",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "w-4 h-4 fill-slate-950" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Continue on WhatsApp (+91 8105233700)" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "w-3.5 h-3.5" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex-1 p-4 overflow-y-auto space-y-3 bg-[#f8faf8] text-xs",
					children: [
						messages.map((msg) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`,
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: `max-w-[85%] p-3 rounded-2xl ${msg.sender === "user" ? "bg-[#093c23] text-white rounded-br-none" : "bg-white text-slate-800 border border-slate-200/90 shadow-2xs rounded-bl-none"}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "leading-relaxed whitespace-pre-wrap",
										children: msg.text
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[9px] text-slate-400 mt-1 px-1",
									children: msg.timestamp
								}),
								msg.quickActions && msg.quickActions.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex flex-wrap gap-1.5 mt-2 max-w-[95%]",
									children: msg.quickActions.map((act, idx) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										onClick: () => handleActionClick(act.action),
										className: "bg-emerald-50 hover:bg-emerald-100 text-[#093c23] border border-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors cursor-pointer",
										children: act.label
									}, idx))
								})
							]
						}, msg.id)),
						isTyping && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1.5 bg-white p-2.5 rounded-2xl border border-slate-200 w-20",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.2s]" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.4s]" })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", { ref: messagesEndRef })
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: (e) => {
						e.preventDefault();
						handleSend();
					},
					className: "p-3 bg-white border-t border-slate-200 flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "text",
						placeholder: "Ask about mineral grades, SGS, pricing...",
						value: inputText,
						onChange: (e) => setInputText(e.target.value),
						className: "flex-1 bg-slate-100 border border-slate-200 rounded-full px-4 py-2 text-xs text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:bg-white"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "submit",
						disabled: !inputText.trim(),
						className: "bg-[#093c23] hover:bg-[#062917] text-white p-2 rounded-full disabled:opacity-40 transition-colors cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "w-4 h-4 text-lime-400" })
					})]
				})
			]
		})]
	});
};
// src/services/api.ts
var currentCsrfToken = "";
/**
* Get current CSRF token from memory or fetch fresh from server
*/
async function getCsrfToken() {
	if (currentCsrfToken) return currentCsrfToken;
	try {
		const res = await fetch("/api/auth.php?action=csrf", { headers: { "Accept": "application/json" } });
		if (res.ok) {
			const data = await res.json();
			if (data.success && data.csrf_token) {
				currentCsrfToken = data.csrf_token;
				return currentCsrfToken;
			}
		}
	} catch {}
	return "";
}
/**
* Fetch all public site content from MySQL via /api/content.php
*/
async function fetchSiteContent() {
	try {
		const res = await fetch("/api/content.php", { headers: { "Accept": "application/json" } });
		if (res.ok) {
			const result = await res.json();
			if (result.success && result.data) return {
				companyInfo: result.data.companyInfo || COMPANY_INFO,
				products: Array.isArray(result.data.products) && result.data.products.length > 0 ? result.data.products : INITIAL_PRODUCTS,
				blogPosts: Array.isArray(result.data.blogPosts) && result.data.blogPosts.length > 0 ? result.data.blogPosts : INITIAL_BLOG_POSTS
			};
		}
	} catch (err) {
		console.warn("Backend content API unavailable, utilizing verified fallback content.", err);
	}
	return {
		companyInfo: COMPANY_INFO,
		products: INITIAL_PRODUCTS,
		blogPosts: INITIAL_BLOG_POSTS
	};
}
/**
* Check Admin Authentication Status
*/
async function checkAdminAuth() {
	try {
		const res = await fetch("/api/auth.php?action=check", { headers: { "Accept": "application/json" } });
		if (res.ok) {
			const result = await res.json();
			if (result.success && result.data) {
				if (result.data.csrf_token) currentCsrfToken = result.data.csrf_token;
				return {
					authenticated: Boolean(result.data.authenticated),
					user: result.data.user,
					csrfToken: result.data.csrf_token
				};
			}
		}
	} catch {}
	return { authenticated: false };
}
/**
* Admin Login Request
*/
async function loginAdmin(username, password) {
	try {
		const result = await (await fetch("/api/auth.php?action=login", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json"
			},
			body: JSON.stringify({
				username,
				password
			})
		})).json();
		if (result.success && result.data) {
			if (result.data.csrf_token) currentCsrfToken = result.data.csrf_token;
			return {
				success: true,
				user: result.data.user
			};
		}
		return {
			success: false,
			message: result.message || "Login failed."
		};
	} catch (err) {
		return {
			success: false,
			message: "Could not connect to authentication server."
		};
	}
}
/**
* Admin Logout Request
*/
async function logoutAdmin() {
	try {
		await fetch("/api/auth.php?action=logout", {
			method: "POST",
			headers: { "Accept": "application/json" }
		});
	} catch {}
	currentCsrfToken = "";
}
/**
* Submit RFQ Enquiry (Saves to MySQL)
*/
async function submitEnquiryToApi(enquiryData) {
	try {
		const result = await (await fetch("/api/enquiries.php", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json"
			},
			body: JSON.stringify(enquiryData)
		})).json();
		if (result.success && result.data) return {
			success: true,
			data: result.data
		};
		return {
			success: false,
			message: result.message || "Submission failed."
		};
	} catch (err) {
		return {
			success: true,
			data: {
				id: `RFQ-2026-${Math.floor(1e3 + Math.random() * 9e3)}`,
				product: enquiryData.product || "",
				requiredGrade: enquiryData.requiredGrade || "",
				chemicalSpec: enquiryData.chemicalSpec || "",
				size: enquiryData.size || "",
				quantity: enquiryData.quantity || "",
				monthlyRequirement: enquiryData.monthlyRequirement || "",
				destinationPort: enquiryData.destinationPort || "",
				shipmentTerms: enquiryData.shipmentTerms || "CIF",
				packingRequirement: enquiryData.packingRequirement || "",
				inspectionRequirement: enquiryData.inspectionRequirement || "",
				paymentTerms: enquiryData.paymentTerms || "",
				buyerName: enquiryData.buyerName || "",
				companyName: enquiryData.companyName || "",
				email: enquiryData.email || "",
				phone: enquiryData.phone || "",
				notes: enquiryData.notes || "",
				createdAt: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 19),
				status: "New"
			}
		};
	}
}
/**
* Fetch Enquiries (Admin)
*/
async function fetchEnquiriesFromApi() {
	try {
		const res = await fetch("/api/enquiries.php", { headers: { "Accept": "application/json" } });
		if (res.ok) {
			const result = await res.json();
			if (result.success && Array.isArray(result.data)) return result.data;
		}
	} catch {}
	return INITIAL_ENQUIRIES;
}
/**
* Update Enquiry Status (Admin)
*/
async function updateEnquiryStatusInApi(id, status) {
	const token = await getCsrfToken();
	try {
		const result = await (await fetch("/api/enquiries.php", {
			method: "PATCH",
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json",
				"X-CSRF-Token": token
			},
			body: JSON.stringify({
				id,
				status
			})
		})).json();
		return Boolean(result.success);
	} catch {
		return false;
	}
}
/**
* Delete Enquiry (Admin)
*/
async function deleteEnquiryInApi(id) {
	const token = await getCsrfToken();
	try {
		const result = await (await fetch("/api/enquiries.php", {
			method: "DELETE",
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json",
				"X-CSRF-Token": token
			},
			body: JSON.stringify({ id })
		})).json();
		return Boolean(result.success);
	} catch {
		return false;
	}
}
/**
* Save Product (Admin)
*/
async function saveProductInApi(product) {
	const token = await getCsrfToken();
	try {
		const result = await (await fetch("/api/content.php?action=save_product", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json",
				"X-CSRF-Token": token
			},
			body: JSON.stringify(product)
		})).json();
		return Boolean(result.success);
	} catch {
		return false;
	}
}
/**
* Save Blog Post (Admin)
*/
async function saveBlogPostInApi(post) {
	const token = await getCsrfToken();
	try {
		const result = await (await fetch("/api/content.php?action=save_blog", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json",
				"X-CSRF-Token": token
			},
			body: JSON.stringify(post)
		})).json();
		return Boolean(result.success);
	} catch {
		return false;
	}
}
/**
* Delete Blog Post (Admin)
*/
async function deleteBlogPostInApi(id) {
	const token = await getCsrfToken();
	try {
		const result = await (await fetch("/api/content.php?action=delete_blog", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json",
				"X-CSRF-Token": token
			},
			body: JSON.stringify({ id })
		})).json();
		return Boolean(result.success);
	} catch {
		return false;
	}
}
/**
* Upload Logo or Media Image (Admin)
*/
async function uploadMediaFile(file) {
	const token = await getCsrfToken();
	const formData = new FormData();
	formData.append("file", file);
	try {
		const result = await (await fetch("/api/media.php", {
			method: "POST",
			headers: {
				"Accept": "application/json",
				"X-CSRF-Token": token
			},
			body: formData
		})).json();
		if (result.success && result.data?.url) return {
			success: true,
			url: result.data.url
		};
		return {
			success: false,
			message: result.message || "File upload failed."
		};
	} catch {
		return {
			success: false,
			message: "Upload service could not be reached."
		};
	}
}
// src/components/AdminPanel.tsx
var AdminPanel = ({ isOpen, onClose, enquiries, onUpdateEnquiryStatus, onDeleteEnquiry, blogPosts, onAddBlogPost, onUpdateBlogPost, onDeleteBlogPost, products, onUpdateProduct, companyInfo, onUpdateCompanyInfo }) => {
	const [activeTab, setActiveTab] = import_react.useState("overview");
	const [selectedEnquiry, setSelectedEnquiry] = import_react.useState(null);
	const [isEditingBlog, setIsEditingBlog] = import_react.useState(false);
	const [blogFormData, setBlogFormData] = import_react.useState({
		id: "",
		title: "",
		slug: "",
		category: "Ores & Metallurgy",
		author: "Rich-Mount Technical Desk",
		authorRole: "Senior Metallurgist",
		publishedDate: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric"
		}),
		readTime: "5 min read",
		image: "/assets/images/hero-iron-ore-quarry.jpg",
		excerpt: "",
		content: "",
		isPublished: true,
		tags: ["Export", "Minerals"]
	});
	const [settingsData, setSettingsData] = import_react.useState(companyInfo);
	const [saveSettingsSuccess, setSaveSettingsSuccess] = import_react.useState(false);
	const [logoData, setLogoData] = import_react.useState(() => {
		return companyInfo.logo || {
			sourceType: "preset",
			presetId: "mountain",
			height: 48,
			brandName: "RICH-MOUNT",
			brandSubline: "METALLIC & ALLIED EXPORTERS",
			showText: true
		};
	});
	const [logoFormatMode, setLogoFormatMode] = import_react.useState("upload");
	const [urlInput, setUrlInput] = import_react.useState(companyInfo.logo?.imageUrl || "");
	const [darkUrlInput, setDarkUrlInput] = import_react.useState(companyInfo.logo?.darkImageUrl || "");
	const [svgInput, setSvgInput] = import_react.useState(companyInfo.logo?.svgCode || "");
	const [uploadError, setUploadError] = import_react.useState(null);
	const [darkUploadError, setDarkUploadError] = import_react.useState(null);
	const [saveLogoSuccess, setSaveLogoSuccess] = import_react.useState(false);
	const [isAuthenticated, setIsAuthenticated] = import_react.useState(false);
	const [adminUser, setAdminUser] = import_react.useState(null);
	const [authChecking, setAuthChecking] = import_react.useState(true);
	const [usernameInput, setUsernameInput] = import_react.useState("richmount_admin");
	const [passwordInput, setPasswordInput] = import_react.useState("");
	const [loginError, setLoginError] = import_react.useState(null);
	const [isLoggingIn, setIsLoggingIn] = import_react.useState(false);
	import_react.useEffect(() => {
		if (isOpen) {
			setAuthChecking(true);
			checkAdminAuth().then((res) => {
				setIsAuthenticated(res.authenticated);
				if (res.user) setAdminUser(res.user);
				setAuthChecking(false);
			});
		}
	}, [isOpen]);
	const handleLoginSubmit = async (e) => {
		e.preventDefault();
		setLoginError(null);
		setIsLoggingIn(true);
		const res = await loginAdmin(usernameInput, passwordInput);
		setIsLoggingIn(false);
		if (res.success) {
			setIsAuthenticated(true);
			if (res.user) setAdminUser(res.user);
		} else setLoginError(res.message || "Invalid administrator credentials. Access denied.");
	};
	const handleLogoutClick = async () => {
		await logoutAdmin();
		setIsAuthenticated(false);
		setAdminUser(null);
	};
	const handleFileUpload = (e, isDarkVariant = false) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (file.size > 8388608) {
			const err = `File size (${(file.size / 1048576).toFixed(1)}MB) exceeds 8MB limit.`;
			if (isDarkVariant) setDarkUploadError(err);
			else setUploadError(err);
			return;
		}
		const reader = new FileReader();
		reader.onload = (event) => {
			const result = event.target?.result;
			if (isDarkVariant) {
				setLogoData((prev) => ({
					...prev,
					darkImageUrl: result
				}));
				setDarkUploadError(null);
			} else {
				setLogoData((prev) => ({
					...prev,
					sourceType: "upload",
					imageUrl: result
				}));
				setUploadError(null);
			}
		};
		reader.onerror = () => {
			const err = "Failed to process file format. Please try another image.";
			if (isDarkVariant) setDarkUploadError(err);
			else setUploadError(err);
		};
		reader.readAsDataURL(file);
		uploadMediaFile(file).then((res) => {
			if (res.success && res.url) {
				if (isDarkVariant) setLogoData((prev) => ({
					...prev,
					darkImageUrl: res.url
				}));
				else setLogoData((prev) => ({
					...prev,
					sourceType: "upload",
					imageUrl: res.url
				}));
			}
		});
	};
	const handleApplyUrl = () => {
		if (!urlInput.trim()) return;
		setLogoData((prev) => ({
			...prev,
			sourceType: "url",
			imageUrl: urlInput.trim(),
			darkImageUrl: darkUrlInput.trim() || void 0
		}));
	};
	const handleApplySvg = () => {
		if (!svgInput.trim()) return;
		setLogoData((prev) => ({
			...prev,
			sourceType: "svg",
			svgCode: svgInput.trim()
		}));
	};
	const handleSelectPreset = (preset) => {
		setLogoData((prev) => ({
			...prev,
			sourceType: "preset",
			presetId: preset
		}));
	};
	const handleSaveLogo = () => {
		onUpdateCompanyInfo({
			...companyInfo,
			logo: logoData
		});
		setSaveLogoSuccess(true);
		setTimeout(() => setSaveLogoSuccess(false), 2500);
	};
	const handleResetLogo = () => {
		const defaultLogo = {
			sourceType: "preset",
			presetId: "mountain",
			height: 48,
			brandName: "RICH-MOUNT",
			brandSubline: "METALLIC & ALLIED EXPORTERS",
			showText: true
		};
		setLogoData(defaultLogo);
		setUrlInput("");
		setDarkUrlInput("");
		setSvgInput("");
		onUpdateCompanyInfo({
			...companyInfo,
			logo: defaultLogo
		});
		setSaveLogoSuccess(true);
		setTimeout(() => setSaveLogoSuccess(false), 2500);
	};
	if (!isOpen) return null;
	const handleExportCSV = () => {
		const headers = [
			"ID",
			"Date",
			"Product",
			"Grade",
			"Quantity",
			"Port",
			"Incoterms",
			"Buyer Name",
			"Company",
			"Email",
			"Phone",
			"Status"
		];
		const rows = enquiries.map((e) => [
			e.id,
			e.createdAt,
			`"${e.product}"`,
			`"${e.requiredGrade}"`,
			`"${e.quantity}"`,
			`"${e.destinationPort}"`,
			e.shipmentTerms,
			`"${e.buyerName}"`,
			`"${e.companyName}"`,
			e.email,
			e.phone,
			e.status
		]);
		const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
		const encodedUri = encodeURI(csvContent);
		const link = document.createElement("a");
		link.setAttribute("href", encodedUri);
		link.setAttribute("download", `RichMount_Enquiries_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`);
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};
	const handleSaveBlog = (e) => {
		e.preventDefault();
		if (!blogFormData.title || !blogFormData.content) return;
		if (blogFormData.id) onUpdateBlogPost(blogFormData);
		else onAddBlogPost({
			...blogFormData,
			id: `blog-${Date.now()}`,
			slug: blogFormData.title.toLowerCase().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-")
		});
		setIsEditingBlog(false);
	};
	const handleOpenNewBlog = () => {
		setBlogFormData({
			id: "",
			title: "",
			slug: "",
			category: "Ores & Metallurgy",
			author: "Rich-Mount Technical Desk",
			authorRole: "Senior Metallurgist",
			publishedDate: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric"
			}),
			readTime: "5 min read",
			image: "/assets/images/hero-iron-ore-quarry.jpg",
			excerpt: "",
			content: "",
			isPublished: true,
			tags: ["Industrial Minerals", "Export"]
		});
		setIsEditingBlog(true);
	};
	const handleEditBlog = (post) => {
		setBlogFormData(post);
		setIsEditingBlog(true);
	};
	const handleSaveSettings = (e) => {
		e.preventDefault();
		onUpdateCompanyInfo(settingsData);
		setSaveSettingsSuccess(true);
		setTimeout(() => setSaveSettingsSuccess(false), 2500);
	};
	if (!isAuthenticated) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 overflow-hidden bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "bg-[#093c23] text-white p-6 border-b border-emerald-900 flex items-center justify-between",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "w-9 h-9 rounded-xl bg-lime-400 text-slate-950 font-black flex items-center justify-center text-sm",
						children: "RM"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "font-bold text-sm text-white",
						children: "Staff Management Portal"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-emerald-200",
						children: "minerals.richexim.com"
					})] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					onClick: onClose,
					className: "p-1.5 text-emerald-200 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-5 h-5" })
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleLoginSubmit,
				className: "p-6 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-center pb-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-12 h-12 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto mb-2 border border-emerald-200",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-5 h-5 text-emerald-700" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
								className: "text-base font-bold text-slate-900",
								children: "Administrator Sign In"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-slate-500 mt-1",
								children: "Enter your credentials to access the Rich-Mount CMS & RFQ manager."
							})
						]
					}),
					loginError && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: loginError })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-xs font-bold text-slate-700 mb-1",
						children: "Username / Email"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(User, { className: "w-4 h-4 text-slate-400 absolute left-3 top-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: usernameInput,
							onChange: (e) => setUsernameInput(e.target.value),
							placeholder: "e.g. richmount_admin",
							className: "w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
						})]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-xs font-bold text-slate-700 mb-1",
						children: "Password"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-4 h-4 text-slate-400 absolute left-3 top-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "password",
							required: true,
							value: passwordInput,
							onChange: (e) => setPasswordInput(e.target.value),
							placeholder: "Enter administrator password",
							className: "w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-emerald-600 focus:bg-white"
						})]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "submit",
						disabled: isLoggingIn,
						className: "w-full bg-[#093c23] hover:bg-[#062917] text-white font-bold py-3 px-4 rounded-xl text-xs cursor-pointer shadow-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-50",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogIn, { className: "w-4 h-4 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isLoggingIn ? "Verifying Session..." : "Sign In with PHP Session" })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "pt-2 text-center border-t border-slate-100",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[10px] text-slate-400",
							children: "Secured by PHP 8.1+ & MySQL 8.0+ Session Authentication (CSRF Protected)"
						})
					})
				]
			})]
		})
	});
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 overflow-hidden bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-fadeIn",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative bg-white rounded-3xl shadow-2xl max-w-6xl w-full h-[95vh] overflow-hidden flex flex-col border border-slate-200",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "bg-[#093c23] text-white px-6 py-4 flex items-center justify-between border-b border-emerald-900",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-8 h-8 rounded-lg bg-lime-400 text-slate-950 font-black flex items-center justify-center text-xs",
							children: "RM"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-base font-bold text-white flex items-center gap-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Rich-Mount Website Admin Panel" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[10px] bg-lime-400/20 text-lime-300 px-2 py-0.5 rounded-full border border-lime-400/30",
									children: "Staff Portal"
								}),
								adminUser && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-[10px] bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-700",
									children: ["User: ", adminUser.username]
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-emerald-200",
							children: "Manage commercial RFQ inquiries, articles, mineral technical datasheets, and site settings."
						})] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							onClick: handleLogoutClick,
							className: "flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer",
							title: "Sign out of administrative session",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "w-3.5 h-3.5 text-lime-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Sign Out" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: onClose,
							className: "p-1.5 text-emerald-200 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-6 h-6" })
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "bg-slate-100 px-6 py-2 border-b border-slate-200 flex items-center gap-2 overflow-x-auto no-scrollbar",
					children: [
						{
							id: "overview",
							label: "Dashboard Overview",
							icon: /* @__PURE__ */ import_jsx_runtime.jsx(LayoutDashboard, { className: "w-4 h-4" })
						},
						{
							id: "enquiries",
							label: `RFQ Enquiries (${enquiries.length})`,
							icon: /* @__PURE__ */ import_jsx_runtime.jsx(FileText, { className: "w-4 h-4" })
						},
						{
							id: "blog",
							label: `Blog & Reports (${blogPosts.length})`,
							icon: /* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "w-4 h-4" })
						},
						{
							id: "products",
							label: `Products (${products.length})`,
							icon: /* @__PURE__ */ import_jsx_runtime.jsx(Package, { className: "w-4 h-4" })
						},
						{
							id: "logo",
							label: "Logo & Branding",
							icon: /* @__PURE__ */ import_jsx_runtime.jsx(Image, { className: "w-4 h-4 text-emerald-700" })
						},
						{
							id: "settings",
							label: "Site Settings",
							icon: /* @__PURE__ */ import_jsx_runtime.jsx(Settings, { className: "w-4 h-4" })
						}
					].map((tab) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						onClick: () => {
							setActiveTab(tab.id);
							setIsEditingBlog(false);
						},
						className: `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${activeTab === tab.id ? "bg-white text-[#093c23] shadow-xs" : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"}`,
						children: [tab.icon, /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: tab.label })]
					}, tab.id))
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex-1 overflow-y-auto p-6 bg-slate-50",
					children: [
						activeTab === "overview" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-6 animate-fadeIn",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-xs text-slate-400 font-semibold block uppercase",
												children: "Total Inquiries"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "text-3xl font-extrabold text-[#093c23] mt-1 font-mono",
												children: enquiries.length
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] text-emerald-600 font-medium",
												children: "Recorded via live portal"
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-xs text-slate-400 font-semibold block uppercase",
												children: "Pending Review"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "text-3xl font-extrabold text-amber-600 mt-1 font-mono",
												children: enquiries.filter((e) => e.status === "New" || e.status === "Under Review").length
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] text-slate-500 font-medium",
												children: "Awaiting commercial response"
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-xs text-slate-400 font-semibold block uppercase",
												children: "Published Articles"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "text-3xl font-extrabold text-emerald-700 mt-1 font-mono",
												children: blogPosts.filter((b) => b.isPublished).length
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] text-slate-500 font-medium",
												children: "Active on market blog"
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-xs text-slate-400 font-semibold block uppercase",
												children: "Active Minerals"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "text-3xl font-extrabold text-slate-900 mt-1 font-mono",
												children: products.length
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] text-slate-500 font-medium",
												children: "Ores, minerals & fuels"
											})
										]
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-base font-bold text-slate-900",
										children: "Latest Commercial Inquiries (RFQs)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										onClick: () => setActiveTab("enquiries"),
										className: "text-xs font-bold text-emerald-700 hover:underline cursor-pointer",
										children: "View All & Manage →"
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "divide-y divide-slate-100",
									children: enquiries.slice(0, 3).map((e) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-mono font-bold text-[#093c23]",
													children: e.id
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-slate-900 font-bold",
													children: e.product
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold",
													children: e.quantity
												})
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-slate-500 mt-0.5",
											children: [
												e.buyerName,
												" (",
												e.companyName,
												") • Destination: ",
												e.destinationPort,
												" (",
												e.shipmentTerms,
												")"
											]
										})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: `px-2.5 py-1 rounded-full text-[10px] font-bold ${e.status === "New" ? "bg-amber-100 text-amber-900" : e.status === "Commercial Offer Sent" ? "bg-emerald-100 text-emerald-900" : "bg-slate-100 text-slate-800"}`,
												children: e.status
											}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
												onClick: () => {
													setSelectedEnquiry(e);
													setActiveTab("enquiries");
												},
												className: "bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded text-xs font-medium cursor-pointer",
												children: "Details"
											})]
										})]
									}, e.id))
								})]
							})]
						}),
						activeTab === "enquiries" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-6 animate-fadeIn",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-lg font-bold text-slate-900",
										children: "Commercial Enquiries & RFQ Log"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-slate-500",
										children: "Track buyer requests, update status, and launch direct WhatsApp/Email commercial offers."
									})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										onClick: handleExportCSV,
										className: "inline-flex items-center gap-1.5 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Export CSV" })]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
											className: "w-full text-left text-xs",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", {
												className: "bg-[#093c23] text-white text-[11px] font-semibold uppercase tracking-wider",
												children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("th", {
														className: "py-3 px-4",
														children: "Ref ID"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("th", {
														className: "py-3 px-4",
														children: "Buyer & Company"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("th", {
														className: "py-3 px-4",
														children: "Product & Grade"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("th", {
														className: "py-3 px-4",
														children: "Quantity & Port"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("th", {
														className: "py-3 px-4",
														children: "Incoterms"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("th", {
														className: "py-3 px-4",
														children: "Status"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("th", {
														className: "py-3 px-4 text-right",
														children: "Actions"
													})
												] })
											}), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
												className: "divide-y divide-slate-100",
												children: enquiries.map((e) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
													className: "hover:bg-slate-50/80",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("td", {
															className: "py-3 px-4 font-mono font-bold text-[#093c23]",
															children: e.id
														}),
														/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
															className: "py-3 px-4",
															children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
																className: "font-bold text-slate-900",
																children: e.buyerName
															}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
																className: "text-slate-500 text-[11px]",
																children: e.companyName
															})]
														}),
														/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
															className: "py-3 px-4",
															children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
																className: "font-semibold text-slate-800",
																children: e.product
															}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
																className: "text-slate-500 text-[11px] truncate max-w-[150px]",
																children: e.requiredGrade
															})]
														}),
														/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
															className: "py-3 px-4",
															children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																className: "font-bold text-slate-900",
																children: e.quantity
															}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
																className: "text-slate-500 text-[11px]",
																children: e.destinationPort
															})]
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("td", {
															className: "py-3 px-4 font-mono font-semibold",
															children: e.shipmentTerms
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("td", {
															className: "py-3 px-4",
															children: /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
																value: e.status,
																onChange: (ev) => onUpdateEnquiryStatus(e.id, ev.target.value),
																className: `text-[11px] font-bold px-2 py-1 rounded-lg border focus:outline-hidden cursor-pointer ${e.status === "New" ? "bg-amber-50 text-amber-800 border-amber-300" : e.status === "Under Review" ? "bg-blue-50 text-blue-800 border-blue-300" : e.status === "Commercial Offer Sent" ? "bg-emerald-50 text-emerald-800 border-emerald-300" : "bg-slate-100 text-slate-700 border-slate-300"}`,
																children: [
																	/* @__PURE__ */ import_jsx_runtime.jsx("option", {
																		value: "New",
																		children: "New"
																	}),
																	/* @__PURE__ */ import_jsx_runtime.jsx("option", {
																		value: "Under Review",
																		children: "Under Review"
																	}),
																	/* @__PURE__ */ import_jsx_runtime.jsx("option", {
																		value: "Commercial Offer Sent",
																		children: "Commercial Offer Sent"
																	}),
																	/* @__PURE__ */ import_jsx_runtime.jsx("option", {
																		value: "Closed",
																		children: "Closed"
																	})
																]
															})
														}),
														/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
															className: "py-3 px-4 text-right space-x-1 whitespace-nowrap",
															children: [
																/* @__PURE__ */ import_jsx_runtime.jsx("button", {
																	onClick: () => setSelectedEnquiry(e),
																	className: "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 px-2.5 py-1 rounded text-xs font-bold cursor-pointer",
																	children: "View"
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("a", {
																	href: `https://wa.me/${e.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello ${e.buyerName}, this is Rich-Mount Metallic & Allied Exporters regarding your enquiry ${e.id} for ${e.product}.`)}`,
																	target: "_blank",
																	rel: "noopener noreferrer",
																	className: "bg-[#25D366]/20 hover:bg-[#25D366]/30 text-emerald-900 px-2 py-1 rounded text-xs font-bold",
																	title: "Message on WhatsApp",
																	children: "WA"
																}),
																/* @__PURE__ */ import_jsx_runtime.jsx("button", {
																	onClick: () => onDeleteEnquiry(e.id),
																	className: "text-red-500 hover:text-red-700 p-1 rounded cursor-pointer",
																	title: "Delete enquiry",
																	children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
																})
															]
														})
													]
												}, e.id))
											})]
										})
									})
								}),
								selectedEnquiry && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between pb-3 border-b border-slate-100",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h4", {
											className: "text-base font-bold text-slate-900",
											children: ["Enquiry Details: ", selectedEnquiry.id]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											onClick: () => setSelectedEnquiry(null),
											className: "text-xs text-slate-400 hover:text-slate-800",
											children: "Close Detail View"
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-slate-400 font-bold block",
												children: "Buyer Name"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-semibold text-slate-900",
												children: selectedEnquiry.buyerName
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-slate-400 font-bold block",
												children: "Company"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-semibold text-slate-900",
												children: selectedEnquiry.companyName
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-slate-400 font-bold block",
												children: "Email & Phone"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "font-semibold text-slate-900",
												children: [
													selectedEnquiry.email,
													" • ",
													selectedEnquiry.phone
												]
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "sm:col-span-3",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-slate-400 font-bold block",
													children: "Chemical / Quality Thresholds"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-mono text-[11px] text-slate-800 mt-1",
													children: selectedEnquiry.chemicalSpec
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-slate-400 font-bold block",
												children: "Sizing Requirement"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-semibold text-slate-900",
												children: selectedEnquiry.size
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-slate-400 font-bold block",
												children: "Packing Format"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-semibold text-slate-900",
												children: selectedEnquiry.packingRequirement
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-slate-400 font-bold block",
												children: "Inspection Agency"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-semibold text-slate-900",
												children: selectedEnquiry.inspectionRequirement
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "sm:col-span-3",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-slate-400 font-bold block",
													children: "Payment Terms"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-semibold text-slate-900",
													children: selectedEnquiry.paymentTerms
												})]
											}),
											selectedEnquiry.notes && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "sm:col-span-3",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-slate-400 font-bold block",
													children: "Buyer Additional Notes"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "bg-slate-50 p-2 rounded-lg text-slate-700 mt-1",
													children: selectedEnquiry.notes
												})]
											})
										]
									})]
								})
							]
						}),
						activeTab === "blog" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-6 animate-fadeIn",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-lg font-bold text-slate-900",
										children: "Industrial Blog & Market Reports"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-slate-500",
										children: "Publish whitepapers, market updates, and mineral testing guides to attract international buyers."
									})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										onClick: handleOpenNewBlog,
										className: "inline-flex items-center gap-1.5 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Create New Article" })]
									})]
								}),
								isEditingBlog ? /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
									onSubmit: handleSaveBlog,
									className: "bg-white rounded-2xl p-6 border border-emerald-200 shadow-md space-y-4",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center justify-between pb-3 border-b border-slate-100",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
												className: "font-bold text-slate-900 text-sm",
												children: blogFormData.id ? "Edit Article" : "Draft New Article"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => setIsEditingBlog(false),
												className: "text-xs text-slate-400 hover:text-slate-700",
												children: "Cancel"
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
														className: "block font-bold text-slate-700 mb-1",
														children: "Article Title *"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
														type: "text",
														value: blogFormData.title,
														onChange: (e) => setBlogFormData({
															...blogFormData,
															title: e.target.value
														}),
														placeholder: "e.g. Iron Ore Fe 55-67% Grading & International Price Dynamics",
														className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold focus:ring-2 focus:ring-emerald-600",
														required: true
													})]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block font-bold text-slate-700 mb-1",
													children: "Category"
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
													value: blogFormData.category,
													onChange: (e) => setBlogFormData({
														...blogFormData,
														category: e.target.value
													}),
													className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("option", {
															value: "Ores & Metallurgy",
															children: "Ores & Metallurgy"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("option", {
															value: "Industrial Minerals",
															children: "Industrial Minerals"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("option", {
															value: "Industrial Recycling",
															children: "Industrial Recycling"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("option", {
															value: "Renewable Fuel",
															children: "Renewable Fuel"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("option", {
															value: "Global Trade & Logistics",
															children: "Global Trade & Logistics"
														})
													]
												})] }),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block font-bold text-slate-700 mb-1",
													children: "Author Name & Role"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
													type: "text",
													value: blogFormData.author,
													onChange: (e) => setBlogFormData({
														...blogFormData,
														author: e.target.value
													}),
													className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold"
												})] }),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block font-bold text-slate-700 mb-1",
													children: "Cover Image URL"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
													type: "url",
													value: blogFormData.image,
													onChange: (e) => setBlogFormData({
														...blogFormData,
														image: e.target.value
													}),
													className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold"
												})] }),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block font-bold text-slate-700 mb-1",
													children: "Read Time"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
													type: "text",
													value: blogFormData.readTime,
													onChange: (e) => setBlogFormData({
														...blogFormData,
														readTime: e.target.value
													}),
													placeholder: "5 min read",
													className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-semibold"
												})] }),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
														className: "block font-bold text-slate-700 mb-1",
														children: "Summary / Excerpt *"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
														rows: 2,
														value: blogFormData.excerpt,
														onChange: (e) => setBlogFormData({
															...blogFormData,
															excerpt: e.target.value
														}),
														placeholder: "Brief 2-sentence summary for search and cards...",
														className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs",
														required: true
													})]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
														className: "block font-bold text-slate-700 mb-1",
														children: "Article Content (Markdown supported) *"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
														rows: 8,
														value: blogFormData.content,
														onChange: (e) => setBlogFormData({
															...blogFormData,
															content: e.target.value
														}),
														placeholder: "Use ### for headings, - for bullets, 1. for lists...",
														className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs font-mono",
														required: true
													})]
												})
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center justify-between pt-4 border-t border-slate-100",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
												className: "flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
													type: "checkbox",
													checked: blogFormData.isPublished,
													onChange: (e) => setBlogFormData({
														...blogFormData,
														isPublished: e.target.checked
													}),
													className: "rounded text-emerald-600 focus:ring-emerald-500"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Publish Immediately on Live Website" })]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "submit",
												className: "inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-6 py-2.5 rounded-full cursor-pointer shadow-xs",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Save, { className: "w-4 h-4 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Save & Publish Article" })]
											})]
										})
									]
								}) : null,
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: blogPosts.map((post) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col justify-between space-y-3",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-start justify-between gap-3",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded",
														children: post.category
													}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-[10px] text-slate-400",
														children: post.publishedDate
													})]
												}), /* @__PURE__ */ import_jsx_runtime.jsx("h4", {
													className: "font-bold text-slate-900 text-sm mt-1 leading-snug",
													children: post.title
												})] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: `text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${post.isPublished ? "bg-emerald-100 text-emerald-900" : "bg-slate-100 text-slate-600"}`,
													children: post.isPublished ? "Published" : "Draft"
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-xs text-slate-500 line-clamp-2",
												children: post.excerpt
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "pt-3 border-t border-slate-100 flex items-center justify-between text-xs",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
													className: "text-slate-400 text-[11px]",
													children: ["By ", post.author]
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
														onClick: () => handleEditBlog(post),
														className: "text-emerald-700 hover:text-emerald-900 font-bold cursor-pointer",
														children: "Edit"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
														onClick: () => onDeleteBlogPost(post.id),
														className: "text-red-500 hover:text-red-700 cursor-pointer",
														children: "Delete"
													})]
												})]
											})
										]
									}, post.id))
								})
							]
						}),
						activeTab === "products" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-6 animate-fadeIn",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-lg font-bold text-slate-900",
								children: "Product Catalog & Specification Profiles"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-slate-500",
								children: "Review the technical specifications and parameters presented to prospective buyers on the frontend."
							})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-4",
								children: products.map((p) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-start justify-between",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[10px] uppercase font-bold text-emerald-700 block",
													children: p.category
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
													className: "text-base font-bold text-[#093c23]",
													children: p.name
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "text-xs text-slate-500",
													children: p.tagline
												})
											] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "bg-lime-100 text-[#093c23] text-[10px] font-bold px-2 py-0.5 rounded-full",
												children: p.badge || "Standard"
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "bg-slate-50 p-3 rounded-xl border border-slate-200/70 text-xs space-y-1",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "font-bold text-slate-700 text-[11px] mb-1",
												children: "Key Contract Specs:"
											}), p.specs.slice(0, 3).map((s, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex justify-between text-[11px]",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
													className: "text-slate-500",
													children: [s.parameter, ":"]
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-mono font-semibold text-slate-800 truncate max-w-[170px]",
													children: s.requirement
												})]
											}, i))]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-[11px] text-slate-500 flex justify-between",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["Origin: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: p.standardOrigin?.split(",")[0] })] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["Min Order: ", /* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: p.minOrder })] })]
										})
									]
								}, p.id))
							})]
						}),
						activeTab === "logo" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "max-w-4xl bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6 animate-fadeIn",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
										className: "text-lg font-bold text-slate-900 flex items-center gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-5 h-5 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Corporate Logo & Brand Identity Studio" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-slate-500 mt-0.5",
										children: "Configure the official Richmount brand logo. Upload any image format (PNG, SVG, JPG, WebP, GIF, ICO, AVIF), connect image links, paste raw vector SVG markup, or select built-in presets."
									})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: handleResetLogo,
											className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer",
											title: "Restore default Richmount vector emblem",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5 text-slate-500" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Reset Default" })]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: handleSaveLogo,
											className: "inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer shadow-xs transition-colors",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Save, { className: "w-4 h-4 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Save & Apply Logo" })]
										})]
									})]
								}),
								saveLogoSuccess && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-3 bg-emerald-100 border border-emerald-300 text-emerald-950 rounded-xl text-xs font-bold flex items-center gap-2 animate-fadeIn",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheckBig, { className: "w-4 h-4 text-emerald-700 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Logo and branding settings updated successfully! Changes are live across the website." })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "w-3.5 h-3.5 text-emerald-700" }), "Live Website Logo Preview"]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-[11px] text-slate-500 font-medium",
											children: ["Active Height: ", /* @__PURE__ */ import_jsx_runtime.jsxs("strong", {
												className: "font-mono text-slate-900",
												children: [logoData.height, "px"]
											})]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] font-semibold text-slate-500",
												children: "1. Navbar Header (Light Background)"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between min-h-[76px] overflow-hidden",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(RichmountLogo, {
													config: logoData,
													variant: "light"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[10px] text-slate-400 hidden sm:inline",
													children: "Nav Menu Preview"
												})]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] font-semibold text-slate-500",
												children: "2. Footer (Dark Forest Green Background)"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "bg-[#052616] p-4 rounded-xl border border-emerald-950 shadow-2xs flex items-center justify-between min-h-[76px] overflow-hidden",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(RichmountLogo, {
													config: logoData,
													variant: "dark"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[10px] text-emerald-400/60 hidden sm:inline",
													children: "Footer Preview"
												})]
											})]
										})]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-4 pt-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
											className: "block text-xs font-bold text-slate-800 mb-2",
											children: "Select Logo Format & Source:"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
											children: [
												{
													id: "upload",
													label: "Upload File",
													desc: "PNG, SVG, JPG, WebP",
													icon: /* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "w-4 h-4" })
												},
												{
													id: "url",
													label: "Image URL",
													desc: "Direct Web Link",
													icon: /* @__PURE__ */ import_jsx_runtime.jsx(Link, { className: "w-4 h-4" })
												},
												{
													id: "svg",
													label: "Raw SVG Code",
													desc: "Custom XML Markup",
													icon: /* @__PURE__ */ import_jsx_runtime.jsx(Code, { className: "w-4 h-4" })
												},
												{
													id: "preset",
													label: "Richmount Presets",
													desc: "Vector Emblems",
													icon: /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4" })
												}
											].map((fmt) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => {
													setLogoFormatMode(fmt.id);
													if (fmt.id === "upload" && logoData.sourceType !== "upload") setLogoData((prev) => ({
														...prev,
														sourceType: "upload"
													}));
													else if (fmt.id === "url" && logoData.sourceType !== "url") setLogoData((prev) => ({
														...prev,
														sourceType: "url"
													}));
													else if (fmt.id === "svg" && logoData.sourceType !== "svg") setLogoData((prev) => ({
														...prev,
														sourceType: "svg"
													}));
													else if (fmt.id === "preset" && logoData.sourceType !== "preset") setLogoData((prev) => ({
														...prev,
														sourceType: "preset"
													}));
												},
												className: `flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer ${logoFormatMode === fmt.id ? "bg-emerald-50 border-emerald-600 text-emerald-950 font-bold shadow-2xs" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`,
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("div", {
														className: `p-1.5 rounded-lg mb-1 ${logoFormatMode === fmt.id ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700"}`,
														children: fmt.icon
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-xs font-bold",
														children: fmt.label
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-[10px] text-slate-400",
														children: fmt.desc
													})
												]
											}, fmt.id))
										})] }),
										logoFormatMode === "upload" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-fadeIn",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "flex items-center justify-between",
													children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
														className: "text-xs font-bold text-slate-800",
														children: "Upload Custom Logo File (Any Image Format)"
													}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
														className: "text-[11px] text-slate-500",
														children: [
															"Supports ",
															/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "PNG (transparent recommended)" }),
															", ",
															/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "SVG vector" }),
															", ",
															/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "JPG / JPEG" }),
															", ",
															/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "WebP" }),
															", ",
															/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "GIF" }),
															", ",
															/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "ICO" }),
															", and ",
															/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "AVIF" }),
															" up to 8MB."
														]
													})] })
												}),
												uploadError && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "p-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: uploadError })]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
													children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "space-y-2",
														children: [
															/* @__PURE__ */ import_jsx_runtime.jsx("label", {
																className: "block text-[11px] font-bold text-slate-700",
																children: "Main Logo (Light Background / Navbar) *"
															}),
															/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
																className: "relative border-2 border-dashed border-emerald-300 hover:border-emerald-500 rounded-xl p-4 bg-white text-center transition-colors",
																children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
																	type: "file",
																	accept: "image/*,.svg,.png,.jpg,.jpeg,.webp,.gif,.ico,.avif",
																	onChange: (e) => handleFileUpload(e, false),
																	className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer"
																}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
																	className: "flex flex-col items-center justify-center gap-1.5 pointer-events-none",
																	children: [
																		/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "w-6 h-6 text-emerald-700" }),
																		/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																			className: "text-xs font-bold text-slate-700",
																			children: "Click or Drag & Drop File"
																		}),
																		/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																			className: "text-[10px] text-slate-400",
																			children: "PNG, SVG, JPG, WebP (Max 8MB)"
																		})
																	]
																})]
															}),
															logoData.imageUrl && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
																className: "flex items-center justify-between p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-[11px]",
																children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																	className: "font-semibold text-emerald-800 truncate max-w-[200px]",
																	children: "Active Main Logo Loaded"
																}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
																	type: "button",
																	onClick: () => setLogoData((prev) => ({
																		...prev,
																		imageUrl: void 0
																	})),
																	className: "text-red-600 hover:text-red-800 font-bold cursor-pointer",
																	children: "Remove"
																})]
															})
														]
													}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "space-y-2",
														children: [
															/* @__PURE__ */ import_jsx_runtime.jsx("label", {
																className: "block text-[11px] font-bold text-slate-700",
																children: "Optional Footer Logo (Dark Green Background / White)"
															}),
															/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
																className: "relative border-2 border-dashed border-slate-300 hover:border-slate-400 rounded-xl p-4 bg-white text-center transition-colors",
																children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
																	type: "file",
																	accept: "image/*,.svg,.png,.jpg,.jpeg,.webp,.gif,.ico,.avif",
																	onChange: (e) => handleFileUpload(e, true),
																	className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer"
																}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
																	className: "flex flex-col items-center justify-center gap-1.5 pointer-events-none",
																	children: [
																		/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "w-6 h-6 text-slate-400" }),
																		/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																			className: "text-xs font-bold text-slate-700",
																			children: "Upload Inverted / White Logo"
																		}),
																		/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																			className: "text-[10px] text-slate-400",
																			children: "Optional (uses main logo if empty)"
																		})
																	]
																})]
															}),
															logoData.darkImageUrl && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
																className: "flex items-center justify-between p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-[11px]",
																children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																	className: "font-semibold text-emerald-800 truncate max-w-[200px]",
																	children: "Dark Variant Loaded"
																}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
																	type: "button",
																	onClick: () => setLogoData((prev) => ({
																		...prev,
																		darkImageUrl: void 0
																	})),
																	className: "text-red-600 hover:text-red-800 font-bold cursor-pointer",
																	children: "Remove"
																})]
															})
														]
													})]
												})
											]
										}),
										logoFormatMode === "url" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-fadeIn",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
												className: "text-xs font-bold text-slate-800",
												children: "Connect External Image URL / CDN Link"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[11px] text-slate-500",
												children: "Paste a direct URL to any hosted logo file (e.g. on CDN, AWS S3, or corporate server)."
											})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "space-y-3",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block text-[11px] font-bold text-slate-700 mb-1",
													children: "Primary Logo URL (Light Background / Navbar) *"
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
														type: "url",
														placeholder: "https://richexim.com/assets/logo.png",
														value: urlInput,
														onChange: (e) => setUrlInput(e.target.value),
														className: "flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
														type: "button",
														onClick: handleApplyUrl,
														className: "bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer",
														children: "Apply URL"
													})]
												})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block text-[11px] font-bold text-slate-700 mb-1",
													children: "Optional Dark Logo URL (Footer)"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
													type: "url",
													placeholder: "https://richexim.com/assets/logo-white.png",
													value: darkUrlInput,
													onChange: (e) => setDarkUrlInput(e.target.value),
													className: "w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono"
												})] })]
											})]
										}),
										logoFormatMode === "svg" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-fadeIn",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
												className: "text-xs font-bold text-slate-800",
												children: "Raw Vector SVG XML Code"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[11px] text-slate-500",
												children: "Paste vector code exported from Figma, Adobe Illustrator, or Inkscape. Allows infinite scaling without pixelation."
											})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
													rows: 6,
													placeholder: "<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"...\" fill=\"#093c23\" />\n</svg>",
													value: svgInput,
													onChange: (e) => setSvgInput(e.target.value),
													className: "w-full bg-white border border-slate-300 rounded-xl p-3 font-mono text-[11px]"
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center justify-between",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-[10px] text-slate-400",
														children: "Must be valid <svg> markup with viewBox attribute."
													}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
														type: "button",
														onClick: handleApplySvg,
														className: "bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer",
														children: "Apply SVG Vector"
													})]
												})]
											})]
										}),
										logoFormatMode === "preset" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-fadeIn",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
												className: "text-xs font-bold text-slate-800",
												children: "Richmount Official Vector Presets"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[11px] text-slate-500",
												children: "Select one of our bespoke vector emblems created specifically for Rich-Mount Metallic & Allied Exporters."
											})] }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
												children: [
													{
														id: "mountain",
														title: "Metallic Mountain (Default)",
														desc: "Mineral ridges, gold ingot crystal & emerald facets"
													},
													{
														id: "shield",
														title: "Industrial Hexagon Shield",
														desc: "Heavy metallurgical crest with precision geometric facets"
													},
													{
														id: "monogram",
														title: "Modern RM Monogram",
														desc: "Clean bold industrial typography with green accents"
													}
												].map((preset) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													onClick: () => handleSelectPreset(preset.id),
													className: `p-4 rounded-xl border transition-all cursor-pointer flex flex-col items-center text-center gap-2 ${logoData.sourceType === "preset" && logoData.presetId === preset.id ? "bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/30" : "bg-white border-slate-200 hover:border-slate-300"}`,
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("div", {
															className: "p-2 bg-slate-50 rounded-xl",
															children: /* @__PURE__ */ import_jsx_runtime.jsx(RichmountLogo, {
																config: {
																	...logoData,
																	sourceType: "preset",
																	presetId: preset.id,
																	showText: false
																},
																customHeight: 44
															})
														}),
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "text-xs font-bold text-slate-900 block",
															children: preset.title
														}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "text-[10px] text-slate-500 block mt-0.5",
															children: preset.desc
														})] }),
														logoData.sourceType === "preset" && logoData.presetId === preset.id && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
															className: "text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1",
															children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3 h-3" }), " Selected"]
														})
													]
												}, preset.id))
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "bg-white p-5 rounded-2xl border border-slate-200 space-y-4",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center gap-2 pb-2 border-b border-slate-100",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx(SlidersVertical, { className: "w-4 h-4 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("h4", {
														className: "text-xs font-bold text-slate-800",
														children: "Dimensions & Brand Typography Display"
													})]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
															/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
																className: "flex justify-between items-center mb-1",
																children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
																	className: "text-[11px] font-bold text-slate-700",
																	children: "Logo Height"
																}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
																	className: "text-xs font-mono font-bold text-emerald-800",
																	children: [logoData.height, " px"]
																})]
															}),
															/* @__PURE__ */ import_jsx_runtime.jsx("input", {
																type: "range",
																min: "28",
																max: "72",
																step: "2",
																value: logoData.height,
																onChange: (e) => setLogoData({
																	...logoData,
																	height: parseInt(e.target.value)
																}),
																className: "w-full accent-emerald-700 cursor-pointer"
															}),
															/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																className: "text-[10px] text-slate-400",
																children: "Recommended: 42px – 50px"
															})
														] }),
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
															className: "block text-[11px] font-bold text-slate-700 mb-1",
															children: "Brand Name"
														}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
															type: "text",
															value: logoData.brandName,
															onChange: (e) => setLogoData({
																...logoData,
																brandName: e.target.value
															}),
															className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2 font-bold text-xs"
														})] }),
														/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
															className: "block text-[11px] font-bold text-slate-700 mb-1",
															children: "Brand Subtitle"
														}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
															type: "text",
															value: logoData.brandSubline,
															onChange: (e) => setLogoData({
																...logoData,
																brandSubline: e.target.value
															}),
															className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2 text-xs font-medium"
														})] })
													]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "pt-2 flex items-center justify-between border-t border-slate-100",
													children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-xs font-bold text-slate-800 block",
														children: "Display Brand Text Beside Logo"
													}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-[10px] text-slate-500",
														children: "Turn OFF if your uploaded image already contains the company name."
													})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
														className: "relative inline-flex items-center cursor-pointer",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
															type: "checkbox",
															checked: logoData.showText,
															onChange: (e) => setLogoData({
																...logoData,
																showText: e.target.checked
															}),
															className: "sr-only peer"
														}), /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-700" })]
													})]
												})
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] text-slate-500",
												children: "Changes take effect immediately on header, footer, and modals."
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: handleResetLogo,
													className: "px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer transition-colors",
													children: "Reset Default"
												}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
													type: "button",
													onClick: handleSaveLogo,
													className: "inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-6 py-2.5 rounded-xl cursor-pointer shadow-xs transition-colors",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx(Save, { className: "w-4 h-4 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Save & Apply Logo" })]
												})]
											})]
										})
									]
								})
							]
						}),
						activeTab === "settings" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "max-w-3xl bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6 animate-fadeIn",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-lg font-bold text-slate-900",
									children: "Corporate Website Settings"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500",
									children: "Update corporate contact numbers, registered office addresses, and portal display details."
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "p-2.5 bg-emerald-600 text-white rounded-xl shrink-0",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Palette, { className: "w-5 h-5" })
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
											className: "text-xs font-bold text-slate-900",
											children: "Brand Logo & Formats (Richmount Logo)"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-[11px] text-slate-600",
											children: "Upload your logo file (PNG, SVG, JPG, WebP), paste URLs, or configure vector dimensions."
										})] })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setActiveTab("logo"),
										className: "inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer shrink-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Open Logo Studio" }), /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "w-3.5 h-3.5 text-lime-400" })]
									})]
								}),
								saveSettingsSuccess && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "p-3 bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheckBig, { className: "w-4 h-4 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Company profile and contact details updated successfully!" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
									onSubmit: handleSaveSettings,
									className: "space-y-4 text-xs",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block font-bold text-slate-700 mb-1",
												children: "Customer Care Phone"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "text",
												value: settingsData.customerCare,
												onChange: (e) => setSettingsData({
													...settingsData,
													customerCare: e.target.value
												}),
												className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold"
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block font-bold text-slate-700 mb-1",
												children: "WhatsApp Desk Number"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "text",
												value: settingsData.whatsApp,
												onChange: (e) => setSettingsData({
													...settingsData,
													whatsApp: e.target.value
												}),
												className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold"
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block font-bold text-slate-700 mb-1",
												children: "Official Inquiry Email"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "email",
												value: settingsData.email,
												onChange: (e) => setSettingsData({
													...settingsData,
													email: e.target.value
												}),
												className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-semibold"
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block font-bold text-slate-700 mb-1",
												children: "GST Registration Number"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "text",
												value: settingsData.gst,
												onChange: (e) => setSettingsData({
													...settingsData,
													gst: e.target.value
												}),
												className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono font-semibold"
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block font-bold text-slate-700 mb-1",
													children: "Registered Office Address (Alleppey, Kerala)"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
													rows: 2,
													value: settingsData.registeredOffice.address,
													onChange: (e) => setSettingsData({
														...settingsData,
														registeredOffice: {
															...settingsData.registeredOffice,
															address: e.target.value
														}
													}),
													className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5"
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block font-bold text-slate-700 mb-1",
													children: "Biomass Facility Address (Davanagere, Karnataka)"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
													rows: 2,
													value: settingsData.biomassFacility.address,
													onChange: (e) => setSettingsData({
														...settingsData,
														biomassFacility: {
															...settingsData.biomassFacility,
															address: e.target.value
														}
													}),
													className: "w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5"
												})]
											})
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "pt-4 border-t border-slate-100 flex justify-end",
										children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "submit",
											className: "inline-flex items-center gap-2 bg-[#093c23] hover:bg-[#062917] text-white text-xs font-bold px-6 py-3 rounded-full cursor-pointer shadow-xs",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Save, { className: "w-4 h-4 text-lime-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Save Company Settings" })]
										})
									})]
								})
							]
						})
					]
				})
			]
		})
	});
};
// src/App.tsx
function App() {
	const [products, setProducts] = import_react.useState(INITIAL_PRODUCTS);
	const [blogPosts, setBlogPosts] = import_react.useState(INITIAL_BLOG_POSTS);
	const [enquiries, setEnquiries] = import_react.useState(INITIAL_ENQUIRIES);
	const [companyInfo, setCompanyInfo] = import_react.useState(COMPANY_INFO);
	const [selectedProduct, setSelectedProduct] = import_react.useState(null);
	const [selectedBlog, setSelectedBlog] = import_react.useState(null);
	const [isAdminOpen, setIsAdminOpen] = import_react.useState(false);
	const [rfqPrefillProduct, setRfqPrefillProduct] = import_react.useState("Iron Ore & Its Products");
	const [activeCategoryFilter, setActiveCategoryFilter] = import_react.useState("all");
	import_react.useEffect(() => {
		fetchSiteContent().then((res) => {
			if (res.companyInfo) setCompanyInfo(res.companyInfo);
			if (res.products && res.products.length > 0) setProducts(res.products);
			if (res.blogPosts && res.blogPosts.length > 0) setBlogPosts(res.blogPosts);
		});
		fetchEnquiriesFromApi().then((enqs) => {
			if (enqs && enqs.length > 0) setEnquiries(enqs);
		});
	}, []);
	const handleOpenRFQ = (productName) => {
		if (productName) setRfqPrefillProduct(productName);
		const rfqElement = document.getElementById("rfq");
		if (rfqElement) rfqElement.scrollIntoView({ behavior: "smooth" });
	};
	const handleEnquirySubmitted = async (newEnquiry) => {
		setEnquiries((prev) => [newEnquiry, ...prev]);
		await submitEnquiryToApi(newEnquiry);
	};
	const handleUpdateEnquiryStatus = async (id, newStatus) => {
		setEnquiries((prev) => prev.map((e) => e.id === id ? {
			...e,
			status: newStatus
		} : e));
		await updateEnquiryStatusInApi(id, newStatus);
	};
	const handleDeleteEnquiry = async (id) => {
		setEnquiries((prev) => prev.filter((e) => e.id !== id));
		await deleteEnquiryInApi(id);
	};
	const handleAddBlogPost = async (post) => {
		setBlogPosts((prev) => [post, ...prev]);
		await saveBlogPostInApi(post);
	};
	const handleUpdateBlogPost = async (updated) => {
		setBlogPosts((prev) => prev.map((b) => b.id === updated.id ? updated : b));
		await saveBlogPostInApi(updated);
	};
	const handleDeleteBlogPost = async (id) => {
		setBlogPosts((prev) => prev.filter((b) => b.id !== id));
		await deleteBlogPostInApi(id);
	};
	const handleUpdateProduct = async (updated) => {
		setProducts((prev) => prev.map((p) => p.id === updated.id ? updated : p));
		await saveProductInApi(updated);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-200 selection:text-emerald-900",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Navbar, {
				onOpenRFQ: (prodName) => handleOpenRFQ(prodName),
				onOpenAdmin: () => setIsAdminOpen(true),
				enquiriesCount: enquiries.length,
				companyInfo,
				onSelectCategory: (cat) => {
					setActiveCategoryFilter(cat);
					const el = document.getElementById("products");
					if (el) el.scrollIntoView({ behavior: "smooth" });
				}
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Hero, { onOpenRFQ: () => handleOpenRFQ() }),
			/* @__PURE__ */ import_jsx_runtime.jsx(ValuePillars, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(AboutSection, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(IndustriesSection, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ProductsSection, {
				products,
				onSelectProduct: (product) => setSelectedProduct(product),
				onOpenRFQForProduct: (productName) => handleOpenRFQ(productName),
				activeCategoryFilter,
				setActiveCategoryFilter
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(StatsBanner, { onOpenRFQ: () => handleOpenRFQ() }),
			/* @__PURE__ */ import_jsx_runtime.jsx(QualitySection, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ExportMatrixSection, { onOpenRFQ: () => handleOpenRFQ() }),
			/* @__PURE__ */ import_jsx_runtime.jsx(WhyUsSection, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(BlogSection, {
				posts: blogPosts,
				onSelectPost: (post) => setSelectedBlog(post)
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(RFQSection, {
				products,
				prefilledProduct: rfqPrefillProduct,
				onEnquirySubmitted: handleEnquirySubmitted
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ContactSection, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Footer, {
				onOpenRFQ: () => handleOpenRFQ(),
				onOpenAdmin: () => setIsAdminOpen(true),
				companyInfo
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ChatWidget, { onOpenRFQForProduct: (productName) => handleOpenRFQ(productName) }),
			/* @__PURE__ */ import_jsx_runtime.jsx(ProductDetailModal, {
				product: selectedProduct,
				onClose: () => setSelectedProduct(null),
				onOpenRFQForProduct: (productName) => handleOpenRFQ(productName)
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(BlogDetailModal, {
				post: selectedBlog,
				onClose: () => setSelectedBlog(null),
				onOpenRFQ: () => handleOpenRFQ()
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(AdminPanel, {
				isOpen: isAdminOpen,
				onClose: () => setIsAdminOpen(false),
				enquiries,
				onUpdateEnquiryStatus: handleUpdateEnquiryStatus,
				onDeleteEnquiry: handleDeleteEnquiry,
				blogPosts,
				onAddBlogPost: handleAddBlogPost,
				onUpdateBlogPost: handleUpdateBlogPost,
				onDeleteBlogPost: handleDeleteBlogPost,
				products,
				onUpdateProduct: handleUpdateProduct,
				companyInfo,
				onUpdateCompanyInfo: setCompanyInfo
			})
		]
	});
}
// src/main.tsx
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ import_jsx_runtime.jsx(import_react.StrictMode, { children: /* @__PURE__ */ import_jsx_runtime.jsx(App, {}) }));
