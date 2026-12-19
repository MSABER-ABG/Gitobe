;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="00a36531-9577-cd60-b6fb-0a302dc9885f")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,257828,522479,e=>{"use strict";var t=e.i(189280);e.i(868681);var i=e.i(5578),r=e.i(524669),n=e.i(76810),o=e.i(943772),a=e.i(927371),s=e.i(915301),u=e.i(625945),c=e.i(556034),d=e.i(698377),l=e.i(850438),p=e.i(533879),f=e.i(686384),m=e.i(356776),h=e.i(126452);function I(e,i,n,o){var a=i.data,u=(0,t.z)(i,["data"]),c=n.data,d=(0,t.z)(n,["data"]);return(0,r.U)(u,d)&&function e(t,i,n,o){if(i===n)return!0;var a=new Set;return t.selections.every(function(t){if(a.has(t)||(a.add(t),!(0,h.o)(t,o.variables)||y(t)))return!0;if((0,m.C)(t)){var s=(0,m.B)(t),u=i&&i[s],c=n&&n[s],d=t.selectionSet;if(!d)return(0,r.U)(u,c);var l=Array.isArray(u),p=Array.isArray(c);if(l!==p)return!1;if(l&&p){var I=u.length;if(c.length!==I)return!1;for(var $=0;$<I;++$)if(!e(d,u[$],c[$],o))return!1;return!0}return e(d,u,c,o)}var g=(0,f.I)(t,o.fragmentMap);if(g)return!!y(g)||e(g.selectionSet,i,n,o)})}((0,s.j)(e).selectionSet,a,c,{fragmentMap:(0,f.a)((0,s.x)(e)),variables:o})}function y(e){return!!e.directives&&e.directives.some($)}function $(e){return"nonreactive"===e.name.value}e.s(["f",0,I],522479),e.i(606775);var g=e.i(898173),v=e.i(369547),k=Object.assign,b=Object.hasOwnProperty,w=function(e){function u(i){var r=i.queryManager,n=i.queryInfo,o=i.options,a=this,c=u.inactiveOnCreation.getValue();(a=e.call(this,function(e){a._getOrCreateQuery();try{var t=e._subscription._observer;t&&!t.error&&(t.error=D)}catch(e){}var i=!a.observers.size;a.observers.add(e);var r=a.last;return r&&r.error?e.error&&e.error(r.error):r&&r.result&&e.next&&e.next(a.maskResult(r.result)),i&&a.reobserve().catch(function(){}),function(){a.observers.delete(e)&&!a.observers.size&&a.tearDownQuery()}})||this).observers=new Set,a.subscriptions=new Set,a.dirty=!1,a._getOrCreateQuery=function(){return c&&(r.queries.set(a.queryId,n),c=!1),a.queryManager.getOrCreateQuery(a.queryId)},a.queryInfo=n,a.queryManager=r,a.waitForOwnResult=S(o.fetchPolicy),a.isTornDown=!1,a.subscribeToMore=a.subscribeToMore.bind(a),a.maskResult=a.maskResult.bind(a);var d=r.defaultOptions.watchQuery,l=(void 0===d?{}:d).fetchPolicy,p=void 0===l?"cache-first":l,f=o.fetchPolicy,m=void 0===f?p:f,h=o.initialFetchPolicy,I=void 0===h?"standby"===m?p:m:h;a.options=(0,t.u)((0,t.u)({},o),{initialFetchPolicy:I,fetchPolicy:m}),a.queryId=n.queryId||r.generateQueryId();var y=(0,s.L)(a.query);return a.queryName=y&&y.name&&y.name.value,a}return(0,t.w)(u,e),Object.defineProperty(u.prototype,"query",{get:function(){return this.lastQuery||this.options.query},enumerable:!1,configurable:!0}),Object.defineProperty(u.prototype,"variables",{get:function(){return this.options.variables},enumerable:!1,configurable:!0}),u.prototype.result=function(){var e=this;return!1!==globalThis.__DEV__&&(0,v.J)("observableQuery.result",function(){!1!==globalThis.__DEV__&&i.k.warn(23)}),new Promise(function(t,i){var r={next:function(i){t(i),e.observers.delete(r),e.observers.size||e.queryManager.removeQuery(e.queryId),setTimeout(function(){n.unsubscribe()},0)},error:i},n=e.subscribe(r)})},u.prototype.resetDiff=function(){this.queryInfo.resetDiff()},u.prototype.getCurrentFullResult=function(e){var i=this;void 0===e&&(e=!0);var o=(0,v.K)("getLastResult",function(){return i.getLastResult(!0)}),a=this.queryInfo.networkStatus||o&&o.networkStatus||n.L.ready,s=(0,t.u)((0,t.u)({},o),{loading:(0,n.j)(a),networkStatus:a}),u=this.options.fetchPolicy,c=void 0===u?"cache-first":u;if(S(c)||this.queryManager.getDocumentInfo(this.query).hasForcedResolvers);else if(this.waitForOwnResult)this.queryInfo.updateWatch();else{var d=this.queryInfo.getDiff();(d.complete||this.options.returnPartialData)&&(s.data=d.result),(0,r.R)(s.data,{})&&(s.data=void 0),d.complete?(delete s.partial,d.complete&&s.networkStatus===n.L.loading&&("cache-first"===c||"cache-only"===c)&&(s.networkStatus=n.L.ready,s.loading=!1)):s.partial=!0,s.networkStatus===n.L.ready&&(s.error||s.errors)&&(s.networkStatus=n.L.error),!1===globalThis.__DEV__||d.complete||this.options.partialRefetch||s.loading||s.data||s.error||T(d.missing)}return e&&this.updateLastResult(s),s},u.prototype.getCurrentResult=function(e){return void 0===e&&(e=!0),this.maskResult(this.getCurrentFullResult(e))},u.prototype.isDifferentFromLastResult=function(e,t){if(!this.last)return!0;var i=this.queryManager.getDocumentInfo(this.query),n=this.queryManager.dataMasking,o=n?i.nonReactiveQuery:this.query;return(n||i.hasNonreactiveDirective?!I(o,this.last.result,e,this.variables):!(0,r.R)(this.last.result,e))||t&&!(0,r.R)(this.last.variables,t)},u.prototype.getLast=function(e,t){var i=this.last;if(i&&i[e]&&(!t||(0,r.R)(i.variables,this.variables)))return i[e]},u.prototype.getLastResult=function(e){return!1!==globalThis.__DEV__&&(0,v.J)("getLastResult",function(){!1!==globalThis.__DEV__&&i.k.warn(24)}),this.getLast("result",e)},u.prototype.getLastError=function(e){return!1!==globalThis.__DEV__&&(0,v.J)("getLastError",function(){!1!==globalThis.__DEV__&&i.k.warn(25)}),this.getLast("error",e)},u.prototype.resetLastResults=function(){!1!==globalThis.__DEV__&&(0,v.J)("resetLastResults",function(){!1!==globalThis.__DEV__&&i.k.warn(26)}),delete this.last,this.isTornDown=!1},u.prototype.resetQueryStoreErrors=function(){!1!==globalThis.__DEV__&&!1!==globalThis.__DEV__&&i.k.warn(27),this.queryManager.resetErrors(this.queryId)},u.prototype.refetch=function(e){var o,a={pollInterval:0};if("no-cache"===this.options.fetchPolicy?a.fetchPolicy="no-cache":a.fetchPolicy="network-only",!1!==globalThis.__DEV__&&e&&b.call(e,"variables")){var u=(0,s.N)(this.query),c=u.variableDefinitions;c&&c.some(function(e){return"variables"===e.variable.name.value})||!1===globalThis.__DEV__||i.k.warn(28,e,(null==(o=u.name)?void 0:o.value)||u)}return e&&!(0,r.R)(this.options.variables,e)&&(a.variables=this.options.variables=(0,t.u)((0,t.u)({},this.options.variables),e)),this.queryInfo.resetLastWrite(),this.reobserve(a,n.L.refetch)},u.prototype.fetchMore=function(e){var r=this,o=(0,t.u)((0,t.u)({},e.query?e:(0,t.u)((0,t.u)((0,t.u)((0,t.u)({},this.options),{query:this.options.query}),e),{variables:(0,t.u)((0,t.u)({},this.options.variables),e.variables)})),{fetchPolicy:"no-cache"});o.query=this.transformDocument(o.query);var a=this.queryManager.generateQueryId();this.lastQuery=e.query?this.transformDocument(this.options.query):o.query;var s=this.queryInfo,u=s.networkStatus;s.networkStatus=n.L.fetchMore,o.notifyOnNetworkStatusChange&&this.observe();var c=new Set,d=null==e?void 0:e.updateQuery,l="no-cache"!==this.options.fetchPolicy;return l||(0,i.k)(d,29),this.queryManager.fetchQuery(a,o,n.L.fetchMore).then(function(i){if(r.queryManager.removeQuery(a),s.networkStatus===n.L.fetchMore&&(s.networkStatus=u),l)r.queryManager.cache.batch({update:function(t){var n=e.updateQuery;n?t.updateQuery({query:r.query,variables:r.variables,returnPartialData:!0,optimistic:!1},function(e){return n(e,{fetchMoreResult:i.data,variables:o.variables})}):t.writeQuery({query:o.query,variables:o.variables,data:i.data})},onWatchUpdated:function(e){c.add(e.query)}});else{var p=r.getLast("result"),f=d(p.data,{fetchMoreResult:i.data,variables:o.variables});r.reportResult((0,t.u)((0,t.u)({},p),{networkStatus:u,loading:(0,n.j)(u),data:f}),r.variables)}return r.maskResult(i)}).finally(function(){l&&!c.has(r.query)&&r.reobserveCacheFirst()})},u.prototype.subscribeToMore=function(e){var r=this,n=this.queryManager.startGraphQLSubscription({query:e.document,variables:e.variables,context:e.context}).subscribe({next:function(i){var n=e.updateQuery;n&&r.updateQuery(function(e,r){return n(e,(0,t.u)({subscriptionData:i},r))})},error:function(t){e.onError?e.onError(t):!1!==globalThis.__DEV__&&i.k.error(30,t)}});return this.subscriptions.add(n),function(){r.subscriptions.delete(n)&&n.unsubscribe()}},u.prototype.setOptions=function(e){return!1!==globalThis.__DEV__&&((0,v.d)(e,"canonizeResults","setOptions"),(0,v.J)("setOptions",function(){!1!==globalThis.__DEV__&&i.k.warn(31)})),this.reobserve(e)},u.prototype.silentSetOptions=function(e){var t=(0,a.f)(this.options,e||{});k(this.options,t)},u.prototype.setVariables=function(e){var t=this;return(0,r.R)(this.variables,e)?this.observers.size?(0,v.K)("observableQuery.result",function(){return t.result()}):Promise.resolve():(this.options.variables=e,this.observers.size)?this.reobserve({fetchPolicy:this.options.initialFetchPolicy,variables:e},n.L.setVariables):Promise.resolve()},u.prototype.updateQuery=function(e){var t=this.queryManager,i=t.cache.diff({query:this.options.query,variables:this.variables,returnPartialData:!0,optimistic:!1}),r=i.result,n=i.complete,o=e(r,{variables:this.variables,complete:!!n,previousData:r});o&&(t.cache.writeQuery({query:this.options.query,data:o,variables:this.variables}),t.broadcastQueries())},u.prototype.startPolling=function(e){this.options.pollInterval=e,this.updatePolling()},u.prototype.stopPolling=function(){this.options.pollInterval=0,this.updatePolling()},u.prototype.applyNextFetchPolicy=function(e,t){if(t.nextFetchPolicy){var i=t.fetchPolicy,r=void 0===i?"cache-first":i,n=t.initialFetchPolicy,o=void 0===n?r:n;"standby"===r||("function"==typeof t.nextFetchPolicy?t.fetchPolicy=t.nextFetchPolicy(r,{reason:e,options:t,observable:this,initialFetchPolicy:o}):"variables-changed"===e?t.fetchPolicy=o:t.fetchPolicy=t.nextFetchPolicy)}return t.fetchPolicy},u.prototype.fetch=function(e,t,i){var r=this._getOrCreateQuery();return r.setObservableQuery(this),this.queryManager.fetchConcastWithInfo(r,e,t,i)},u.prototype.updatePolling=function(){var e=this;if(!this.queryManager.ssrMode){var t=this.pollingInfo,r=this.options.pollInterval;if(!r||!this.hasObservers()){t&&(clearTimeout(t.timeout),delete this.pollingInfo);return}if(!t||t.interval!==r){(0,i.k)(r,32),(t||(this.pollingInfo={})).interval=r;var o=function(){var t,i;e.pollingInfo&&((0,n.j)(e.queryInfo.networkStatus)||(null==(i=(t=e.options).skipPollAttempt)?void 0:i.call(t))?a():e.reobserve({fetchPolicy:"no-cache"===e.options.initialFetchPolicy?"no-cache":"network-only"},n.L.poll).then(a,a))},a=function(){var t=e.pollingInfo;t&&(clearTimeout(t.timeout),t.timeout=setTimeout(o,t.interval))};a()}}},u.prototype.updateLastResult=function(e,i){var n=this;void 0===i&&(i=this.variables);var a=(0,v.K)("getLastError",function(){return n.getLastError()});return a&&this.last&&!(0,r.R)(i,this.last.variables)&&(a=void 0),this.last=(0,t.u)({result:this.queryManager.assumeImmutableResults?e:(0,o.f)(e),variables:i},a?{error:a}:null)},u.prototype.reobserveAsConcast=function(e,i){var o=this;this.isTornDown=!1;var s=i===n.L.refetch||i===n.L.fetchMore||i===n.L.poll,u=this.options.variables,c=this.options.fetchPolicy,d=(0,a.f)(this.options,e||{}),l=s?d:k(this.options,d),f=this.transformDocument(l.query);this.lastQuery=f,!s&&(this.updatePolling(),e&&e.variables&&!(0,r.R)(e.variables,u)&&"standby"!==l.fetchPolicy&&(l.fetchPolicy===c||"function"==typeof l.nextFetchPolicy)&&(this.applyNextFetchPolicy("variables-changed",l),void 0===i&&(i=n.L.setVariables))),this.waitForOwnResult&&(this.waitForOwnResult=S(l.fetchPolicy));var m=function(){o.concast===y&&(o.waitForOwnResult=!1)},h=l.variables&&(0,t.u)({},l.variables),I=this.fetch(l,i,f),y=I.concast,$=I.fromLink,g={next:function(e){(0,r.R)(o.variables,h)&&(m(),o.reportResult(e,h))},error:function(e){(0,r.R)(o.variables,h)&&((0,p.N)(e)||(e=new p.o({networkError:e})),m(),o.reportError(e,h))}};return s||!$&&this.concast||(this.concast&&this.observer&&this.concast.removeObserver(this.observer),this.concast=y,this.observer=g),y.addObserver(g),y},u.prototype.reobserve=function(e,t){return(0,l.f)(this.reobserveAsConcast(e,t).promise.then(this.maskResult))},u.prototype.resubscribeAfterError=function(){for(var e=this,t=[],i=0;i<arguments.length;i++)t[i]=arguments[i];var r=this.last;(0,v.K)("resetLastResults",function(){return e.resetLastResults()});var n=this.subscribe.apply(this,t);return this.last=r,n},u.prototype.observe=function(){this.reportResult(this.getCurrentFullResult(!1),this.variables)},u.prototype.reportResult=function(e,t){var i=this,r=(0,v.K)("getLastError",function(){return i.getLastError()}),n=this.isDifferentFromLastResult(e,t);(r||!e.partial||this.options.returnPartialData)&&this.updateLastResult(e,t),(r||n)&&(0,c.f)(this.observers,"next",this.maskResult(e))},u.prototype.reportError=function(e,i){var r=this,o=(0,t.u)((0,t.u)({},(0,v.K)("getLastResult",function(){return r.getLastResult()})),{error:e,errors:e.graphQLErrors,networkStatus:n.L.error,loading:!1});this.updateLastResult(o,i),(0,c.f)(this.observers,"error",this.last.error=e)},u.prototype.hasObservers=function(){return this.observers.size>0},u.prototype.tearDownQuery=function(){this.isTornDown||(this.concast&&this.observer&&(this.concast.removeObserver(this.observer),delete this.concast,delete this.observer),this.stopPolling(),this.subscriptions.forEach(function(e){return e.unsubscribe()}),this.subscriptions.clear(),this.queryManager.stopQuery(this.queryId),this.observers.clear(),this.isTornDown=!0)},u.prototype.transformDocument=function(e){return this.queryManager.transform(e)},u.prototype.maskResult=function(e){return e&&"data"in e?(0,t.u)((0,t.u)({},e),{data:this.queryManager.maskOperation({document:this.query,data:e.data,fetchPolicy:this.options.fetchPolicy,id:this.queryId})}):e},u.prototype.resetNotifications=function(){this.cancelNotifyTimeout(),this.dirty=!1},u.prototype.cancelNotifyTimeout=function(){this.notifyTimeout&&(clearTimeout(this.notifyTimeout),this.notifyTimeout=void 0)},u.prototype.scheduleNotify=function(){var e=this;!this.dirty&&(this.dirty=!0,this.notifyTimeout||(this.notifyTimeout=setTimeout(function(){return e.notify()},0)))},u.prototype.notify=function(){this.cancelNotifyTimeout(),this.dirty&&("cache-only"==this.options.fetchPolicy||"cache-and-network"==this.options.fetchPolicy||!(0,n.j)(this.queryInfo.networkStatus))&&(this.queryInfo.getDiff().fromOptimisticTransaction?this.observe():this.reobserveCacheFirst()),this.dirty=!1},u.prototype.reobserveCacheFirst=function(){var e=this.options,t=e.fetchPolicy,i=e.nextFetchPolicy;return"cache-and-network"===t||"network-only"===t?this.reobserve({fetchPolicy:"cache-first",nextFetchPolicy:function(e,r){return(this.nextFetchPolicy=i,"function"==typeof this.nextFetchPolicy)?this.nextFetchPolicy(e,r):t}}):this.reobserve()},u.inactiveOnCreation=new g.f,u}(u.f);function D(e){!1!==globalThis.__DEV__&&i.k.error(33,e.message,e.stack)}function T(e){!1!==globalThis.__DEV__&&e&&!1!==globalThis.__DEV__&&i.k.debug(34,e)}function S(e){return"network-only"===e||"no-cache"===e||"standby"===e}(0,d.f)(w),e.s(["L",0,w,"y",0,T],257828)},76810,943772,e=>{"use strict";(t=i||(i={}))[t.loading=1]="loading",t[t.setVariables=2]="setVariables",t[t.fetchMore=3]="fetchMore",t[t.refetch=4]="refetch",t[t.poll=6]="poll",t[t.ready=7]="ready",t[t.error=8]="error",e.s(["L",0,i,"j",0,function(e){return!!e&&e<7}],76810);var t,i,r=Object.prototype.toString;e.s(["f",0,function(e){return function e(t,i){switch(r.call(t)){case"[object Array]":if((i=i||new Map).has(t))return i.get(t);var n=t.slice(0);return i.set(t,n),n.forEach(function(t,r){n[r]=e(t,i)}),n;case"[object Object]":if((i=i||new Map).has(t))return i.get(t);var o=Object.create(Object.getPrototypeOf(t));return i.set(t,o),Object.keys(t).forEach(function(r){o[r]=e(t[r],i)}),o;default:return t}}(e)}],943772)},533879,e=>{"use strict";var t=e.i(189280);e.i(868681);var i=e.i(130101),r=Symbol(),n=function(e){var r=(0,t.p)((0,t.p)((0,t.p)([],e.graphQLErrors,!0),e.clientErrors,!0),e.protocolErrors,!0);return e.networkError&&r.push(e.networkError),r.map(function(e){return(0,i.f)(e)&&e.message||"Error message not found."}).join("\n")},o=function(e){function i(r){var o=r.graphQLErrors,a=r.protocolErrors,s=r.clientErrors,u=r.networkError,c=r.errorMessage,d=r.extraInfo,l=e.call(this,c)||this;return l.name="ApolloError",l.graphQLErrors=o||[],l.protocolErrors=a||[],l.clientErrors=s||[],l.networkError=u||null,l.message=c||n(l),l.extraInfo=d,l.cause=(0,t.p)((0,t.p)((0,t.p)([u],o||[],!0),a||[],!0),s||[],!0).find(function(e){return!!e})||null,l.__proto__=i.prototype,l}return(0,t.w)(i,e),i}(Error);e.s(["o",0,o,"u",0,r,"O",0,function(e){return!!e.extensions&&Array.isArray(e.extensions[r])},"N",0,function(e){return e.hasOwnProperty("graphQLErrors")}])},521805,e=>{"use strict";var t=e.i(811818),i=e.i(223289);e.i(868681);var r=e.i(5578),n=i.Z?Symbol.for("__APOLLO_CONTEXT__"):"__APOLLO_CONTEXT__";e.s(["f",0,function(){(0,r.k)("createContext"in t,69);var e=t.createContext[n];return e||(Object.defineProperty(t.createContext,n,{value:e=t.createContext({}),enumerable:!1,writable:!1,configurable:!0}),e.displayName="ApolloContext"),e}])},701151,693641,631409,628775,e=>{"use strict";var t=Symbol.for("apollo.skipToken");function i(e){return"status"in e||(e.status="pending",e.then(function(t){"pending"===e.status&&(e.status="fulfilled",e.value=t)},function(t){"pending"===e.status&&(e.status="rejected",e.reason=t)})),e}e.s(["f",0,t],701151),e.s(["Y",0,function(e){var t=Promise.resolve(e);return t.status="fulfilled",t.value=e,t},"B",0,function(e){var t=Promise.reject(e);return t.catch(function(){}),t.status="rejected",t.reason=e,t},"T",0,i],693641);var r=e.i(811818),n=r.use||function(e){var t=i(e);switch(t.status){case"pending":throw t;case"rejected":throw t.reason;case"fulfilled":return t.value}};e.s(["f",0,n],631409);var o=e.i(524669);e.s(["f",0,function(e,t){var i=r.useRef(void 0);return i.current&&(0,o.R)(i.current.deps,t)||(i.current={value:e(),deps:t}),i.current.value}],628775)},98926,e=>{"use strict";e.i(868681);var t=e.i(5578),i=e.i(811818),r=e.i(521805);e.s(["f",0,function(e){var n=i.useContext((0,r.f)()),o=e||n.client;return(0,t.k)(!!o,78),o}])},877341,97046,432171,e=>{"use strict";var t,i=e.i(189280),r=e.i(811818),n=e.i(669570);e.i(868681);var o=e.i(5578),a=e.i(632854),s=e.i(524669),u=e.i(521805),c=e.i(533879),d=e.i(257828),l=e.i(76810),p=e.i(660601),f=e.i(98926),m=e.i(927371),h=e.i(242419),I=e.i(511922),y=e.i(250026),$=Symbol.for("apollo.hook.wrappers");function g(e,t,i){var r=i.queryManager,n=r&&r[$],o=n&&n[e];return o?o(t):t}e.s(["f",0,g],97046);var v=e.i(369547),k=Object.prototype.hasOwnProperty;function b(){}var w=Symbol();function D(e,t){!1!==globalThis.__DEV__&&((0,y.f)(t,"canonizeResults","useQuery"),(0,y.f)(t,"partialRefetch","useQuery"),(0,y.f)(t,"defaultOptions","useQuery","Pass the options directly to the hook instead."),(0,y.f)(t,"onCompleted","useQuery","If your `onCompleted` callback sets local state, switch to use derived state using `data` returned from the hook instead. Use `useEffect` to perform side-effects as a result of updates to `data`."),(0,y.f)(t,"onError","useQuery","If your `onError` callback sets local state, switch to use derived state using `data`, `error` or `errors` returned from the hook instead. Use `useEffect` if you need to perform side-effects as a result of updates to `data`, `error` or `errors`."));var n=T(e,t),o=n.result,a=n.obsQueryFields;return r.useMemo(function(){return(0,i.u)((0,i.u)({},o),a)},[o,a])}function T(e,t){var n,c,m,h,I,y,$,g,D,T,E,A,R,M,x,G,U,L,q,B,V,j,W=(0,f.f)(t.client),z=r.useContext((0,u.f)()).renderPromises,K=!!z,Q=W.disableNetworkFetches,Y=!1!==t.ssr&&!t.skip,J=t.partialRefetch,H=S(W,e,t,K),X=function(e,t,n,o,a){function s(i){var r;return(0,p.A)(t,p.R.Query),{client:e,query:t,observable:o&&o.getSSRObservable(a())||d.L.inactiveOnCreation.withValue(!o,function(){return(0,v.K)(["canonizeResults","partialRefetch"],function(){return e.watchQuery(_(void 0,e,n,a()))})}),resultData:{previousData:null==(r=null==i?void 0:i.resultData.current)?void 0:r.data}}}var u=r.useState(s),c=u[0],l=u[1];function f(e){Object.assign(c.observable,((t={})[w]=e,t));var t,r,n=c.resultData;l((0,i.u)((0,i.u)({},c),{query:e.query,resultData:Object.assign(n,{previousData:(null==(r=n.current)?void 0:r.data)||n.previousData,current:void 0})}))}if(e!==c.client||t!==c.query){var m=s(c);return l(m),[m,f]}return[c,f]}(W,e,t,z,H),Z=X[0],ee=Z.observable,et=Z.resultData,ei=X[1],er=H(ee);n=et,c=ee,m=W,h=t,I=er,c[w]&&!(0,s.R)(c[w],I)&&(c.reobserve(_(c,m,h,I)),n.previousData=(null==(y=n.current)?void 0:y.data)||n.previousData,n.current=void 0),c[w]=I;var en=r.useMemo(function(){var e;return{refetch:(e=ee).refetch.bind(e),reobserve:function(){for(var t=[],i=0;i<arguments.length;i++)t[i]=arguments[i];return!1!==globalThis.__DEV__&&!1!==globalThis.__DEV__&&o.k.warn(83),e.reobserve.apply(e,t)},fetchMore:e.fetchMore.bind(e),updateQuery:e.updateQuery.bind(e),startPolling:e.startPolling.bind(e),stopPolling:e.stopPolling.bind(e),subscribeToMore:e.subscribeToMore.bind(e)}},[ee]);return $=ee,g=z,D=Y,g&&D&&(g.registerSSRObservable($),$.getCurrentResult().loading&&g.addObservableQueryPromise($)),{result:(T=et,E=ee,A=W,R=t,M=er,x=Q,G=J,U=K,L={onCompleted:t.onCompleted||b,onError:t.onError||b},q=r.useRef(L),r.useEffect(function(){q.current=L}),B=(U||x)&&!1===R.ssr&&!R.skip?N:R.skip||"standby"===M.fetchPolicy?O:void 0,V=T.previousData,j=r.useMemo(function(){return B&&P(B,V,E,A)},[A,E,B,V]),(0,a.f)(r.useCallback(function(e){if(U)return function(){};var t=function(){var t=T.current,i=E.getCurrentResult();t&&t.loading===i.loading&&t.networkStatus===i.networkStatus&&(0,s.R)(t.data,i.data)||F(i,T,E,A,G,e,q.current)},i=function(n){if(r.current.unsubscribe(),r.current=E.resubscribeAfterError(t,i),!k.call(n,"graphQLErrors"))throw n;var o=T.current;(!o||o&&o.loading||!(0,s.R)(n,o.error))&&F({data:o&&o.data,error:n,loading:!1,networkStatus:l.L.error},T,E,A,G,e,q.current)},r={current:E.subscribe(t,i)};return function(){setTimeout(function(){return r.current.unsubscribe()})}},[x,U,E,T,G,A]),function(){return j||C(T,E,q.current,G,A)},function(){return j||C(T,E,q.current,G,A)})),obsQueryFields:en,observable:ee,resultData:et,client:W,onQueryExecuted:ei}}function S(e,t,r,n){void 0===r&&(r={});var o=r.skip,a=(r.ssr,r.onCompleted,r.onError,r.defaultOptions),s=(0,i.z)(r,["skip","ssr","onCompleted","onError","defaultOptions"]);return function(i){var r=Object.assign(s,{query:t});return n&&("network-only"===r.fetchPolicy||"cache-and-network"===r.fetchPolicy)&&(r.fetchPolicy="cache-first"),r.variables||(r.variables={}),o?(r.initialFetchPolicy=r.initialFetchPolicy||r.fetchPolicy||E(a,e.defaultOptions),r.fetchPolicy="standby"):r.fetchPolicy||(r.fetchPolicy=(null==i?void 0:i.options.initialFetchPolicy)||E(a,e.defaultOptions)),r}}function _(e,t,i,r){var o=[],a=t.defaultOptions.watchQuery;return a&&o.push(a),i.defaultOptions&&o.push(i.defaultOptions),o.push((0,m.f)(e&&e.options,r)),o.reduce(n.f)}function F(e,t,r,n,a,s,u){var d,p,f,m=t.current;m&&m.data&&(t.previousData=m.data),!e.error&&(0,h.e)(e.errors)&&(e.error=new c.o({graphQLErrors:e.errors})),t.current=P((d=e,p=r,f=a,d.partial&&f&&!d.loading&&(!d.data||0===Object.keys(d.data).length)&&"cache-only"!==p.options.fetchPolicy?(p.refetch(),(0,i.u)((0,i.u)({},d),{loading:!0,networkStatus:l.L.refetch})):d),t.previousData,r,n),s(),function(e,t,i){if(!e.loading){var r=A(e);Promise.resolve().then(function(){r?i.onError(r):e.data&&t!==e.networkStatus&&e.networkStatus===l.L.ready&&i.onCompleted(e.data)}).catch(function(e){!1!==globalThis.__DEV__&&o.k.warn(e)})}}(e,null==m?void 0:m.networkStatus,u)}function C(e,t,i,r,n){return e.current||F(t.getCurrentResult(),e,t,n,r,function(){},i),e.current}function E(e,t){var i;return(null==e?void 0:e.fetchPolicy)||(null==(i=null==t?void 0:t.watchQuery)?void 0:i.fetchPolicy)||"cache-first"}function A(e){return(0,h.e)(e.errors)?new c.o({graphQLErrors:e.errors}):e.error}function P(e,t,r,n){var o=e.data,a=(e.partial,(0,i.z)(e,["data","partial"]));return(0,i.u)((0,i.u)({data:o},a),{client:n,observable:r,variables:r.variables,called:e!==N&&e!==O,previousData:t})}var N=(0,I.f)({loading:!0,data:void 0,error:void 0,networkStatus:l.L.loading}),O=(0,I.f)({loading:!1,data:void 0,error:void 0,networkStatus:l.L.ready});e.s(["h",0,S,"e",0,E,"m",0,_,"F",0,A,"q",0,P,"t",0,function(e,t){return void 0===t&&(t=Object.create(null)),g("useQuery",D,(0,f.f)(t&&t.client))(e,t)},"R",0,T],432171);var R=e.i(250584);function M(){}var x=["refetch","reobserve","fetchMore","updateQuery","startPolling","stopPolling","subscribeToMore"],G=["initialFetchPolicy","onCompleted","onError","defaultOptions","partialRefetch","canonizeResults"],U=["query","ssr","client","fetchPolicy","nextFetchPolicy","refetchWritePolicy","errorPolicy","pollInterval","notifyOnNetworkStatusChange","returnPartialData","skipPollAttempt"];e.s(["f",0,function(e,a){if(!1!==globalThis.__DEV__){var s,u=a||{};(0,y.f)(u,"canonizeResults","useLazyQuery"),(0,y.f)(u,"variables","useLazyQuery","Pass all `variables` to the returned `execute` function instead."),(0,y.f)(u,"context","useLazyQuery","Pass `context` to the returned `execute` function instead."),(0,y.f)(u,"onCompleted","useLazyQuery","If your `onCompleted` callback sets local state, switch to use derived state using `data` returned from the hook instead. Use `useEffect` to perform side-effects as a result of updates to `data`."),(0,y.f)(u,"onError","useLazyQuery","If your `onError` callback sets local state, switch to use derived state using `data`, `error` or `errors` returned from the hook instead. Use `useEffect` if you need to perform side-effects as a result of updates to `data`, `error` or `errors`."),(0,y.f)(u,"defaultOptions","useLazyQuery","Pass the options directly to the hook instead."),(0,y.f)(u,"initialFetchPolicy","useLazyQuery","Use the `fetchPolicy` option instead."),(0,y.f)(u,"partialRefetch","useLazyQuery")}var c=r.useRef(void 0),d=r.useRef(void 0),l=r.useRef(void 0),p=(0,n.f)(a,c.current||{}),f=null!=(s=null==p?void 0:p.query)?s:e;d.current=a,l.current=f;var m=(0,i.u)((0,i.u)({},p),{skip:!c.current}),h=T(f,m),I=h.obsQueryFields,$=h.result,g=h.client,k=h.resultData,b=h.observable,w=h.onQueryExecuted,D=b.options.initialFetchPolicy||E(m.defaultOptions,g.defaultOptions),F=r.useReducer(function(e){return e+1},0)[1],C=r.useMemo(function(){for(var e={},t=function(t){var i=I[t];e[t]=function(){return!1!==globalThis.__DEV__&&"reobserve"===t&&!1!==globalThis.__DEV__&&o.k.warn(79),c.current||(c.current=Object.create(null),F()),i.apply(this,arguments)}},i=0;i<x.length;i++)t(x[i]);return e},[F,I]),A=!!c.current,N=r.useMemo(function(){return(0,i.u)((0,i.u)((0,i.u)({},$),C),{called:A})},[$,C,A]),O=(t||(t=r.createContext(null)),r.useCallback(function(){var e=console.error;try{return console.error=M,r.useContext(t),!0}catch(e){return!1}finally{console.error=e}},[])),L=r.useRef(new Set),q=r.useCallback(function(e){if(!1!==globalThis.__DEV__){O()&&!1!==globalThis.__DEV__&&o.k.warn(80);for(var t,r,a,s,u,p,m,h,I=0;I<G.length;I++){var y=G[I];L.current.has(y)||((0,v.d)(e||{},y,"useLazyQuery.execute"),L.current.add(y))}for(var $=0;$<U.length;$++){var T=U[$];L.current.has(T)||((0,v.d)(e||{},T,"useLazyQuery.execute","Please pass the option to the `useLazyQuery` hook instead."),L.current.add(T))}}c.current=e?(0,i.u)((0,i.u)({},e),{fetchPolicy:e.fetchPolicy||D}):{fetchPolicy:D};var F=(0,n.f)(d.current,(0,i.u)({query:l.current},c.current)),E=(t=k,r=b,a=g,s=f,u=(0,i.u)((0,i.u)({},F),{skip:!1}),p=w,m=S(a,u.query||s,u,!1)(r),h=r.reobserveAsConcast(_(r,a,u,m)),p(m),new Promise(function(e){var i;h.subscribe({next:function(e){i=e},error:function(){e(P(r.getCurrentResult(),t.previousData,r,a))},complete:function(){e(P(r.maskResult(i),t.previousData,r,a))}})})).then(function(e){return Object.assign(e,C)});return E.catch(function(){}),E},[O,g,f,C,D,b,k,w]),B=r.useRef(q);return(0,R.f)(function(){B.current=q}),[r.useCallback(function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return B.current.apply(B,e)},[]),N]}],877341)},776204,250584,250026,e=>{"use strict";var t=e.i(189280),i=e.i(811818),r=e.i(669570),n=e.i(524669),o=e.i(660601),a=e.i(533879),s=e.i(98926),u=e.i(223289).q?i.useLayoutEffect:i.useEffect;e.s(["f",0,u],250584);var c=e.i(369547);function d(e,t,r,n){void 0===n&&(n="Please remove this option.");var o=i.useRef(!1);!1!==globalThis.__DEV__&&t in e&&!o.current&&((0,c.d)(e,t,r,n),o.current=!0)}e.s(["f",0,d],250026),e.s(["f",0,function(e,c){!1!==globalThis.__DEV__&&d(c||{},"ignoreResults","useMutation","If you don't want to synchronize component state with the mutation, please use the `useApolloClient` hook to get the client instance and call `client.mutate` directly.");var l=(0,s.f)(null==c?void 0:c.client);(0,o.A)(e,o.R.Mutation);var p=i.useState({called:!1,loading:!1,client:l}),f=p[0],m=p[1],h=i.useRef({result:f,mutationId:0,isMounted:!0,client:l,mutation:e,options:c});u(function(){Object.assign(h.current,{client:l,options:c,mutation:e})});var I=i.useCallback(function(e){void 0===e&&(e={});var i=h.current,o=i.options,s=i.mutation,u=(0,t.u)((0,t.u)({},o),{mutation:s}),c=e.client||h.current.client;h.current.result.loading||u.ignoreResults||!h.current.isMounted||m(h.current.result={loading:!0,error:void 0,data:void 0,called:!0,client:c});var d=++h.current.mutationId,l=(0,r.f)(u,e);return c.mutate(l).then(function(t){var i,r,o=t.data,s=t.errors,u=s&&s.length>0?new a.o({graphQLErrors:s}):void 0,p=e.onError||(null==(i=h.current.options)?void 0:i.onError);if(u&&p&&p(u,l),d===h.current.mutationId&&!l.ignoreResults){var f={called:!0,loading:!1,data:o,error:u,client:c};h.current.isMounted&&!(0,n.R)(h.current.result,f)&&m(h.current.result=f)}var I=e.onCompleted||(null==(r=h.current.options)?void 0:r.onCompleted);return u||null==I||I(t.data,l),t},function(t){if(d===h.current.mutationId&&h.current.isMounted){var i,r={loading:!1,error:t,data:void 0,called:!0,client:c};(0,n.R)(h.current.result,r)||m(h.current.result=r)}var o=e.onError||(null==(i=h.current.options)?void 0:i.onError);if(o)return o(t,l),{data:void 0,errors:t};throw t})},[]),y=i.useCallback(function(){if(h.current.isMounted){var e={called:!1,loading:!1,client:h.current.client};Object.assign(h.current,{mutationId:0,result:e}),m(e)}},[]);return i.useEffect(function(){var e=h.current;return e.isMounted=!0,function(){e.isMounted=!1}},[]),[I,(0,t.u)({reset:y},f)]}],776204)},632854,e=>{"use strict";e.i(868681);var t=e.i(5578),i=e.i(811818),r=e.i(223289),n=!1,o=i.useSyncExternalStore||function(e,o,s){var u=o();!1===globalThis.__DEV__||n||u===o()||(n=!0,!1!==globalThis.__DEV__&&t.k.error(91));var c=i.useState({inst:{value:u,getSnapshot:o}}),d=c[0].inst,l=c[1];return r.z?i.useLayoutEffect(function(){Object.assign(d,{value:u,getSnapshot:o}),a(d)&&l({inst:d})},[e,u,o]):Object.assign(d,{value:u,getSnapshot:o}),i.useEffect(function(){return a(d)&&l({inst:d}),e(function(){a(d)&&l({inst:d})})},[e]),u};function a(e){var t=e.value,i=e.getSnapshot;try{return t!==i()}catch(e){return!0}}e.s(["f",0,o])},660601,e=>{"use strict";e.i(868681);var t,i,r,n=e.i(5578),o=e.i(336904),a=e.i(506044),s=e.i(799523),u=e.i(369547);function c(e){var t;switch(e){case i.Query:t="Query";break;case i.Mutation:t="Mutation";break;case i.Subscription:t="Subscription"}return t}function d(e){(0,u.J)("parser",function(){!1!==globalThis.__DEV__&&n.k.warn(93)}),r||(r=new o.u(a.f.parser||1e3));var t,s,c=r.get(e);if(c)return c;(0,n.k)(!!e&&!!e.kind,94,e);for(var d=[],l=[],p=[],f=[],m=0,h=e.definitions;m<h.length;m++){var I=h[m];if("FragmentDefinition"===I.kind){d.push(I);continue}if("OperationDefinition"===I.kind)switch(I.operation){case"query":l.push(I);break;case"mutation":p.push(I);break;case"subscription":f.push(I)}}(0,n.k)(!d.length||l.length||p.length||f.length,95),(0,n.k)(l.length+p.length+f.length<=1,96,e,l.length,f.length,p.length),s=l.length?i.Query:i.Mutation,l.length||p.length||(s=i.Subscription);var y=l.length?l:p.length?p:f;(0,n.k)(1===y.length,97,e,y.length);var $=y[0];t=$.variableDefinitions||[];var g={name:$.name&&"Name"===$.name.kind?$.name.value:"data",type:s,variables:t};return r.set(e,g),g}(t=i||(i={}))[t.Query=0]="Query",t[t.Mutation=1]="Mutation",t[t.Subscription=2]="Subscription",d.resetCache=function(){r=void 0},!1!==globalThis.__DEV__&&(0,s.c)("parser",function(){return r?r.size:0}),e.s(["R",0,i,"A",0,function(e,t){var i=(0,u.K)("parser",d,[e]),r=c(t),o=c(i.type);(0,n.k)(i.type===t,98,r,r,o)}])},336904,662918,544128,465698,506044,799523,e=>{"use strict";function t(){}let i="u">typeof WeakRef?WeakRef:function(e){return{deref:()=>e}},r="u">typeof WeakMap?WeakMap:Map,n="u">typeof FinalizationRegistry?FinalizationRegistry:function(){return{register:t,unregister:t}};class o{constructor(e=1/0,o=t){this.max=e,this.dispose=o,this.map=new r,this.newest=null,this.oldest=null,this.unfinalizedNodes=new Set,this.finalizationScheduled=!1,this.size=0,this.finalize=()=>{let e=this.unfinalizedNodes.values();for(let t=0;t<10024;t++){let t=e.next().value;if(!t)break;this.unfinalizedNodes.delete(t);let r=t.key;delete t.key,t.keyRef=new i(r),this.registry.register(r,t,t)}this.unfinalizedNodes.size>0?queueMicrotask(this.finalize):this.finalizationScheduled=!1},this.registry=new n(this.deleteNode.bind(this))}has(e){return this.map.has(e)}get(e){let t=this.getNode(e);return t&&t.value}getNode(e){let t=this.map.get(e);if(t&&t!==this.newest){let{older:e,newer:i}=t;i&&(i.older=e),e&&(e.newer=i),t.older=this.newest,t.older.newer=t,t.newer=null,this.newest=t,t===this.oldest&&(this.oldest=i)}return t}set(e,t){let i=this.getNode(e);return i?i.value=t:(i={key:e,value:t,newer:null,older:this.newest},this.newest&&(this.newest.newer=i),this.newest=i,this.oldest=this.oldest||i,this.scheduleFinalization(i),this.map.set(e,i),this.size++,i.value)}clean(){for(;this.oldest&&this.size>this.max;)this.deleteNode(this.oldest)}deleteNode(e){e===this.newest&&(this.newest=e.older),e===this.oldest&&(this.oldest=e.newer),e.newer&&(e.newer.older=e.older),e.older&&(e.older.newer=e.newer),this.size--;let t=e.key||e.keyRef&&e.keyRef.deref();this.dispose(e.value,t),e.keyRef?this.registry.unregister(e):this.unfinalizedNodes.delete(e),t&&this.map.delete(t)}delete(e){let t=this.map.get(e);return!!t&&(this.deleteNode(t),!0)}scheduleFinalization(e){this.unfinalizedNodes.add(e),this.finalizationScheduled||(this.finalizationScheduled=!0,queueMicrotask(this.finalize))}}function a(){}e.s(["f",0,o],662918);class s{constructor(e=1/0,t=a){this.max=e,this.dispose=t,this.map=new Map,this.newest=null,this.oldest=null}has(e){return this.map.has(e)}get(e){let t=this.getNode(e);return t&&t.value}get size(){return this.map.size}getNode(e){let t=this.map.get(e);if(t&&t!==this.newest){let{older:e,newer:i}=t;i&&(i.older=e),e&&(e.newer=i),t.older=this.newest,t.older.newer=t,t.newer=null,this.newest=t,t===this.oldest&&(this.oldest=i)}return t}set(e,t){let i=this.getNode(e);return i?i.value=t:(i={key:e,value:t,newer:null,older:this.newest},this.newest&&(this.newest.newer=i),this.newest=i,this.oldest=this.oldest||i,this.map.set(e,i),i.value)}clean(){for(;this.oldest&&this.map.size>this.max;)this.delete(this.oldest.key)}delete(e){let t=this.map.get(e);return!!t&&(t===this.newest&&(this.newest=t.older),t===this.oldest&&(this.oldest=t.newer),t.newer&&(t.newer.older=t.older),t.older&&(t.older.newer=t.newer),this.map.delete(e),this.dispose(t.value,e),!0)}}e.s(["f",0,s],544128);var u=new WeakSet;function c(e){!(e.size<=(e.max||-1))&&(u.has(e)||(u.add(e),setTimeout(function(){e.clean(),u.delete(e)},100)))}e.s(["m",0,function(e,t){var i=new s(e,t);return i.set=function(e,t){var i=s.prototype.set.call(this,e,t);return c(this),i},i},"u",0,function(e,t){var i=new o(e,t);return i.set=function(e,t){var i=o.prototype.set.call(this,e,t);return c(this),i},i}],336904);var d=e.i(189280);e.i(868681);var l=e.i(489840);e.s(["f",()=>l.f],465698);var l=l,p=Symbol.for("apollo.cacheSize"),f=(0,d.u)({},l.f[p]);e.s(["f",0,f],506044);var m={},h=!1!==globalThis.__DEV__?function(){var e,t,i,r,n;if(!1===globalThis.__DEV__)throw Error("only supported in development mode");return{limits:Object.fromEntries(Object.entries({parser:1e3,canonicalStringify:1e3,print:2e3,"documentTransform.cache":2e3,"queryManager.getDocumentInfo":2e3,"PersistedQueryLink.persistedQueryHashes":2e3,"fragmentRegistry.transform":2e3,"fragmentRegistry.lookup":1e3,"fragmentRegistry.findFragmentSpreads":4e3,"cache.fragmentQueryDocuments":1e3,"removeTypenameFromVariables.getVariableDefinitions":2e3,"inMemoryCache.maybeBroadcastWatch":5e3,"inMemoryCache.executeSelectionSet":5e4,"inMemoryCache.executeSubSelectedArray":1e4}).map(function(e){var t=e[0],i=e[1];return[t,f[t]||i]})),sizes:(0,d.u)({print:null==(e=m.print)?void 0:e.call(m),parser:null==(t=m.parser)?void 0:t.call(m),canonicalStringify:null==(i=m.canonicalStringify)?void 0:i.call(m),links:function e(t){var i;return t?(0,d.p)((0,d.p)([null==(i=null==t?void 0:t.getMemoryInternals)?void 0:i.call(t)],e(null==t?void 0:t.left),!0),e(null==t?void 0:t.right),!0).filter(v):[]}(this.link),queryManager:{getDocumentInfo:this.queryManager.transformCache.size,documentTransforms:k(this.queryManager.documentTransform)}},null==(n=(r=this.cache).getMemoryInternals)?void 0:n.call(r))}}:void 0,I=!1!==globalThis.__DEV__?function(){var e=this.config.fragments;return(0,d.u)((0,d.u)({},$.apply(this)),{addTypenameDocumentTransform:k(this.addTypenameTransform),inMemoryCache:{executeSelectionSet:g(this.storeReader.executeSelectionSet),executeSubSelectedArray:g(this.storeReader.executeSubSelectedArray),maybeBroadcastWatch:g(this.maybeBroadcastWatch)},fragmentRegistry:{findFragmentSpreads:g(null==e?void 0:e.findFragmentSpreads),lookup:g(null==e?void 0:e.lookup),transform:g(null==e?void 0:e.transform)}})}:void 0,y=!1!==globalThis.__DEV__?$:void 0;function $(){return{cache:{fragmentQueryDocuments:g(this.getFragmentDoc)}}}function g(e){return e&&"dirtyKey"in e?e.size:void 0}function v(e){return null!=e}function k(e){return(function e(t){return t?(0,d.p)((0,d.p)([g(null==t?void 0:t.performWork)],e(null==t?void 0:t.left),!0),e(null==t?void 0:t.right),!0).filter(v):[]})(e).map(function(e){return{cache:e}})}e.s(["U",0,y,"s",0,h,"e",0,I,"c",0,function(e,t){m[e]=t}],799523)},242419,e=>{"use strict";var t=Array.isArray;e.s(["o",0,t,"e",0,function(e){return Array.isArray(e)&&e.length>0}])},223289,e=>{"use strict";e.i(868681);var t=e.i(522001),i="ReactNative"==(0,t.f)(function(){return navigator.product}),r="function"==typeof WeakMap&&!(i&&!e.g.HermesInternal),n="function"==typeof WeakSet,o="function"==typeof Symbol&&"function"==typeof Symbol.for,a=o&&Symbol.asyncIterator,s="function"==typeof(0,t.f)(function(){return window.document.createElement}),u=(0,t.f)(function(){return navigator.userAgent.indexOf("jsdom")>=0})||!1,c=(s||i)&&!u;e.s(["c",0,a,"q",0,s,"z",0,c,"Z",0,o,"u",0,r,"N",0,n])},927371,e=>{"use strict";e.s(["f",0,function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];var i=Object.create(null);return e.forEach(function(e){e&&Object.keys(e).forEach(function(t){var r=e[t];void 0!==r&&(i[t]=r)})}),i}])},511922,e=>{"use strict";var t=e.i(130101);e.s(["f",0,function(e){var i;return!1!==globalThis.__DEV__&&(i=new Set([e])).forEach(function(e){(0,t.f)(e)&&function(e){if(!1!==globalThis.__DEV__&&!Object.isFrozen(e))try{Object.freeze(e)}catch(e){if(e instanceof TypeError)return null;throw e}return e}(e)===e&&Object.getOwnPropertyNames(e).forEach(function(r){(0,t.f)(e[r])&&i.add(e[r])})}),e}])},669570,e=>{"use strict";var t=e.i(189280),i=e.i(927371);e.s(["f",0,function(e,r){return(0,i.f)(e,r,r.variables&&{variables:(0,i.f)((0,t.u)((0,t.u)({},e&&e.variables),r.variables))})}])},130101,e=>{"use strict";e.s(["f",0,function(e){return null!==e&&"object"==typeof e}])},369547,898173,822025,606775,e=>{"use strict";let t;var i,r=e.i(189280);let n=()=>Object.create(null),{forEach:o,slice:a}=Array.prototype,{hasOwnProperty:s}=Object.prototype;class u{constructor(e=!0,t=n){this.weakness=e,this.makeData=t}lookup(...e){return this.lookupArray(e)}lookupArray(e){let t=this;return o.call(e,e=>t=t.getChildTrie(e)),s.call(t,"data")?t.data:t.data=this.makeData(a.call(e))}peek(...e){return this.peekArray(e)}peekArray(e){let t=this;for(let i=0,r=e.length;t&&i<r;++i){let r=this.weakness&&c(e[i])?t.weak:t.strong;t=r&&r.get(e[i])}return t&&t.data}getChildTrie(e){let t=this.weakness&&c(e)?this.weak||(this.weak=new WeakMap):this.strong||(this.strong=new Map),i=t.get(e);return i||t.set(e,i=new u(this.weakness,this.makeData)),i}}function c(e){switch(typeof e){case"object":if(null===e)break;case"function":return!0}return!1}var d=e.i(544128);let l=null,p={},f=1;function m(e){try{return e()}catch(e){}}let h="@wry/context:Slot",I=m(()=>globalThis)||m(()=>e.g)||Object.create(null),y=I[h]||Array[h]||function(e){try{Object.defineProperty(I,h,{value:e,enumerable:!1,writable:!1,configurable:!0})}finally{return e}}(class{constructor(){this.id=["slot",f++,Date.now(),Math.random().toString(36).slice(2)].join(":")}hasValue(){for(let e=l;e;e=e.parent)if(this.id in e.slots){let t=e.slots[this.id];if(t===p)break;return e!==l&&(l.slots[this.id]=t),!0}return l&&(l.slots[this.id]=p),!1}getValue(){if(this.hasValue())return l.slots[this.id]}withValue(e,t,i,r){let n={__proto__:null,[this.id]:e},o=l;l={parent:o,slots:n};try{return t.apply(r,i)}finally{l=o}}static bind(e){let t=l;return function(){let i=l;try{return l=t,e.apply(this,arguments)}finally{l=i}}}static noContext(e,t,i){if(!l)return e.apply(i,t);{let r=l;try{return l=null,e.apply(i,t)}finally{l=r}}}});e.s(["f",0,y],898173);let{bind:$,noContext:g}=y,v=new y,{hasOwnProperty:k}=Object.prototype,b=Array.from||function(e){let t=[];return e.forEach(e=>t.push(e)),t};function w(e){let{unsubscribe:t}=e;"function"==typeof t&&(e.unsubscribe=void 0,t())}let D=[];function T(e,t){if(!e)throw Error(t||"assertion failure")}function S(e,t){let i=e.length;return i>0&&i===t.length&&e[i-1]===t[i-1]}function _(e){switch(e.length){case 0:throw Error("unknown value");case 1:return e[0];case 2:throw e[1]}}class F{constructor(e){this.fn=e,this.parents=new Set,this.childValues=new Map,this.dirtyChildren=null,this.dirty=!0,this.recomputing=!1,this.value=[],this.deps=null,++F.count}peek(){if(1===this.value.length&&!A(this))return C(this),this.value[0]}recompute(e){var t,i,r;return T(!this.recomputing,"already recomputing"),C(this),A(this)?(t=this,i=e,M(t),v.withValue(t,E,[t,i]),function(e,t){if("function"==typeof e.subscribe)try{w(e),e.unsubscribe=e.subscribe.apply(null,t)}catch(t){return e.setDirty(),!1}return!0}(t,i)&&((r=t).dirty=!1,A(r)||function(e){P(e,O)}(r)),_(t.value)):_(this.value)}setDirty(){var e;this.dirty||(this.dirty=!0,e=this,P(e,N),w(this))}dispose(){this.setDirty(),M(this),P(this,(e,t)=>{e.setDirty(),x(e,this)})}forget(){this.dispose()}dependOn(e){e.add(this),this.deps||(this.deps=D.pop()||new Set),this.deps.add(e)}forgetDeps(){this.deps&&(b(this.deps).forEach(e=>e.delete(this)),this.deps.clear(),D.push(this.deps),this.deps=null)}}function C(e){let t=v.getValue();if(t)return e.parents.add(t),t.childValues.has(e)||t.childValues.set(e,[]),A(e)?N(t,e):O(t,e),t}function E(e,t){let i;e.recomputing=!0;let{normalizeResult:r}=e;r&&1===e.value.length&&(i=e.value.slice(0)),e.value.length=0;try{if(e.value[0]=e.fn.apply(null,t),r&&i&&!S(i,e.value))try{e.value[0]=r(e.value[0],i[0])}catch(e){}}catch(t){e.value[1]=t}e.recomputing=!1}function A(e){return e.dirty||!!(e.dirtyChildren&&e.dirtyChildren.size)}F.count=0;function P(e,t){let i=e.parents.size;if(i){let r=b(e.parents);for(let n=0;n<i;++n)t(r[n],e)}}function N(e,t){T(e.childValues.has(t)),T(A(t));let i=!A(e);if(e.dirtyChildren){if(e.dirtyChildren.has(t))return}else e.dirtyChildren=D.pop()||new Set;e.dirtyChildren.add(t),i&&P(e,N)}function O(e,t){T(e.childValues.has(t)),T(!A(t));let i=e.childValues.get(t);0===i.length?e.childValues.set(t,t.value.slice(0)):S(i,t.value)||e.setDirty(),R(e,t),A(e)||P(e,O)}function R(e,t){let i=e.dirtyChildren;i&&(i.delete(t),0===i.size&&(D.length<100&&D.push(i),e.dirtyChildren=null))}function M(e){e.childValues.size>0&&e.childValues.forEach((t,i)=>{x(e,i)}),e.forgetDeps(),T(null===e.dirtyChildren)}function x(e,t){t.parents.delete(e),e.childValues.delete(t),R(e,t)}let G={setDirty:!0,dispose:!0,forget:!0};function U(...e){return(t||(t=new u("function"==typeof WeakMap))).lookupArray(e)}e.s(["f",0,function(e){let t=new Map,i=e&&e.subscribe;function r(e){let r=v.getValue();if(r){let n=t.get(e);n||t.set(e,n=new Set),r.dependOn(n),"function"==typeof i&&(w(n),n.unsubscribe=i(e))}}return r.dirty=function(e,i){let r=t.get(e);if(r){let n=i&&k.call(G,i)?i:"setDirty";b(r).forEach(e=>e[n]()),t.delete(e),w(r)}},r}],822025);let L=new Set;e.s(["f",0,function(e,{max:t=65536,keyArgs:i,makeCacheKey:r=U,normalizeResult:n,subscribe:o,cache:a=d.f}=Object.create(null)){let s="function"==typeof a?new a(t,e=>e.dispose()):a,u=function(){let t=r.apply(null,i?i.apply(null,arguments):arguments);if(void 0===t)return e.apply(null,arguments);let a=s.get(t);a||(s.set(t,a=new F(e)),a.normalizeResult=n,a.subscribe=o,a.forget=()=>s.delete(t));let u=a.recompute(Array.prototype.slice.call(arguments));return s.set(t,a),L.add(s),v.hasValue()||(L.forEach(e=>e.clean()),L.clear()),u};function c(e){let t=e&&s.get(e);t&&t.setDirty()}function l(e){let t=e&&s.get(e);if(t)return t.peek()}function p(e){return!!e&&s.delete(e)}return Object.defineProperty(u,"size",{get:()=>s.size,configurable:!1,enumerable:!1}),Object.freeze(u.options={max:t,keyArgs:i,makeCacheKey:r,normalizeResult:n,subscribe:o,cache:s}),u.dirtyKey=c,u.dirty=function(){c(r.apply(null,arguments))},u.peekKey=l,u.peek=function(){return l(r.apply(null,arguments))},u.forgetKey=p,u.forget=function(){return p(r.apply(null,arguments))},u.makeCacheKey=r,u.getKey=i?function(){return r.apply(null,i.apply(null,arguments))}:r,Object.freeze(u)}],606775),e.i(868681);var q=e.i(5578),B=e.i(465698),V=Symbol.for("apollo.deprecations"),j=Symbol.for("apollo.deprecations.slot"),W=B.f,z=null!=(i=W[j])?i:W[j]=new y;function K(e,t){W[V]||(z.getValue()||[]).includes(e)||t()}e.s(["K",0,function(e){for(var t=[],i=1;i<arguments.length;i++)t[i-1]=arguments[i];return z.withValue.apply(z,(0,r.p)([Array.isArray(e)?e:[e]],t,!1))},"J",0,K,"d",0,function(e,t,i,r){void 0===r&&(r="Please remove this option."),K(t,function(){t in e&&!1!==globalThis.__DEV__&&q.k.warn(103,i,t,r)})}],369547)},868681,999849,522001,489840,783874,410125,5578,e=>{"use strict";var t,i=e.i(189280),r="Invariant Violation",n=Object.setPrototypeOf,o=void 0===n?function(e,t){return e.__proto__=t,e}:n,a=function(e){function t(i){void 0===i&&(i=r);var n=e.call(this,"number"==typeof i?r+": "+i+" (see https://github.com/apollographql/invariant-packages)":i)||this;return n.framesToPop=1,n.name=r,o(n,t.prototype),n}return(0,i.w)(t,e),t}(Error);function s(e,t){if(!e)throw new a(t)}var u=["debug","log","warn","error","silent"],c=u.indexOf("log");function d(e){return function(){if(u.indexOf(e)>=c)return(console[e]||console.log).apply(console,arguments)}}(t=s||(s={})).debug=d("debug"),t.log=d("log"),t.warn=d("warn"),t.error=d("error");var l="3.14.1";function p(e){try{return e()}catch(e){}}e.s(["f",0,l],999849),e.s(["f",0,p],522001);let f=p(function(){return globalThis})||p(function(){return window})||p(function(){return self})||p(function(){return e.g})||p(function(){return p.constructor("return this")()});e.s(["f",0,f],489840);var m=new Map;function h(e){var t=m.get(e)||1;return m.set(e,t+1),"".concat(e,":").concat(t,":").concat(Math.random().toString(36).slice(2))}function I(e,t){void 0===t&&(t=0);var i=h("stringifyForDisplay");return JSON.stringify(e,function(e,t){return void 0===t?i:t},t).split(JSON.stringify(i)).join("<undefined>")}function y(e){return function(t){for(var i=[],r=1;r<arguments.length;r++)i[r-1]=arguments[r];if("number"==typeof t){var n=t;(t=k(n))||(t=b(n,i),i=[])}e.apply(void 0,[t].concat(i))}}e.s(["f",0,h],783874),e.s(["f",0,I],410125);var $=Object.assign(function(e,t){for(var i=[],r=2;r<arguments.length;r++)i[r-2]=arguments[r];e||s(e,k(t,i)||b(t,i))},{debug:y(s.debug),log:y(s.log),warn:y(s.warn),error:y(s.error)}),g=Symbol.for("ApolloErrorMessageHandler_"+l);function v(e){if("string"==typeof e)return e;try{return I(e,2).slice(0,1e3)}catch(e){return"<non-serializable>"}}function k(e,t){if(void 0===t&&(t=[]),e)return f[g]&&f[g](e,t.map(v))}function b(e,t){if(void 0===t&&(t=[]),e)return"An error occurred! For more details, see the full error text at https://go.apollo.dev/c/err#".concat(encodeURIComponent(JSON.stringify({version:l,message:e,args:t.map(v)})))}e.s(["k",0,$,"b",0,function(e){for(var t=[],i=1;i<arguments.length;i++)t[i-1]=arguments[i];return new a(k(e,t)||b(e,t))}],5578),e.s([],868681)},126452,e=>{"use strict";e.i(868681);var t=e.i(5578),i=e.i(502088),r=e.i(206699);function n(e,t,r){var n=new Set(e),o=n.size;return(0,i.c)(t,{Directive:function(e){if(n.delete(e.name.value)&&(!r||!n.size))return i.z}}),r?!n.size:n.size<o}e.s(["$",0,function(e){var i,n,o=null==(i=e.directives)?void 0:i.find(function(e){return"unmask"===e.name.value});if(!o)return"mask";var a=null==(n=o.arguments)?void 0:n.find(function(e){return"mode"===e.name.value});return(!1!==globalThis.__DEV__&&a&&(a.value.kind===r.f.VARIABLE?!1!==globalThis.__DEV__&&t.k.warn(109):a.value.kind!==r.f.STRING?!1!==globalThis.__DEV__&&t.k.warn(110):"migrate"!==a.value.value&&!1!==globalThis.__DEV__&&t.k.warn(111,a.value.value)),a&&"value"in a.value&&"migrate"===a.value.value)?"migrate":"unmask"},"p",0,function(e){return e&&n(["client","export"],e,!0)},"f",0,n,"o",0,function(e,i){var r,n,o=e.directives;return!o||!o.length||(n=[],(r=o)&&r.length&&r.forEach(function(e){if("skip"===(i=e.name.value)||"include"===i){var i,r=e.arguments,o=e.name.value;(0,t.k)(r&&1===r.length,106,o);var a=r[0];(0,t.k)(a.name&&"if"===a.name.value,107,o);var s=a.value;(0,t.k)(s&&("Variable"===s.kind||"BooleanValue"===s.kind),108,o),n.push({directive:e,ifArgument:a})}}),n).every(function(e){var r=e.directive,n=e.ifArgument,o=!1;return"Variable"===n.value.kind?(o=i&&i[n.value.name.value],(0,t.k)(void 0!==o,105,r.name.value)):o=n.value.value,"skip"===r.name.value?!o:o})}])},686384,e=>{"use strict";var t=e.i(189280);e.i(868681);var i=e.i(5578),r=e.i(502088);e.s(["a",0,function(e){void 0===e&&(e=[]);var t={};return e.forEach(function(e){t[e.name.value]=e}),t},"I",0,function(e,t){switch(e.kind){case"InlineFragment":return e;case"FragmentSpread":var r=e.name.value;if("function"==typeof t)return t(r);var n=t&&t[r];return(0,i.k)(n,114,r),n||null;default:return null}},"C",0,function(e,r){var n=r,o=[];return e.definitions.forEach(function(e){if("OperationDefinition"===e.kind)throw(0,i.b)(112,e.operation,e.name?" named '".concat(e.name.value,"'"):"");"FragmentDefinition"===e.kind&&o.push(e)}),void 0===n&&((0,i.k)(1===o.length,113,o.length),n=o[0].name.value),(0,t.u)((0,t.u)({},e),{definitions:(0,t.p)([{kind:"OperationDefinition",operation:"query",selectionSet:{kind:"SelectionSet",selections:[{kind:"FragmentSpread",name:{kind:"Name",value:n}}]}}],e.definitions,!0)})},"P",0,function(e){var t=!0;return(0,r.c)(e,{FragmentSpread:function(e){if(!(t=!!e.directives&&e.directives.some(function(e){return"unmask"===e.name.value})))return r.z}}),t}])},915301,228117,356776,e=>{"use strict";e.i(868681);var t,i=e.i(5578),r=e.i(130101),n=e.i(686384),o=e.i(336904),a=e.i(506044),s=e.i(799523),u=Object.assign(function(e){return JSON.stringify(e,c)},{reset:function(){t=new o.m(a.f.canonicalStringify||1e3)}});function c(e,i){if(i&&"object"==typeof i){var r=Object.getPrototypeOf(i);if(r===Object.prototype||null===r){var n=Object.keys(i);if(n.every(d))return i;var o=JSON.stringify(n),a=t.get(o);if(!a){n.sort();var s=JSON.stringify(n);a=t.get(s)||n,t.set(o,a),t.set(s,a)}var u=Object.create(r);return a.forEach(function(e){u[e]=i[e]}),u}}return i}function d(e,t,i){return 0===t||i[t-1]<=e}function l(e,t,r,n){if("IntValue"===r.kind||"FloatValue"===r.kind)e[t.value]=Number(r.value);else if("BooleanValue"===r.kind||"StringValue"===r.kind)e[t.value]=r.value;else if("ObjectValue"===r.kind){var o={};r.fields.map(function(e){return l(o,e.name,e.value,n)}),e[t.value]=o}else if("Variable"===r.kind){var a=(n||{})[r.name.value];e[t.value]=a}else if("ListValue"===r.kind)e[t.value]=r.values.map(function(e){var i={};return l(i,t,e,n),i[t.value]});else if("EnumValue"===r.kind)e[t.value]=r.value;else if("NullValue"===r.kind)e[t.value]=null;else throw(0,i.b)(123,t.value,r.kind)}!1!==globalThis.__DEV__&&(0,s.c)("canonicalStringify",function(){return t.size}),u.reset(),e.s(["f",0,u],228117);var p=["connection","include","skip","client","rest","export","nonreactive"],f=u,m=Object.assign(function(e,t,i){if(t&&i&&i.connection&&i.connection.key)if(!i.connection.filter||!(i.connection.filter.length>0))return i.connection.key;else{var r=i.connection.filter?i.connection.filter:[];r.sort();var n={};return r.forEach(function(e){n[e]=t[e]}),"".concat(i.connection.key,"(").concat(f(n),")")}var o=e;if(t){var a=f(t);o+="(".concat(a,")")}return i&&Object.keys(i).forEach(function(e){-1===p.indexOf(e)&&(i[e]&&Object.keys(i[e]).length?o+="@".concat(e,"(").concat(f(i[e]),")"):o+="@".concat(e))}),o},{setStringify:function(e){var t=f;return f=e,t}});function h(e){return e.alias?e.alias.value:e.name.value}function I(e){return"Field"===e.kind}function y(e){(0,i.k)(e&&"Document"===e.kind,115);var t=e.definitions.filter(function(e){return"FragmentDefinition"!==e.kind}).map(function(e){if("OperationDefinition"!==e.kind)throw(0,i.b)(116,e.kind);return e});return(0,i.k)(t.length<=1,117,t.length),e}function $(e){return y(e),e.definitions.filter(function(e){return"OperationDefinition"===e.kind})[0]}e.s(["L",0,function(e,t){if(e.arguments&&e.arguments.length){var i={};return e.arguments.forEach(function(e){return l(i,e.name,e.value,t)}),i}return null},"R",0,m,"K",0,function e(t,i,r){for(var o,a=0,s=i.selections;a<s.length;a++){var u=s[a];if(I(u)){if("__typename"===u.name.value)return t[h(u)]}else o?o.push(u):o=[u]}if("string"==typeof t.__typename)return t.__typename;if(o)for(var c=0,d=o;c<d.length;c++){var u=d[c],l=e(t,(0,n.I)(u,r).selectionSet,r);if("string"==typeof l)return l}},"Y",0,function(e){return(0,r.f)(e)&&"Document"===e.kind&&Array.isArray(e.definitions)},"C",0,I,"p",0,function(e){return"InlineFragment"===e.kind},"G",0,function(e){return!!(e&&"object"==typeof e&&"string"==typeof e.__ref)},"m",0,function(e){return{__ref:String(e)}},"B",0,h,"_",0,function(e,t){var i=null;e.directives&&(i={},e.directives.forEach(function(e){i[e.name.value]={},e.arguments&&e.arguments.forEach(function(r){var n=r.name,o=r.value;return l(i[e.name.value],n,o,t)})}));var r=null;return e.arguments&&e.arguments.length&&(r={},e.arguments.forEach(function(e){var i=e.name,n=e.value;return l(r,i,n,t)})),m(e.name.value,r,i)},"P",0,l],356776),e.s(["$",0,y,"M",0,function(e){var t=Object.create(null),i=e&&e.variableDefinitions;return i&&i.length&&i.forEach(function(e){e.defaultValue&&l(t,e.variable.name,e.defaultValue)}),t},"g",0,function(e){(0,i.k)("Document"===e.kind,119),(0,i.k)(e.definitions.length<=1,120);var t=e.definitions[0];return(0,i.k)("FragmentDefinition"===t.kind,121),t},"x",0,function(e){return e.definitions.filter(function(e){return"FragmentDefinition"===e.kind})},"j",0,function(e){y(e);for(var t,r=0,n=e.definitions;r<n.length;r++){var o=n[r];if("OperationDefinition"===o.kind){var a=o.operation;if("query"===a||"mutation"===a||"subscription"===a)return o}"FragmentDefinition"!==o.kind||t||(t=o)}if(t)return t;throw(0,i.b)(122)},"L",0,$,"n",0,function(e){return e.definitions.filter(function(e){return"OperationDefinition"===e.kind&&!!e.name}).map(function(e){return e.name.value})[0]||null},"N",0,function(e){var t=$(e);return(0,i.k)(t&&"query"===t.operation,118),t}],915301)},556034,698377,e=>{"use strict";e.s(["f",0,function(e,t,i){var r=[];e.forEach(function(e){return e[t]&&r.push(e)}),r.forEach(function(e){return e[t](i)})}],556034);var t=e.i(625945),i=e.i(223289);e.s(["f",0,function(e){function r(i){Object.defineProperty(e,i,{value:t.f})}return i.Z&&Symbol.species&&r(Symbol.species),r("@@species"),e}],698377)},850438,e=>{"use strict";e.s(["f",0,function(e){return e.catch(function(){}),e}])},524669,e=>{"use strict";let{toString:t,hasOwnProperty:i}=Object.prototype,r=Function.prototype.toString,n=new Map;function o(e,o){try{return function e(n,o){if(n===o)return!0;let s=t.call(n);if(s!==t.call(o))return!1;switch(s){case"[object Array]":if(n.length!==o.length)break;case"[object Object]":{if(c(n,o))return!0;let t=a(n),r=a(o),s=t.length;if(s!==r.length)return!1;for(let e=0;e<s;++e)if(!i.call(o,t[e]))return!1;for(let i=0;i<s;++i){let r=t[i];if(!e(n[r],o[r]))return!1}return!0}case"[object Error]":return n.name===o.name&&n.message===o.message;case"[object Number]":if(n!=n)return o!=o;case"[object Boolean]":case"[object Date]":return+n==+o;case"[object RegExp]":case"[object String]":return n==`${o}`;case"[object Map]":case"[object Set]":{if(n.size!==o.size)return!1;if(c(n,o))return!0;let t=n.entries(),i="[object Map]"===s;for(;;){let r=t.next();if(r.done)break;let[n,a]=r.value;if(!o.has(n)||i&&!e(a,o.get(n)))return!1}return!0}case"[object Uint16Array]":case"[object Uint8Array]":case"[object Uint32Array]":case"[object Int32Array]":case"[object Int8Array]":case"[object Int16Array]":case"[object ArrayBuffer]":n=new Uint8Array(n),o=new Uint8Array(o);case"[object DataView]":{let e=n.byteLength;if(e===o.byteLength)for(;e--&&n[e]===o[e];);return -1===e}case"[object AsyncFunction]":case"[object GeneratorFunction]":case"[object AsyncGeneratorFunction]":case"[object Function]":{var d,l;let e,t=r.call(n);if(t!==r.call(o))return!1;return d=t,l=u,!((e=d.length-l.length)>=0)||d.indexOf(l,e)!==e}}return!1}(e,o)}finally{n.clear()}}function a(e){return Object.keys(e).filter(s,e)}function s(e){return void 0!==this[e]}let u="{ [native code] }";function c(e,t){let i=n.get(e);if(i){if(i.has(t))return!0}else n.set(e,i=new Set);return i.add(t),!1}e.s(["U",0,o,"R",0,o])},783015,e=>{"use strict";let t=()=>Object.create(null),{forEach:i,slice:r}=Array.prototype,{hasOwnProperty:n}=Object.prototype;e.s(["f",0,class e{constructor(e=!0,i=t){this.weakness=e,this.makeData=i}lookup(){return this.lookupArray(arguments)}lookupArray(e){let t=this;return i.call(e,e=>t=t.getChildTrie(e)),n.call(t,"data")?t.data:t.data=this.makeData(r.call(e))}peek(){return this.peekArray(arguments)}peekArray(e){let t=this;for(let i=0,r=e.length;t&&i<r;++i){let r=t.mapFor(e[i],!1);t=r&&r.get(e[i])}return t&&t.data}remove(){return this.removeArray(arguments)}removeArray(e){let t;if(e.length){let i=e[0],n=this.mapFor(i,!1),o=n&&n.get(i);o&&(t=o.removeArray(r.call(e,1)),o.data||o.weak||o.strong&&o.strong.size||n.delete(i))}else t=this.data,delete this.data;return t}getChildTrie(t){let i=this.mapFor(t,!0),r=i.get(t);return r||i.set(t,r=new e(this.weakness,this.makeData)),r}mapFor(e,t){return this.weakness&&function(e){switch(typeof e){case"object":if(null===e)break;case"function":return!0}return!1}(e)?this.weak||(t?this.weak=new WeakMap:void 0):this.strong||(t?this.strong=new Map:void 0)}}])},159080,e=>{"use strict";var t,i=e.i(189280),r=e.i(148418),n=e.i(442341),o=e.i(959570),a=e.i(206699),s=e.i(629730),u=e.i(417405),c=e.i(328262);let d=globalThis.process&&1?function(e,t){return e instanceof t}:function(e,t){if(e instanceof t)return!0;if("object"==typeof e&&null!==e){var i;let r=t.prototype[Symbol.toStringTag];if(r===(Symbol.toStringTag in e?e[Symbol.toStringTag]:null==(i=e.constructor)?void 0:i.name)){let t=(0,c.f)(e);throw Error(`Cannot use ${r} "${t}" from another module or realm.

Ensure that there is only one instance of "graphql" in the node_modules
directory. If different versions of "graphql" are the dependencies of other
relied on modules, use "resolutions" to ensure only one version is installed.

https://yarnpkg.com/en/docs/selective-version-resolutions

Duplicate "graphql" modules cannot be used at the same time since different
versions may have different capabilities and behavior. The data from one
version used in the function from another could produce confusing and
spurious results.`)}}return!1};class l{constructor(e,t="GraphQL request",i={line:1,column:1}){"string"==typeof e||(0,u.f)(!1,`Body must be a string. Received: ${(0,c.f)(e)}.`),this.body=e,this.name=t,this.locationOffset=i,this.locationOffset.line>0||(0,u.f)(!1,"line in locationOffset is 1-indexed and must be positive."),this.locationOffset.column>0||(0,u.f)(!1,"column in locationOffset is 1-indexed and must be positive.")}get[Symbol.toStringTag](){return"Source"}}var p=e.i(100477);class f{constructor(e,t={}){let{lexer:i,...r}=t;if(i)this._lexer=i;else{let t=d(e,l)?e:new l(e);this._lexer=new s.Y(t)}this._options=r,this._tokenCounter=0}get tokenCount(){return this._tokenCounter}parseName(){let e=this.expectToken(p.f.NAME);return this.node(e,{kind:a.f.NAME,value:e.value})}parseDocument(){return this.node(this._lexer.token,{kind:a.f.DOCUMENT,definitions:this.many(p.f.SOF,this.parseDefinition,p.f.EOF)})}parseDefinition(){if(this.peek(p.f.BRACE_L))return this.parseOperationDefinition();let e=this.peekDescription(),t=e?this._lexer.lookahead():this._lexer.token;if(e&&t.kind===p.f.BRACE_L)throw(0,r.f)(this._lexer.source,this._lexer.token.start,"Unexpected description, descriptions are not supported on shorthand queries.");if(t.kind===p.f.NAME){switch(t.value){case"schema":return this.parseSchemaDefinition();case"scalar":return this.parseScalarTypeDefinition();case"type":return this.parseObjectTypeDefinition();case"interface":return this.parseInterfaceTypeDefinition();case"union":return this.parseUnionTypeDefinition();case"enum":return this.parseEnumTypeDefinition();case"input":return this.parseInputObjectTypeDefinition();case"directive":return this.parseDirectiveDefinition()}switch(t.value){case"query":case"mutation":case"subscription":return this.parseOperationDefinition();case"fragment":return this.parseFragmentDefinition()}if(e)throw(0,r.f)(this._lexer.source,this._lexer.token.start,"Unexpected description, only GraphQL definitions support descriptions.");if("extend"===t.value)return this.parseTypeSystemExtension()}throw this.unexpected(t)}parseOperationDefinition(){let e,t=this._lexer.token;if(this.peek(p.f.BRACE_L))return this.node(t,{kind:a.f.OPERATION_DEFINITION,operation:n.E.QUERY,description:void 0,name:void 0,variableDefinitions:[],directives:[],selectionSet:this.parseSelectionSet()});let i=this.parseDescription(),r=this.parseOperationType();return this.peek(p.f.NAME)&&(e=this.parseName()),this.node(t,{kind:a.f.OPERATION_DEFINITION,operation:r,description:i,name:e,variableDefinitions:this.parseVariableDefinitions(),directives:this.parseDirectives(!1),selectionSet:this.parseSelectionSet()})}parseOperationType(){let e=this.expectToken(p.f.NAME);switch(e.value){case"query":return n.E.QUERY;case"mutation":return n.E.MUTATION;case"subscription":return n.E.SUBSCRIPTION}throw this.unexpected(e)}parseVariableDefinitions(){return this.optionalMany(p.f.PAREN_L,this.parseVariableDefinition,p.f.PAREN_R)}parseVariableDefinition(){return this.node(this._lexer.token,{kind:a.f.VARIABLE_DEFINITION,description:this.parseDescription(),variable:this.parseVariable(),type:(this.expectToken(p.f.COLON),this.parseTypeReference()),defaultValue:this.expectOptionalToken(p.f.EQUALS)?this.parseConstValueLiteral():void 0,directives:this.parseConstDirectives()})}parseVariable(){let e=this._lexer.token;return this.expectToken(p.f.DOLLAR),this.node(e,{kind:a.f.VARIABLE,name:this.parseName()})}parseSelectionSet(){return this.node(this._lexer.token,{kind:a.f.SELECTION_SET,selections:this.many(p.f.BRACE_L,this.parseSelection,p.f.BRACE_R)})}parseSelection(){return this.peek(p.f.SPREAD)?this.parseFragment():this.parseField()}parseField(){let e,t,i=this._lexer.token,r=this.parseName();return this.expectOptionalToken(p.f.COLON)?(e=r,t=this.parseName()):t=r,this.node(i,{kind:a.f.FIELD,alias:e,name:t,arguments:this.parseArguments(!1),directives:this.parseDirectives(!1),selectionSet:this.peek(p.f.BRACE_L)?this.parseSelectionSet():void 0})}parseArguments(e){let t=e?this.parseConstArgument:this.parseArgument;return this.optionalMany(p.f.PAREN_L,t,p.f.PAREN_R)}parseArgument(e=!1){let t=this._lexer.token,i=this.parseName();return this.expectToken(p.f.COLON),this.node(t,{kind:a.f.ARGUMENT,name:i,value:this.parseValueLiteral(e)})}parseConstArgument(){return this.parseArgument(!0)}parseFragment(){let e=this._lexer.token;this.expectToken(p.f.SPREAD);let t=this.expectOptionalKeyword("on");return!t&&this.peek(p.f.NAME)?this.node(e,{kind:a.f.FRAGMENT_SPREAD,name:this.parseFragmentName(),directives:this.parseDirectives(!1)}):this.node(e,{kind:a.f.INLINE_FRAGMENT,typeCondition:t?this.parseNamedType():void 0,directives:this.parseDirectives(!1),selectionSet:this.parseSelectionSet()})}parseFragmentDefinition(){let e=this._lexer.token,t=this.parseDescription();return(this.expectKeyword("fragment"),!0===this._options.allowLegacyFragmentVariables)?this.node(e,{kind:a.f.FRAGMENT_DEFINITION,description:t,name:this.parseFragmentName(),variableDefinitions:this.parseVariableDefinitions(),typeCondition:(this.expectKeyword("on"),this.parseNamedType()),directives:this.parseDirectives(!1),selectionSet:this.parseSelectionSet()}):this.node(e,{kind:a.f.FRAGMENT_DEFINITION,description:t,name:this.parseFragmentName(),typeCondition:(this.expectKeyword("on"),this.parseNamedType()),directives:this.parseDirectives(!1),selectionSet:this.parseSelectionSet()})}parseFragmentName(){if("on"===this._lexer.token.value)throw this.unexpected();return this.parseName()}parseValueLiteral(e){let t=this._lexer.token;switch(t.kind){case p.f.BRACKET_L:return this.parseList(e);case p.f.BRACE_L:return this.parseObject(e);case p.f.INT:return this.advanceLexer(),this.node(t,{kind:a.f.INT,value:t.value});case p.f.FLOAT:return this.advanceLexer(),this.node(t,{kind:a.f.FLOAT,value:t.value});case p.f.STRING:case p.f.BLOCK_STRING:return this.parseStringLiteral();case p.f.NAME:switch(this.advanceLexer(),t.value){case"true":return this.node(t,{kind:a.f.BOOLEAN,value:!0});case"false":return this.node(t,{kind:a.f.BOOLEAN,value:!1});case"null":return this.node(t,{kind:a.f.NULL});default:return this.node(t,{kind:a.f.ENUM,value:t.value})}case p.f.DOLLAR:if(e){if(this.expectToken(p.f.DOLLAR),this._lexer.token.kind===p.f.NAME){let e=this._lexer.token.value;throw(0,r.f)(this._lexer.source,t.start,`Unexpected variable "$${e}" in constant value.`)}throw this.unexpected(t)}return this.parseVariable();default:throw this.unexpected()}}parseConstValueLiteral(){return this.parseValueLiteral(!0)}parseStringLiteral(){let e=this._lexer.token;return this.advanceLexer(),this.node(e,{kind:a.f.STRING,value:e.value,block:e.kind===p.f.BLOCK_STRING})}parseList(e){let t=()=>this.parseValueLiteral(e);return this.node(this._lexer.token,{kind:a.f.LIST,values:this.any(p.f.BRACKET_L,t,p.f.BRACKET_R)})}parseObject(e){let t=()=>this.parseObjectField(e);return this.node(this._lexer.token,{kind:a.f.OBJECT,fields:this.any(p.f.BRACE_L,t,p.f.BRACE_R)})}parseObjectField(e){let t=this._lexer.token,i=this.parseName();return this.expectToken(p.f.COLON),this.node(t,{kind:a.f.OBJECT_FIELD,name:i,value:this.parseValueLiteral(e)})}parseDirectives(e){let t=[];for(;this.peek(p.f.AT);)t.push(this.parseDirective(e));return t}parseConstDirectives(){return this.parseDirectives(!0)}parseDirective(e){let t=this._lexer.token;return this.expectToken(p.f.AT),this.node(t,{kind:a.f.DIRECTIVE,name:this.parseName(),arguments:this.parseArguments(e)})}parseTypeReference(){let e,t=this._lexer.token;if(this.expectOptionalToken(p.f.BRACKET_L)){let i=this.parseTypeReference();this.expectToken(p.f.BRACKET_R),e=this.node(t,{kind:a.f.LIST_TYPE,type:i})}else e=this.parseNamedType();return this.expectOptionalToken(p.f.BANG)?this.node(t,{kind:a.f.NON_NULL_TYPE,type:e}):e}parseNamedType(){return this.node(this._lexer.token,{kind:a.f.NAMED_TYPE,name:this.parseName()})}peekDescription(){return this.peek(p.f.STRING)||this.peek(p.f.BLOCK_STRING)}parseDescription(){if(this.peekDescription())return this.parseStringLiteral()}parseSchemaDefinition(){let e=this._lexer.token,t=this.parseDescription();this.expectKeyword("schema");let i=this.parseConstDirectives(),r=this.many(p.f.BRACE_L,this.parseOperationTypeDefinition,p.f.BRACE_R);return this.node(e,{kind:a.f.SCHEMA_DEFINITION,description:t,directives:i,operationTypes:r})}parseOperationTypeDefinition(){let e=this._lexer.token,t=this.parseOperationType();this.expectToken(p.f.COLON);let i=this.parseNamedType();return this.node(e,{kind:a.f.OPERATION_TYPE_DEFINITION,operation:t,type:i})}parseScalarTypeDefinition(){let e=this._lexer.token,t=this.parseDescription();this.expectKeyword("scalar");let i=this.parseName(),r=this.parseConstDirectives();return this.node(e,{kind:a.f.SCALAR_TYPE_DEFINITION,description:t,name:i,directives:r})}parseObjectTypeDefinition(){let e=this._lexer.token,t=this.parseDescription();this.expectKeyword("type");let i=this.parseName(),r=this.parseImplementsInterfaces(),n=this.parseConstDirectives(),o=this.parseFieldsDefinition();return this.node(e,{kind:a.f.OBJECT_TYPE_DEFINITION,description:t,name:i,interfaces:r,directives:n,fields:o})}parseImplementsInterfaces(){return this.expectOptionalKeyword("implements")?this.delimitedMany(p.f.AMP,this.parseNamedType):[]}parseFieldsDefinition(){return this.optionalMany(p.f.BRACE_L,this.parseFieldDefinition,p.f.BRACE_R)}parseFieldDefinition(){let e=this._lexer.token,t=this.parseDescription(),i=this.parseName(),r=this.parseArgumentDefs();this.expectToken(p.f.COLON);let n=this.parseTypeReference(),o=this.parseConstDirectives();return this.node(e,{kind:a.f.FIELD_DEFINITION,description:t,name:i,arguments:r,type:n,directives:o})}parseArgumentDefs(){return this.optionalMany(p.f.PAREN_L,this.parseInputValueDef,p.f.PAREN_R)}parseInputValueDef(){let e,t=this._lexer.token,i=this.parseDescription(),r=this.parseName();this.expectToken(p.f.COLON);let n=this.parseTypeReference();this.expectOptionalToken(p.f.EQUALS)&&(e=this.parseConstValueLiteral());let o=this.parseConstDirectives();return this.node(t,{kind:a.f.INPUT_VALUE_DEFINITION,description:i,name:r,type:n,defaultValue:e,directives:o})}parseInterfaceTypeDefinition(){let e=this._lexer.token,t=this.parseDescription();this.expectKeyword("interface");let i=this.parseName(),r=this.parseImplementsInterfaces(),n=this.parseConstDirectives(),o=this.parseFieldsDefinition();return this.node(e,{kind:a.f.INTERFACE_TYPE_DEFINITION,description:t,name:i,interfaces:r,directives:n,fields:o})}parseUnionTypeDefinition(){let e=this._lexer.token,t=this.parseDescription();this.expectKeyword("union");let i=this.parseName(),r=this.parseConstDirectives(),n=this.parseUnionMemberTypes();return this.node(e,{kind:a.f.UNION_TYPE_DEFINITION,description:t,name:i,directives:r,types:n})}parseUnionMemberTypes(){return this.expectOptionalToken(p.f.EQUALS)?this.delimitedMany(p.f.PIPE,this.parseNamedType):[]}parseEnumTypeDefinition(){let e=this._lexer.token,t=this.parseDescription();this.expectKeyword("enum");let i=this.parseName(),r=this.parseConstDirectives(),n=this.parseEnumValuesDefinition();return this.node(e,{kind:a.f.ENUM_TYPE_DEFINITION,description:t,name:i,directives:r,values:n})}parseEnumValuesDefinition(){return this.optionalMany(p.f.BRACE_L,this.parseEnumValueDefinition,p.f.BRACE_R)}parseEnumValueDefinition(){let e=this._lexer.token,t=this.parseDescription(),i=this.parseEnumValueName(),r=this.parseConstDirectives();return this.node(e,{kind:a.f.ENUM_VALUE_DEFINITION,description:t,name:i,directives:r})}parseEnumValueName(){if("true"===this._lexer.token.value||"false"===this._lexer.token.value||"null"===this._lexer.token.value)throw(0,r.f)(this._lexer.source,this._lexer.token.start,`${m(this._lexer.token)} is reserved and cannot be used for an enum value.`);return this.parseName()}parseInputObjectTypeDefinition(){let e=this._lexer.token,t=this.parseDescription();this.expectKeyword("input");let i=this.parseName(),r=this.parseConstDirectives(),n=this.parseInputFieldsDefinition();return this.node(e,{kind:a.f.INPUT_OBJECT_TYPE_DEFINITION,description:t,name:i,directives:r,fields:n})}parseInputFieldsDefinition(){return this.optionalMany(p.f.BRACE_L,this.parseInputValueDef,p.f.BRACE_R)}parseTypeSystemExtension(){let e=this._lexer.lookahead();if(e.kind===p.f.NAME)switch(e.value){case"schema":return this.parseSchemaExtension();case"scalar":return this.parseScalarTypeExtension();case"type":return this.parseObjectTypeExtension();case"interface":return this.parseInterfaceTypeExtension();case"union":return this.parseUnionTypeExtension();case"enum":return this.parseEnumTypeExtension();case"input":return this.parseInputObjectTypeExtension();case"directive":if(this._options.experimentalDirectivesOnDirectiveDefinitions)return this.parseDirectiveDefinitionExtension()}throw this.unexpected(e)}parseSchemaExtension(){let e=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("schema");let t=this.parseConstDirectives(),i=this.optionalMany(p.f.BRACE_L,this.parseOperationTypeDefinition,p.f.BRACE_R);if(0===t.length&&0===i.length)throw this.unexpected();return this.node(e,{kind:a.f.SCHEMA_EXTENSION,directives:t,operationTypes:i})}parseScalarTypeExtension(){let e=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("scalar");let t=this.parseName(),i=this.parseConstDirectives();if(0===i.length)throw this.unexpected();return this.node(e,{kind:a.f.SCALAR_TYPE_EXTENSION,name:t,directives:i})}parseObjectTypeExtension(){let e=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("type");let t=this.parseName(),i=this.parseImplementsInterfaces(),r=this.parseConstDirectives(),n=this.parseFieldsDefinition();if(0===i.length&&0===r.length&&0===n.length)throw this.unexpected();return this.node(e,{kind:a.f.OBJECT_TYPE_EXTENSION,name:t,interfaces:i,directives:r,fields:n})}parseInterfaceTypeExtension(){let e=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("interface");let t=this.parseName(),i=this.parseImplementsInterfaces(),r=this.parseConstDirectives(),n=this.parseFieldsDefinition();if(0===i.length&&0===r.length&&0===n.length)throw this.unexpected();return this.node(e,{kind:a.f.INTERFACE_TYPE_EXTENSION,name:t,interfaces:i,directives:r,fields:n})}parseUnionTypeExtension(){let e=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("union");let t=this.parseName(),i=this.parseConstDirectives(),r=this.parseUnionMemberTypes();if(0===i.length&&0===r.length)throw this.unexpected();return this.node(e,{kind:a.f.UNION_TYPE_EXTENSION,name:t,directives:i,types:r})}parseEnumTypeExtension(){let e=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("enum");let t=this.parseName(),i=this.parseConstDirectives(),r=this.parseEnumValuesDefinition();if(0===i.length&&0===r.length)throw this.unexpected();return this.node(e,{kind:a.f.ENUM_TYPE_EXTENSION,name:t,directives:i,values:r})}parseInputObjectTypeExtension(){let e=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("input");let t=this.parseName(),i=this.parseConstDirectives(),r=this.parseInputFieldsDefinition();if(0===i.length&&0===r.length)throw this.unexpected();return this.node(e,{kind:a.f.INPUT_OBJECT_TYPE_EXTENSION,name:t,directives:i,fields:r})}parseDirectiveDefinitionExtension(){let e=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("directive"),this.expectToken(p.f.AT);let t=this.parseName(),i=this.parseConstDirectives();if(0===i.length)throw this.unexpected();return this.node(e,{kind:a.f.DIRECTIVE_EXTENSION,name:t,directives:i})}parseDirectiveDefinition(){let e=this._lexer.token,t=this.parseDescription();this.expectKeyword("directive"),this.expectToken(p.f.AT);let i=this.parseName(),r=this.parseArgumentDefs(),n=this._options.experimentalDirectivesOnDirectiveDefinitions?this.parseConstDirectives():[],o=this.expectOptionalKeyword("repeatable");this.expectKeyword("on");let s=this.parseDirectiveLocations();return this.node(e,{kind:a.f.DIRECTIVE_DEFINITION,description:t,name:i,arguments:r,directives:n,repeatable:o,locations:s})}parseDirectiveLocations(){return this.delimitedMany(p.f.PIPE,this.parseDirectiveLocation)}parseDirectiveLocation(){let e=this._lexer.token,t=this.parseName();if(Object.prototype.hasOwnProperty.call(o.f,t.value))return t;throw this.unexpected(e)}parseSchemaCoordinate(){let e,t,i=this._lexer.token,r=this.expectOptionalToken(p.f.AT),n=this.parseName();return(!r&&this.expectOptionalToken(p.f.DOT)&&(e=this.parseName()),(r||e)&&this.expectOptionalToken(p.f.PAREN_L)&&(t=this.parseName(),this.expectToken(p.f.COLON),this.expectToken(p.f.PAREN_R)),r)?t?this.node(i,{kind:a.f.DIRECTIVE_ARGUMENT_COORDINATE,name:n,argumentName:t}):this.node(i,{kind:a.f.DIRECTIVE_COORDINATE,name:n}):e?t?this.node(i,{kind:a.f.ARGUMENT_COORDINATE,name:n,fieldName:e,argumentName:t}):this.node(i,{kind:a.f.MEMBER_COORDINATE,name:n,memberName:e}):this.node(i,{kind:a.f.TYPE_COORDINATE,name:n})}node(e,t){return!0!==this._options.noLocation&&(t.loc=new n.a(e,this._lexer.lastToken,this._lexer.source)),t}peek(e){return this._lexer.token.kind===e}expectToken(e){let t=this._lexer.token;if(t.kind===e)return this.advanceLexer(),t;throw(0,r.f)(this._lexer.source,t.start,`Expected ${h(e)}, found ${m(t)}.`)}expectOptionalToken(e){return this._lexer.token.kind===e&&(this.advanceLexer(),!0)}expectKeyword(e){let t=this._lexer.token;if(t.kind===p.f.NAME&&t.value===e)this.advanceLexer();else throw(0,r.f)(this._lexer.source,t.start,`Expected "${e}", found ${m(t)}.`)}expectOptionalKeyword(e){let t=this._lexer.token;return t.kind===p.f.NAME&&t.value===e&&(this.advanceLexer(),!0)}unexpected(e){let t=null!=e?e:this._lexer.token;return(0,r.f)(this._lexer.source,t.start,`Unexpected ${m(t)}.`)}any(e,t,i){this.expectToken(e);let r=[];for(;!this.expectOptionalToken(i);)r.push(t.call(this));return r}optionalMany(e,t,i){if(this.expectOptionalToken(e)){let e=[];do e.push(t.call(this));while(!this.expectOptionalToken(i))return e}return[]}many(e,t,i){this.expectToken(e);let r=[];do r.push(t.call(this));while(!this.expectOptionalToken(i))return r}delimitedMany(e,t){this.expectOptionalToken(e);let i=[];do i.push(t.call(this));while(this.expectOptionalToken(e))return i}advanceLexer(){let{maxTokens:e}=this._options,t=this._lexer.advance();if(t.kind!==p.f.EOF&&(++this._tokenCounter,void 0!==e&&this._tokenCounter>e))throw(0,r.f)(this._lexer.source,t.start,`Document contains more that ${e} tokens. Parsing aborted.`)}}function m(e){let t=e.value;return h(e.kind)+(null!=t?` "${t}"`:"")}function h(e){return(0,s.l)(e)?`"${e}"`:e}var I=new Map,y=new Map,$=!0,g=!1;function v(e){return e.replace(/[\s,]+/g," ").trim()}function k(e){for(var t=[],r=1;r<arguments.length;r++)t[r-1]=arguments[r];"string"==typeof e&&(e=[e]);var n=e[0];return t.forEach(function(t,i){t&&"Document"===t.kind?n+=t.loc.source.body:n+=t,n+=e[i+1]}),function(e){var t=v(e);if(!I.has(t)){let c,d;var r,n,o,a,s,u=(Object.defineProperty(d=(c=new f(e,{experimentalFragmentVariables:g,allowLegacyFragmentVariables:g,experimentalFragmentArguments:g})).parseDocument(),"tokenCount",{enumerable:!1,value:c.tokenCount}),d);if(!u||"Document"!==u.kind)throw Error("Not a valid GraphQL document.");I.set(t,((a=new Set((r=new Set,n=[],u.definitions.forEach(function(e){if("FragmentDefinition"===e.kind){var t,i=e.name.value,o=v((t=e.loc).source.body.substring(t.start,t.end)),a=y.get(i);a&&!a.has(o)?$&&console.warn("Warning: fragment with name "+i+" already exists.\ngraphql-tag enforces all fragment names across your application to be unique; read more about\nthis in the docs: http://dev.apollodata.com/core/fragments.html#unique-names"):a||y.set(i,a=new Set),a.add(o),r.has(o)||(r.add(o),n.push(e))}else n.push(e)}),o=(0,i.u)((0,i.u)({},u),{definitions:n})).definitions)).forEach(function(e){e.loc&&delete e.loc,Object.keys(e).forEach(function(t){var i=e[t];i&&"object"==typeof i&&a.add(i)})}),(s=o.loc)&&(delete s.startToken,delete s.endToken),o))}return I.get(t)}(n)}var b=k;(t=k||(k={})).gql=b,t.resetCaches=function(){I.clear(),y.clear()},t.disableFragmentWarnings=function(){$=!1},t.enableExperimentalFragmentVariables=function(){g=!0},t.disableExperimentalFragmentVariables=function(){g=!1},k.default=k,e.s(["f",0,k],159080)},148418,e=>{"use strict";let t=/\r\n|[\n\r]/g;function i(e,i){let r=0,n=1;for(let o of e.body.matchAll(t)){if("number"==typeof o.index||function(e){if(!e)throw Error("Unexpected invariant triggered.")}(!1),o.index>=i)break;r=o.index+o[0].length,n+=1}return{line:n,column:i+1-r}}function r(e,t){let i=e.locationOffset.column-1,r="".padStart(i)+e.body,o=t.line-1,a=e.locationOffset.line-1,s=t.line+a,u=1===t.line?i:0,c=t.column+u,d=`${e.name}:${s}:${c}
`,l=r.split(/\r\n|[\n\r]/g),p=l[o];if(p.length>120){let e=Math.floor(c/80),t=[];for(let e=0;e<p.length;e+=80)t.push(p.slice(e,e+80));return d+n([[`${s} |`,t[0]],...t.slice(1,e+1).map(e=>["|",e]),["|","^".padStart(c%80)],["|",t[e+1]]])}return d+n([[`${s-1} |`,l[o-1]],[`${s} |`,p],["|","^".padStart(c)],[`${s+1} |`,l[o+1]]])}function n(e){let t=e.filter(([e,t])=>void 0!==t),i=Math.max(...t.map(([e])=>e.length));return t.map(([e,t])=>e.padStart(i)+(t?" "+t:"")).join("\n")}class o extends Error{constructor(e,...t){var r,n,s,u;let c,{nodes:d,source:l,positions:p,path:f,originalError:m,extensions:h}=null==(c=t[0])||"kind"in c||"length"in c?{nodes:c,source:t[1],positions:t[2],path:t[3],originalError:t[4],extensions:t[5]}:c;super(e),this.name="GraphQLError",this.path=null!=f?f:void 0,this.originalError=null!=m?m:void 0,this.nodes=a(Array.isArray(d)?d:d?[d]:void 0);let I=a(null==(r=this.nodes)?void 0:r.map(e=>e.loc).filter(e=>null!=e));this.source=null!=l?l:null==I||null==(n=I[0])?void 0:n.source,this.positions=null!=p?p:null==I?void 0:I.map(e=>e.start),this.locations=p&&l?p.map(e=>i(l,e)):null==I?void 0:I.map(e=>i(e.source,e.start));let y="object"==typeof(u=null==m?void 0:m.extensions)&&null!==u?null==m?void 0:m.extensions:void 0;this.extensions=null!=(s=null!=h?h:y)?s:Object.create(null),Object.defineProperties(this,{message:{writable:!0,enumerable:!0},name:{enumerable:!1},nodes:{enumerable:!1},source:{enumerable:!1},positions:{enumerable:!1},originalError:{enumerable:!1}}),null!=m&&m.stack?Object.defineProperty(this,"stack",{value:m.stack,writable:!0,configurable:!0}):Error.captureStackTrace?Error.captureStackTrace(this,o):Object.defineProperty(this,"stack",{value:Error().stack,writable:!0,configurable:!0})}get[Symbol.toStringTag](){return"GraphQLError"}toString(){let e=this.message;if(this.nodes)for(let n of this.nodes){var t;n.loc&&(e+="\n\n"+r((t=n.loc).source,i(t.source,t.start)))}else if(this.source&&this.locations)for(let t of this.locations)e+="\n\n"+r(this.source,t);return e}toJSON(){let e={message:this.message};return null!=this.locations&&(e.locations=this.locations),null!=this.path&&(e.path=this.path),null!=this.extensions&&Object.keys(this.extensions).length>0&&(e.extensions=this.extensions),e}}function a(e){return void 0===e||0===e.length?void 0:e}e.s(["f",0,function(e,t,i){return new o(`Syntax Error: ${i}`,{source:e,positions:[t]})}],148418)},417405,328262,e=>{"use strict";e.s(["f",0,function(e,t){if(!e)throw Error(t)}],417405);e.s(["f",0,function(e){return function e(t,i){switch(typeof t){case"string":return JSON.stringify(t);case"function":return t.name?`[function ${t.name}]`:"[function]";case"object":return function(t,i){let r;if(null===t)return"null";if(i.includes(t))return"[Circular]";let n=[...i,t];if("function"==typeof t.toJSON){let i=t.toJSON();if(i!==t)return"string"==typeof i?i:e(i,n)}else if(Array.isArray(t)){var o,a,s=t,u=n;if(0===s.length)return"[]";if(u.length>2)return"[Array]";let i=Math.min(10,s.length),r=s.length-i,c=[];for(let t=0;t<i;++t)c.push(e(s[t],u));return 1===r?c.push("... 1 more item"):r>1&&c.push(`... ${r} more items`),"["+c.join(", ")+"]"}return o=t,a=n,0===(r=Object.entries(o)).length?"{}":a.length>2?"["+function(e){let t=Object.prototype.toString.call(e).replace(/^\[object /,"").replace(/]$/,"");if("Object"===t&&"function"==typeof e.constructor){let t=e.constructor.name;if("string"==typeof t&&""!==t)return t}return t}(o)+"]":"{ "+r.map(([t,i])=>t+": "+e(i,a)).join(", ")+" }"}(t,i);default:return String(t)}}(e,[])}],328262)},442341,e=>{"use strict";var t,i;class r{constructor(e,t,i){this.start=e.start,this.end=t.end,this.startToken=e,this.endToken=t,this.source=i}get[Symbol.toStringTag](){return"Location"}toJSON(){return{start:this.start,end:this.end}}}class n{constructor(e,t,i,r,n,o){this.kind=e,this.start=t,this.end=i,this.line=r,this.column=n,this.value=o,this.prev=null,this.next=null}get[Symbol.toStringTag](){return"Token"}toJSON(){return{kind:this.kind,value:this.value,line:this.line,column:this.column}}}let o={Name:[],Document:["definitions"],OperationDefinition:["description","name","variableDefinitions","directives","selectionSet"],VariableDefinition:["description","variable","type","defaultValue","directives"],Variable:["name"],SelectionSet:["selections"],Field:["alias","name","arguments","directives","selectionSet"],Argument:["name","value"],FragmentSpread:["name","directives"],InlineFragment:["typeCondition","directives","selectionSet"],FragmentDefinition:["description","name","variableDefinitions","typeCondition","directives","selectionSet"],IntValue:[],FloatValue:[],StringValue:[],BooleanValue:[],NullValue:[],EnumValue:[],ListValue:["values"],ObjectValue:["fields"],ObjectField:["name","value"],Directive:["name","arguments"],NamedType:["name"],ListType:["type"],NonNullType:["type"],SchemaDefinition:["description","directives","operationTypes"],OperationTypeDefinition:["type"],ScalarTypeDefinition:["description","name","directives"],ObjectTypeDefinition:["description","name","interfaces","directives","fields"],FieldDefinition:["description","name","arguments","type","directives"],InputValueDefinition:["description","name","type","defaultValue","directives"],InterfaceTypeDefinition:["description","name","interfaces","directives","fields"],UnionTypeDefinition:["description","name","directives","types"],EnumTypeDefinition:["description","name","directives","values"],EnumValueDefinition:["description","name","directives"],InputObjectTypeDefinition:["description","name","directives","fields"],DirectiveDefinition:["description","name","arguments","directives","locations"],SchemaExtension:["directives","operationTypes"],DirectiveExtension:["name","directives"],ScalarTypeExtension:["name","directives"],ObjectTypeExtension:["name","interfaces","directives","fields"],InterfaceTypeExtension:["name","interfaces","directives","fields"],UnionTypeExtension:["name","directives","types"],EnumTypeExtension:["name","directives","values"],InputObjectTypeExtension:["name","directives","fields"],TypeCoordinate:["name"],MemberCoordinate:["name","memberName"],ArgumentCoordinate:["name","fieldName","argumentName"],DirectiveCoordinate:["name"],DirectiveArgumentCoordinate:["name","argumentName"]},a=new Set(Object.keys(o));(i=t||(t={})).QUERY="query",i.MUTATION="mutation",i.SUBSCRIPTION="subscription",e.s(["a",0,r,"E",0,t,"Q",0,o,"_",0,n,"t",0,function(e){let t=null==e?void 0:e.kind;return"string"==typeof t&&a.has(t)}])},267757,210696,e=>{"use strict";function t(e){return 9===e||32===e}function i(e){return e>=48&&e<=57}function r(e){return e>=97&&e<=122||e>=65&&e<=90}e.s(["J",0,i,"E",0,function(e){return r(e)||i(e)||95===e},"C",0,function(e){return r(e)||95===e},"S",0,t],210696),e.s(["X",0,function(e){var i,r;let n=Number.MAX_SAFE_INTEGER,o=null,a=-1;for(let i=0;i<e.length;++i){let s=e[i],u=function(e){let i=0;for(;i<e.length&&t(e.charCodeAt(i));)++i;return i}(s);u!==s.length&&(o=null!=(r=o)?r:i,a=i,0!==i&&u<n&&(n=u))}return e.map((e,t)=>0===t?e:e.slice(n)).slice(null!=(i=o)?i:0,a+1)},"V",0,function(e,i){let r=e.replace(/"""/g,'\\"""'),n=r.split(/\r\n|[\n\r]/g),o=1===n.length,a=n.length>1&&n.slice(1).every(e=>0===e.length||t(e.charCodeAt(0))),s=r.endsWith('\\"""'),u=e.endsWith('"')&&!s,c=e.endsWith("\\"),d=u||c,l=!(null!=i&&i.minimize)&&(!o||e.length>70||d||a||s),p="",f=o&&t(e.charCodeAt(0));return(l&&!f||a)&&(p+="\n"),p+=r,(l||d)&&(p+="\n"),'"""'+p+'"""'}],267757)},959570,e=>{"use strict";var t,i;(i=t||(t={})).QUERY="QUERY",i.MUTATION="MUTATION",i.SUBSCRIPTION="SUBSCRIPTION",i.FIELD="FIELD",i.FRAGMENT_DEFINITION="FRAGMENT_DEFINITION",i.FRAGMENT_SPREAD="FRAGMENT_SPREAD",i.INLINE_FRAGMENT="INLINE_FRAGMENT",i.VARIABLE_DEFINITION="VARIABLE_DEFINITION",i.SCHEMA="SCHEMA",i.SCALAR="SCALAR",i.OBJECT="OBJECT",i.FIELD_DEFINITION="FIELD_DEFINITION",i.ARGUMENT_DEFINITION="ARGUMENT_DEFINITION",i.INTERFACE="INTERFACE",i.UNION="UNION",i.ENUM="ENUM",i.ENUM_VALUE="ENUM_VALUE",i.INPUT_OBJECT="INPUT_OBJECT",i.INPUT_FIELD_DEFINITION="INPUT_FIELD_DEFINITION",i.DIRECTIVE_DEFINITION="DIRECTIVE_DEFINITION",e.s(["f",0,t])},206699,e=>{"use strict";var t,i;(i=t||(t={})).NAME="Name",i.DOCUMENT="Document",i.OPERATION_DEFINITION="OperationDefinition",i.VARIABLE_DEFINITION="VariableDefinition",i.SELECTION_SET="SelectionSet",i.FIELD="Field",i.ARGUMENT="Argument",i.FRAGMENT_SPREAD="FragmentSpread",i.INLINE_FRAGMENT="InlineFragment",i.FRAGMENT_DEFINITION="FragmentDefinition",i.VARIABLE="Variable",i.INT="IntValue",i.FLOAT="FloatValue",i.STRING="StringValue",i.BOOLEAN="BooleanValue",i.NULL="NullValue",i.ENUM="EnumValue",i.LIST="ListValue",i.OBJECT="ObjectValue",i.OBJECT_FIELD="ObjectField",i.DIRECTIVE="Directive",i.NAMED_TYPE="NamedType",i.LIST_TYPE="ListType",i.NON_NULL_TYPE="NonNullType",i.SCHEMA_DEFINITION="SchemaDefinition",i.OPERATION_TYPE_DEFINITION="OperationTypeDefinition",i.SCALAR_TYPE_DEFINITION="ScalarTypeDefinition",i.OBJECT_TYPE_DEFINITION="ObjectTypeDefinition",i.FIELD_DEFINITION="FieldDefinition",i.INPUT_VALUE_DEFINITION="InputValueDefinition",i.INTERFACE_TYPE_DEFINITION="InterfaceTypeDefinition",i.UNION_TYPE_DEFINITION="UnionTypeDefinition",i.ENUM_TYPE_DEFINITION="EnumTypeDefinition",i.ENUM_VALUE_DEFINITION="EnumValueDefinition",i.INPUT_OBJECT_TYPE_DEFINITION="InputObjectTypeDefinition",i.DIRECTIVE_DEFINITION="DirectiveDefinition",i.SCHEMA_EXTENSION="SchemaExtension",i.DIRECTIVE_EXTENSION="DirectiveExtension",i.SCALAR_TYPE_EXTENSION="ScalarTypeExtension",i.OBJECT_TYPE_EXTENSION="ObjectTypeExtension",i.INTERFACE_TYPE_EXTENSION="InterfaceTypeExtension",i.UNION_TYPE_EXTENSION="UnionTypeExtension",i.ENUM_TYPE_EXTENSION="EnumTypeExtension",i.INPUT_OBJECT_TYPE_EXTENSION="InputObjectTypeExtension",i.TYPE_COORDINATE="TypeCoordinate",i.MEMBER_COORDINATE="MemberCoordinate",i.ARGUMENT_COORDINATE="ArgumentCoordinate",i.DIRECTIVE_COORDINATE="DirectiveCoordinate",i.DIRECTIVE_ARGUMENT_COORDINATE="DirectiveArgumentCoordinate",e.s(["f",0,t])},629730,100477,e=>{"use strict";var t,i,r=e.i(148418),n=e.i(442341),o=e.i(267757),a=e.i(210696);(t=i||(i={})).SOF="<SOF>",t.EOF="<EOF>",t.BANG="!",t.DOLLAR="$",t.AMP="&",t.PAREN_L="(",t.PAREN_R=")",t.DOT=".",t.SPREAD="...",t.COLON=":",t.EQUALS="=",t.AT="@",t.BRACKET_L="[",t.BRACKET_R="]",t.BRACE_L="{",t.PIPE="|",t.BRACE_R="}",t.NAME="Name",t.INT="Int",t.FLOAT="Float",t.STRING="String",t.BLOCK_STRING="BlockString",t.COMMENT="Comment",e.s(["f",0,i],100477);class s{constructor(e){let t=new n._(i.SOF,0,0,0,0);this.source=e,this.lastToken=t,this.token=t,this.line=1,this.lineStart=0}get[Symbol.toStringTag](){return"Lexer"}advance(){return this.lastToken=this.token,this.token=this.lookahead()}lookahead(){let e=this.token;if(e.kind!==i.EOF)do if(e.next)e=e.next;else{let t=function(e,t){let n=e.source.body,s=n.length,y=t;for(;y<s;){let t=n.charCodeAt(y);switch(t){case 65279:case 9:case 32:case 44:++y;continue;case 10:++y,++e.line,e.lineStart=y;continue;case 13:10===n.charCodeAt(y+1)?y+=2:++y,++e.line,e.lineStart=y;continue;case 35:return function(e,t){let r=e.source.body,n=r.length,o=t+1;for(;o<n;){let e=r.charCodeAt(o);if(10===e||13===e)break;if(u(e))++o;else if(c(r,o))o+=2;else break}return f(e,i.COMMENT,t,o,r.slice(t+1,o))}(e,y);case 33:return f(e,i.BANG,y,y+1);case 36:return f(e,i.DOLLAR,y,y+1);case 38:return f(e,i.AMP,y,y+1);case 40:return f(e,i.PAREN_L,y,y+1);case 41:return f(e,i.PAREN_R,y,y+1);case 46:if(46===n.charCodeAt(y+1)&&46===n.charCodeAt(y+2))return f(e,i.SPREAD,y,y+3);break;case 58:return f(e,i.COLON,y,y+1);case 61:return f(e,i.EQUALS,y,y+1);case 64:return f(e,i.AT,y,y+1);case 91:return f(e,i.BRACKET_L,y,y+1);case 93:return f(e,i.BRACKET_R,y,y+1);case 123:return f(e,i.BRACE_L,y,y+1);case 124:return f(e,i.PIPE,y,y+1);case 125:return f(e,i.BRACE_R,y,y+1);case 34:if(34===n.charCodeAt(y+1)&&34===n.charCodeAt(y+2))return function(e,t){let n=e.source.body,a=n.length,s=e.lineStart,d=t+3,l=d,m="",h=[];for(;d<a;){let a=n.charCodeAt(d);if(34===a&&34===n.charCodeAt(d+1)&&34===n.charCodeAt(d+2)){m+=n.slice(l,d),h.push(m);let r=f(e,i.BLOCK_STRING,t,d+3,(0,o.X)(h).join("\n"));return e.line+=h.length-1,e.lineStart=s,r}if(92===a&&34===n.charCodeAt(d+1)&&34===n.charCodeAt(d+2)&&34===n.charCodeAt(d+3)){m+=n.slice(l,d),l=d+1,d+=4;continue}if(10===a||13===a){m+=n.slice(l,d),h.push(m),13===a&&10===n.charCodeAt(d+1)?d+=2:++d,m="",l=d,s=d;continue}if(u(a))++d;else if(c(n,d))d+=2;else throw(0,r.f)(e.source,d,`Invalid character within String: ${p(e,d)}.`)}throw(0,r.f)(e.source,d,"Unterminated string.")}(e,y);return function(e,t){let n=e.source.body,o=n.length,a=t+1,s=a,m="";for(;a<o;){let o=n.charCodeAt(a);if(34===o)return m+=n.slice(s,a),f(e,i.STRING,t,a+1,m);if(92===o){m+=n.slice(s,a);let t=117===n.charCodeAt(a+1)?123===n.charCodeAt(a+2)?function(e,t){let i=e.source.body,n=0,o=3;for(;o<12;){let e=i.charCodeAt(t+o++);if(125===e){if(o<5||!u(n))break;return{value:String.fromCodePoint(n),size:o}}if((n=n<<4|I(e))<0)break}throw(0,r.f)(e.source,t,`Invalid Unicode escape sequence: "${i.slice(t,t+o)}".`)}(e,a):function(e,t){let i=e.source.body,n=h(i,t+2);if(u(n))return{value:String.fromCodePoint(n),size:6};if(d(n)&&92===i.charCodeAt(t+6)&&117===i.charCodeAt(t+7)){let e=h(i,t+8);if(l(e))return{value:String.fromCodePoint(n,e),size:12}}throw(0,r.f)(e.source,t,`Invalid Unicode escape sequence: "${i.slice(t,t+6)}".`)}(e,a):function(e,t){let i=e.source.body;switch(i.charCodeAt(t+1)){case 34:return{value:'"',size:2};case 92:return{value:"\\",size:2};case 47:return{value:"/",size:2};case 98:return{value:"\b",size:2};case 102:return{value:"\f",size:2};case 110:return{value:"\n",size:2};case 114:return{value:"\r",size:2};case 116:return{value:"	",size:2}}throw(0,r.f)(e.source,t,`Invalid character escape sequence: "${i.slice(t,t+2)}".`)}(e,a);m+=t.value,a+=t.size,s=a;continue}if(10===o||13===o)break;if(u(o))++a;else if(c(n,a))a+=2;else throw(0,r.f)(e.source,a,`Invalid character within String: ${p(e,a)}.`)}throw(0,r.f)(e.source,a,"Unterminated string.")}(e,y)}if((0,a.J)(t)||45===t)return function(e,t,n){let o=e.source.body,s=t,u=n,c=!1;if(45===u&&(u=o.charCodeAt(++s)),48===u){if(u=o.charCodeAt(++s),(0,a.J)(u))throw(0,r.f)(e.source,s,`Invalid number, unexpected digit after 0: ${p(e,s)}.`)}else s=m(e,s,u),u=o.charCodeAt(s);if(46===u&&(c=!0,u=o.charCodeAt(++s),s=m(e,s,u),u=o.charCodeAt(s)),(69===u||101===u)&&(c=!0,(43===(u=o.charCodeAt(++s))||45===u)&&(u=o.charCodeAt(++s)),s=m(e,s,u),u=o.charCodeAt(s)),46===u||(0,a.C)(u))throw(0,r.f)(e.source,s,`Invalid number, expected digit but got: ${p(e,s)}.`);return f(e,c?i.FLOAT:i.INT,t,s,o.slice(t,s))}(e,y,t);if((0,a.C)(t))return function(e,t){let r=e.source.body,n=r.length,o=t+1;for(;o<n;){let e=r.charCodeAt(o);if((0,a.E)(e))++o;else break}return f(e,i.NAME,t,o,r.slice(t,o))}(e,y);throw(0,r.f)(e.source,y,39===t?"Unexpected single quote character ('), did you mean to use a double quote (\")?":u(t)||c(n,y)?`Unexpected character: ${p(e,y)}.`:`Invalid character: ${p(e,y)}.`)}return f(e,i.EOF,s,s)}(this,e.end);e.next=t,t.prev=e,e=t}while(e.kind===i.COMMENT)return e}}function u(e){return e>=0&&e<=55295||e>=57344&&e<=1114111}function c(e,t){return d(e.charCodeAt(t))&&l(e.charCodeAt(t+1))}function d(e){return e>=55296&&e<=56319}function l(e){return e>=56320&&e<=57343}function p(e,t){let r=e.source.body.codePointAt(t);if(void 0===r)return i.EOF;if(r>=32&&r<=126){let e=String.fromCodePoint(r);return'"'===e?"'\"'":`"${e}"`}return"U+"+r.toString(16).toUpperCase().padStart(4,"0")}function f(e,t,i,r,o){let a=e.line,s=1+i-e.lineStart;return new n._(t,i,r,a,s,o)}function m(e,t,i){if(!(0,a.J)(i))throw(0,r.f)(e.source,t,`Invalid number, expected digit but got: ${p(e,t)}.`);let n=e.source.body,o=t+1;for(;(0,a.J)(n.charCodeAt(o));)++o;return o}function h(e,t){return I(e.charCodeAt(t))<<12|I(e.charCodeAt(t+1))<<8|I(e.charCodeAt(t+2))<<4|I(e.charCodeAt(t+3))}function I(e){return e>=48&&e<=57?e-48:e>=65&&e<=70?e-55:e>=97&&e<=102?e-87:-1}e.s(["Y",0,s,"l",0,function(e){return e===i.BANG||e===i.DOLLAR||e===i.AMP||e===i.PAREN_L||e===i.PAREN_R||e===i.DOT||e===i.SPREAD||e===i.COLON||e===i.EQUALS||e===i.AT||e===i.BRACKET_L||e===i.BRACKET_R||e===i.BRACE_L||e===i.PIPE||e===i.BRACE_R}],629730)},502088,e=>{"use strict";var t=e.i(417405),i=e.i(328262),r=e.i(442341),n=e.i(206699);let o=Object.freeze({});e.s(["z",0,o,"c",0,function(e,a,s=r.Q){let u,c,d,l=new Map;for(let e of Object.values(n.f))l.set(e,function(e,t){let i=e[t];return"object"==typeof i?i:"function"==typeof i?{enter:i,leave:void 0}:{enter:e.enter,leave:e.leave}}(a,e));let p=Array.isArray(e),f=[e],m=-1,h=[],I=e,y=[],$=[];do{var g,v,k;let e,n=++m===f.length,b=n&&0!==h.length;if(n){if(c=0===$.length?void 0:y[y.length-1],I=d,d=$.pop(),b)if(p){I=I.slice();let e=0;for(let[t,i]of h){let r=t-e;null===i?(I.splice(r,1),e++):I[r]=i}}else for(let[e,t]of(I={...I},h))I[e]=t;m=u.index,f=u.keys,h=u.edits,p=u.inArray,u=u.prev}else if(d){if(null==(I=d[c=p?m:f[m]]))continue;y.push(c)}if(!Array.isArray(I)){(0,r.t)(I)||(0,t.f)(!1,`Invalid AST Node: ${(0,i.f)(I)}.`);let s=n?null==(g=l.get(I.kind))?void 0:g.leave:null==(v=l.get(I.kind))?void 0:v.enter;if((e=null==s?void 0:s.call(a,I,c,d,y,$))===o)break;if(!1===e){if(!n){y.pop();continue}}else if(void 0!==e&&(h.push([c,e]),!n))if((0,r.t)(e))I=e;else{y.pop();continue}}void 0===e&&b&&h.push([c,I]),n?y.pop():(u={inArray:p,index:m,keys:f,edits:h,prev:u},f=(p=Array.isArray(I))?I:null!=(k=s[I.kind])?k:[],m=-1,h=[],d&&$.push(d),d=I)}while(void 0!==u)return 0!==h.length?h[h.length-1][1]:e}])},811818,(e,t,i)=>{"use strict";t.exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=void 0,t.exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=void 0,t.exports.__SERVER_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=void 0,Object.assign(t.exports,e.r(191788))},625945,e=>{"use strict";function t(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,r=Array(t);i<t;i++)r[i]=e[i];return r}function i(e,t){for(var i=0;i<t.length;i++){var r=t[i];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function r(e,t,r){return t&&i(e.prototype,t),r&&i(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}var n=function(){return"function"==typeof Symbol},o=function(e){return n()&&!!Symbol[e]},a=function(e){return o(e)?Symbol[e]:"@@"+e};n()&&!o("observable")&&(Symbol.observable=Symbol("observable"));var s=a("iterator"),u=a("observable"),c=a("species");function d(e,t){var i=e[t];if(null!=i){if("function"!=typeof i)throw TypeError(i+" is not a function");return i}}function l(e){var t=e.constructor;return void 0!==t&&null===(t=t[c])&&(t=void 0),void 0!==t?t:v}function p(e){p.log?p.log(e):setTimeout(function(){throw e})}function f(e){Promise.resolve().then(function(){try{e()}catch(e){p(e)}})}function m(e){var t=e._cleanup;if(void 0!==t&&(e._cleanup=void 0,t))try{if("function"==typeof t)t();else{var i=d(t,"unsubscribe");i&&i.call(t)}}catch(e){p(e)}}function h(e){e._observer=void 0,e._queue=void 0,e._state="closed"}function I(e,t,i){e._state="running";var r=e._observer;try{var n=d(r,t);switch(t){case"next":n&&n.call(r,i);break;case"error":if(h(e),n)n.call(r,i);else throw i;break;case"complete":h(e),n&&n.call(r)}}catch(e){p(e)}"closed"===e._state?m(e):"running"===e._state&&(e._state="ready")}function y(e,t,i){if("closed"!==e._state){if("buffering"===e._state)return void e._queue.push({type:t,value:i});if("ready"!==e._state){e._state="buffering",e._queue=[{type:t,value:i}],f(function(){var t=e._queue;if(t){e._queue=void 0,e._state="ready";for(var i=0;i<t.length&&(I(e,t[i].type,t[i].value),"closed"!==e._state);++i);}});return}I(e,t,i)}}var $=function(){function e(e,t){this._cleanup=void 0,this._observer=e,this._queue=void 0,this._state="initializing";var i=new g(this);try{this._cleanup=t.call(void 0,i)}catch(e){i.error(e)}"initializing"===this._state&&(this._state="ready")}return e.prototype.unsubscribe=function(){"closed"!==this._state&&(h(this),m(this))},r(e,[{key:"closed",get:function(){return"closed"===this._state}}]),e}(),g=function(){function e(e){this._subscription=e}var t=e.prototype;return t.next=function(e){y(this._subscription,"next",e)},t.error=function(e){y(this._subscription,"error",e)},t.complete=function(){y(this._subscription,"complete")},r(e,[{key:"closed",get:function(){return"closed"===this._subscription._state}}]),e}(),v=function(){function e(t){if(!(this instanceof e))throw TypeError("Observable cannot be called as a function");if("function"!=typeof t)throw TypeError("Observable initializer must be a function");this._subscriber=t}var i=e.prototype;return i.subscribe=function(e){return("object"!=typeof e||null===e)&&(e={next:e,error:arguments[1],complete:arguments[2]}),new $(e,this._subscriber)},i.forEach=function(e){var t=this;return new Promise(function(i,r){if("function"!=typeof e)return void r(TypeError(e+" is not a function"));function n(){o.unsubscribe(),i()}var o=t.subscribe({next:function(t){try{e(t,n)}catch(e){r(e),o.unsubscribe()}},error:r,complete:i})})},i.map=function(e){var t=this;if("function"!=typeof e)throw TypeError(e+" is not a function");return new(l(this))(function(i){return t.subscribe({next:function(t){try{t=e(t)}catch(e){return i.error(e)}i.next(t)},error:function(e){i.error(e)},complete:function(){i.complete()}})})},i.filter=function(e){var t=this;if("function"!=typeof e)throw TypeError(e+" is not a function");return new(l(this))(function(i){return t.subscribe({next:function(t){try{if(!e(t))return}catch(e){return i.error(e)}i.next(t)},error:function(e){i.error(e)},complete:function(){i.complete()}})})},i.reduce=function(e){var t=this;if("function"!=typeof e)throw TypeError(e+" is not a function");var i=l(this),r=arguments.length>1,n=!1,o=arguments[1],a=o;return new i(function(i){return t.subscribe({next:function(t){var o=!n;if(n=!0,!o||r)try{a=e(a,t)}catch(e){return i.error(e)}else a=t},error:function(e){i.error(e)},complete:function(){if(!n&&!r)return i.error(TypeError("Cannot reduce an empty sequence"));i.next(a),i.complete()}})})},i.concat=function(){for(var e=this,t=arguments.length,i=Array(t),r=0;r<t;r++)i[r]=arguments[r];var n=l(this);return new n(function(t){var r,o=0;return!function e(a){r=a.subscribe({next:function(e){t.next(e)},error:function(e){t.error(e)},complete:function(){o===i.length?(r=void 0,t.complete()):e(n.from(i[o++]))}})}(e),function(){r&&(r.unsubscribe(),r=void 0)}})},i.flatMap=function(e){var t=this;if("function"!=typeof e)throw TypeError(e+" is not a function");var i=l(this);return new i(function(r){var n=[],o=t.subscribe({next:function(t){if(e)try{t=e(t)}catch(e){return r.error(e)}var o=i.from(t).subscribe({next:function(e){r.next(e)},error:function(e){r.error(e)},complete:function(){var e=n.indexOf(o);e>=0&&n.splice(e,1),a()}});n.push(o)},error:function(e){r.error(e)},complete:function(){a()}});function a(){o.closed&&0===n.length&&r.complete()}return function(){n.forEach(function(e){return e.unsubscribe()}),o.unsubscribe()}})},i[u]=function(){return this},e.from=function(i){var r="function"==typeof this?this:e;if(null==i)throw TypeError(i+" is not an object");var n=d(i,u);if(n){var a=n.call(i);if(Object(a)!==a)throw TypeError(a+" is not an object");return a instanceof v&&a.constructor===r?a:new r(function(e){return a.subscribe(e)})}if(o("iterator")&&(n=d(i,s)))return new r(function(e){f(function(){if(!e.closed){for(var r,o=function(e){var i="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(i)return(i=i.call(e)).next.bind(i);if(Array.isArray(e)||(i=function(e){if(e){if("string"==typeof e)return t(e,void 0);var i=Object.prototype.toString.call(e).slice(8,-1);if("Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i)return Array.from(e);if("Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return t(e,void 0)}}(e))){i&&(e=i);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}(n.call(i));!(r=o()).done;){var a=r.value;if(e.next(a),e.closed)return}e.complete()}})});if(Array.isArray(i))return new r(function(e){f(function(){if(!e.closed){for(var t=0;t<i.length;++t)if(e.next(i[t]),e.closed)return;e.complete()}})});throw TypeError(i+" is not observable")},e.of=function(){for(var t=arguments.length,i=Array(t),r=0;r<t;r++)i[r]=arguments[r];return new("function"==typeof this?this:e)(function(e){f(function(){if(!e.closed){for(var t=0;t<i.length;++t)if(e.next(i[t]),e.closed)return;e.complete()}})})},r(e,null,[{key:c,get:function(){return this}}]),e}();n()&&Object.defineProperty(v,Symbol("extensions"),{value:{symbol:u,hostReportError:p},configurable:!0}),e.s(["f",0,v])},727961,e=>{"use strict";e.i(976154);var t=e.i(159080),i=e.i(776204),r=e.i(432171),n=e.i(877341);e.i(701151);var o=e.i(189280),a=e.i(811818);e.i(868681);var s=e.i(5578),u=e.i(533879);e.i(76810),e.i(242419);var c=e.i(98926),d=e.i(660601);e.i(631409);var l=e.i(628775);e.i(250026),e.i(97046);var p=e.i(369547),f=e.i(783015),m=e.i(223289),h=e.i(524669),I=e.i(693641);Symbol.for("apollo.internal.queryRef"),Symbol.for("apollo.internal.refPromise");var y=["canonizeResults","context","errorPolicy","fetchPolicy","refetchWritePolicy","returnPartialData"],$=function(){function e(e,t){var i=this;this.key={},this.listeners=new Set,this.references=0,this.softReferences=0,this.handleNext=this.handleNext.bind(this),this.handleError=this.handleError.bind(this),this.dispose=this.dispose.bind(this),this.observable=e,t.onDispose&&(this.onDispose=t.onDispose),this.setResult(),this.subscribeToQuery();var r=function(){var e;i.references||(i.autoDisposeTimeoutId=setTimeout(i.dispose,null!=(e=t.autoDisposeTimeoutMs)?e:3e4))};this.promise.then(r,r)}return Object.defineProperty(e.prototype,"disposed",{get:function(){return this.subscription.closed},enumerable:!1,configurable:!0}),Object.defineProperty(e.prototype,"watchQueryOptions",{get:function(){return this.observable.options},enumerable:!1,configurable:!0}),e.prototype.reinitialize=function(){var e=this.observable,t=this.watchQueryOptions.fetchPolicy,i="no-cache"===t||"standby"===t;try{if(i?e.silentSetOptions({fetchPolicy:"standby"}):((0,p.K)("resetLastResults",function(){return e.resetLastResults()}),e.silentSetOptions({fetchPolicy:"cache-first"})),this.subscribeToQuery(),i)return;e.resetDiff(),this.setResult()}finally{e.silentSetOptions({fetchPolicy:t})}},e.prototype.retain=function(){var e=this;this.references++,clearTimeout(this.autoDisposeTimeoutId);var t=!1;return function(){t||(t=!0,e.references--,setTimeout(function(){e.references||e.dispose()}))}},e.prototype.softRetain=function(){var e=this;this.softReferences++;var t=!1;return function(){t||(t=!0,e.softReferences--,setTimeout(function(){e.softReferences||e.references||e.dispose()}))}},e.prototype.didChangeOptions=function(e){var t=this;return y.some(function(i){return i in e&&!(0,h.R)(t.watchQueryOptions[i],e[i])})},e.prototype.applyOptions=function(e){var t=this.watchQueryOptions,i=t.fetchPolicy,r=t.canonizeResults;return"standby"===i&&i!==e.fetchPolicy?this.initiateFetch(this.observable.reobserve(e)):(this.observable.silentSetOptions(e),r!==e.canonizeResults&&(this.result=(0,o.u)((0,o.u)({},this.result),this.observable.getCurrentResult()),this.promise=(0,I.Y)(this.result))),this.promise},e.prototype.listen=function(e){var t=this;return this.listeners.add(e),function(){t.listeners.delete(e)}},e.prototype.refetch=function(e){return this.initiateFetch(this.observable.refetch(e))},e.prototype.fetchMore=function(e){return this.initiateFetch(this.observable.fetchMore(e))},e.prototype.dispose=function(){this.subscription.unsubscribe(),this.onDispose()},e.prototype.onDispose=function(){},e.prototype.handleNext=function(e){var t;if("pending"===this.promise.status)void 0===e.data&&(e.data=this.result.data),this.result=e,null==(t=this.resolve)||t.call(this,e);else{if(e.data===this.result.data&&e.networkStatus===this.result.networkStatus)return;void 0===e.data&&(e.data=this.result.data),this.result=e,this.promise=(0,I.Y)(e),this.deliver(this.promise)}},e.prototype.handleError=function(e){var t;this.subscription.unsubscribe(),this.subscription=this.observable.resubscribeAfterError(this.handleNext,this.handleError),"pending"===this.promise.status?null==(t=this.reject)||t.call(this,e):(this.promise=(0,I.B)(e),this.deliver(this.promise))},e.prototype.deliver=function(e){this.listeners.forEach(function(t){return t(e)})},e.prototype.initiateFetch=function(e){var t=this;return this.promise=this.createPendingPromise(),this.promise.catch(function(){}),e.then(function(){setTimeout(function(){var e;"pending"===t.promise.status&&(t.result=t.observable.getCurrentResult(),null==(e=t.resolve)||e.call(t,t.result))})}).catch(function(e){var i;return null==(i=t.reject)?void 0:i.call(t,e)}),e},e.prototype.subscribeToQuery=function(){var e=this;this.subscription=this.observable.filter(function(t){return!(0,h.R)(t.data,{})&&!(0,h.R)(t,e.result)}).subscribe(this.handleNext,this.handleError)},e.prototype.setResult=function(){var e=this.observable.getCurrentResult(!1);(0,h.R)(e,this.result)||(this.result=e,this.promise=e.data&&(!e.partial||this.watchQueryOptions.returnPartialData)?(0,I.Y)(e):this.createPendingPromise())},e.prototype.createPendingPromise=function(){var e=this;return(0,I.T)(new Promise(function(t,i){e.resolve=t,e.reject=i}))},e}(),g=function(){function e(e,t,i){var r=this;this.key={},this.listeners=new Set,this.references=0,this.dispose=this.dispose.bind(this),this.handleNext=this.handleNext.bind(this),this.handleError=this.handleError.bind(this),this.observable=e.watchFragment(t),i.onDispose&&(this.onDispose=i.onDispose);var n=this.getDiff(e,t),o=function(){var e;r.references||(r.autoDisposeTimeoutId=setTimeout(r.dispose,null!=(e=i.autoDisposeTimeoutMs)?e:3e4))};this.promise=n.complete?(0,I.Y)(n.result):this.createPendingPromise(),this.subscribeToFragment(),this.promise.then(o,o)}return e.prototype.listen=function(e){var t=this;return this.listeners.add(e),function(){t.listeners.delete(e)}},e.prototype.retain=function(){var e=this;this.references++,clearTimeout(this.autoDisposeTimeoutId);var t=!1;return function(){t||(t=!0,e.references--,setTimeout(function(){e.references||e.dispose()}))}},e.prototype.dispose=function(){this.subscription.unsubscribe(),this.onDispose()},e.prototype.onDispose=function(){},e.prototype.subscribeToFragment=function(){this.subscription=this.observable.subscribe(this.handleNext.bind(this),this.handleError.bind(this))},e.prototype.handleNext=function(e){var t;switch(this.promise.status){case"pending":if(e.complete)return null==(t=this.resolve)?void 0:t.call(this,e.data);this.deliver(this.promise);break;case"fulfilled":if((0,h.R)(this.promise.value,e.data))return;this.promise=e.complete?(0,I.Y)(e.data):this.createPendingPromise(),this.deliver(this.promise)}},e.prototype.handleError=function(e){var t;null==(t=this.reject)||t.call(this,e)},e.prototype.deliver=function(e){this.listeners.forEach(function(t){return t(e)})},e.prototype.createPendingPromise=function(){var e=this;return(0,I.T)(new Promise(function(t,i){e.resolve=t,e.reject=i}))},e.prototype.getDiff=function(e,t){var i=e.cache,r=t.from,n=t.fragment,a=t.fragmentName,s=i.diff((0,o.u)((0,o.u)({},t),{query:i.getFragmentDoc(n,a),returnPartialData:!0,id:r,optimistic:!0}));return(0,o.u)((0,o.u)({},s),{result:e.queryManager.maskFragment({fragment:n,fragmentName:a,data:s.result})})},e}();function v(e){void 0===e&&(e=Object.create(null)),this.queryRefs=new f.f(m.u),this.fragmentRefs=new f.f(m.u),this.options=e}v.prototype.getQueryRef=function(e,t){var i=this.queryRefs.lookupArray(e);return i.current||(i.current=new $(t(),{autoDisposeTimeoutMs:this.options.autoDisposeTimeoutMs,onDispose:function(){delete i.current}})),i.current},v.prototype.getFragmentRef=function(e,t,i){var r=this.fragmentRefs.lookupArray(e);return r.current||(r.current=new g(t,i,{autoDisposeTimeoutMs:this.options.autoDisposeTimeoutMs,onDispose:function(){delete r.current}})),r.current},v.prototype.add=function(e,t){this.queryRefs.lookupArray(e).current=t},Symbol.for("apollo.suspenseCache"),e.i(228117);var k=e.i(625945),b=e.i(632854),w=e.i(250584);function D(e,t){void 0===t&&(t=Object.create(null));var i=a.useRef(!1),n=(0,c.f)(t.client);(0,d.A)(e,d.R.Subscription),!i.current&&(i.current=!0,t.onSubscriptionData&&!1!==globalThis.__DEV__&&s.k.warn(t.onData?84:85),t.onSubscriptionComplete&&!1!==globalThis.__DEV__&&s.k.warn(t.onComplete?86:87));var p=t.skip,f=t.fetchPolicy,m=t.errorPolicy,I=t.shouldResubscribe,y=t.context,$=t.extensions,g=t.ignoreResults,v=(0,l.f)(function(){return t.variables},[t.variables]),D=function(){var t,i,r,a,s;return t=n,r={query:e,variables:i=v,fetchPolicy:f,errorPolicy:m,context:y,extensions:$},a=(0,o.u)((0,o.u)({},r),{client:t,result:{loading:!0,data:void 0,error:void 0,variables:i},setResult:function(e){a.result=e}}),s=null,Object.assign(new k.f(function(e){s||(s=t.subscribe(r));var i=s.subscribe(e);return function(){return i.unsubscribe()}}),{__:a})},T=a.useState(t.skip?null:D),S=T[0],_=T[1],F=a.useRef(D);(0,w.f)(function(){F.current=D}),p?S&&_(S=null):S&&(n===S.__.client&&e===S.__.query&&f===S.__.fetchPolicy&&m===S.__.errorPolicy&&(0,h.R)(v,S.__.variables)||("function"==typeof I?!!I(t):I)===!1)||_(S=D());var C=a.useRef(t);a.useEffect(function(){C.current=t});var E=!p&&!g,A=a.useMemo(function(){return{loading:E,error:void 0,data:void 0,variables:v}},[E,v]),P=a.useRef(g);(0,w.f)(function(){P.current=g});var N=(0,b.f)(a.useCallback(function(e){if(!S)return function(){};var t=!1,i=S.__.variables,n=S.__.client,o=S.subscribe({next:function(o){if(!t){var a,s,u={loading:!1,data:o.data,error:(0,r.F)(o),variables:i};S.__.setResult(u),P.current||e(),u.error?null==(s=(a=C.current).onError)||s.call(a,u.error):C.current.onData?C.current.onData({client:n,data:u}):C.current.onSubscriptionData&&C.current.onSubscriptionData({client:n,subscriptionData:u})}},error:function(r){var n,o;r=r instanceof u.o?r:new u.o({protocolErrors:[r]}),t||(S.__.setResult({loading:!1,data:void 0,error:r,variables:i}),P.current||e(),null==(o=(n=C.current).onError)||o.call(n,r))},complete:function(){!t&&(C.current.onComplete?C.current.onComplete():C.current.onSubscriptionComplete&&C.current.onSubscriptionComplete())}});return function(){t=!0,setTimeout(function(){o.unsubscribe()})}},[S]),function(){return!S||p||g?A:S.__.result},function(){return A}),O=a.useCallback(function(){(0,s.k)(!C.current.skip,88),_(F.current())},[C,F]);return a.useMemo(function(){return(0,o.u)((0,o.u)({},N),{restart:O})},[N,O])}let T={},S=t.f`
    fragment DocGenerateInputFragment on DocGenerateInput {
  id
  docGenerationId
  interactionId
  status
  prompt
  content
  format
  settings
  docId
  docGenerateOutputId
  createdTime
  updatedTime
}
    `,_=t.f`
    fragment DocGenerationFragment on DocGeneration {
  id
  generationType
  templateType
  userId
  workspaceId
  templateDocId
  gen3ChatTitle
  draftInput {
    ...DocGenerateInputFragment
  }
  docGenerateInputs {
    ...DocGenerateInputFragment
  }
  createdTime
  updatedTime
}
    ${S}`,F=t.f`
    fragment AutomationFields on Automation {
  id
  name
  enabled
  status
  ownerUserId
  canManage
  owner {
    id
    name
    profileImageUrl
  }
  bill
  triggers {
    id
    type
    config
  }
  decider
  target
  deliverTo
  instructions
  launch
  queue
  batch
  limits
  version
  nextRunTime
  lastRunTime
  createdTime
  updatedTime
}
    `,C=t.f`
    fragment McpIntegrationFields on McpIntegration {
  provider
  customMcpServerId
  displayName
  status
  enabled
  accountEmail
  sourceName
  lastUsedAt
  toolPermissionsSupported
}
    `,E=t.f`
    fragment WorkspaceConnectorAccessSettingsFields on WorkspaceConnectorAccessSettings {
  workspaceId
  connectorsEnabled
  interactiveToolsEnabled
  providerEnabledOverrides {
    provider
    enabled
  }
}
    `,A=t.f`
    fragment CustomMcpServerFields on CustomMcpServer {
  id
  workspaceId
  name
  mcpUrl
  enabled
  createdTime
  updatedTime
}
    `,P=t.f`
    fragment ConnectorToolPermissionCatalogFields on ConnectorToolPermissionCatalog {
  connectorKey
  connectionId
  authorizationVersion
  stale
  discoveredTime
  accountEmail
  sourceName
  interactiveToolsEnabled
  tools {
    toolKey
    name
    description
    contractFingerprint
    section
    permission
    memberPermission
    source
    locked
    lockedPermission
    available
    memberEditRestriction
    isDestructive
  }
  policies {
    scopeType
    scopeKey
    permission
    locked
  }
}
    `,N=t.f`
    fragment DesignSessionFragment on DesignSession {
  id
  userId
  workspaceId
  generatorSettings
  previewImageUrl
  lastSelectedImageId
  title
  chatData
  imagesData
  createdAt
  updatedAt
}
    `,O=t.f`
    fragment DesignSessionMetaFragment on DesignSessionMeta {
  id
  previewImageUrl
  generatorSettings
  title
  updatedAt
}
    `,R=t.f`
    fragment CommentAuthorFields on User {
  id
  displayName
  profileImageUrl
  email
}
    `,M=t.f`
    fragment ReactionFields on Reaction {
  emoji
  count
  targetId
  targetType
  docId
  users {
    id
    displayName
    profileImageUrl
  }
}
    `,x=t.f`
    fragment ReplyFields on Comment {
  id
  commentId
  content
  createdTime
  updatedTime
  archived
  user {
    ...CommentAuthorFields
  }
  reactions {
    ...ReactionFields
  }
}
    ${R}
${M}`,G=t.f`
    fragment CommentFields on Comment {
  id
  docId
  cardId
  content
  targetText
  targetHtml
  createdTime
  updatedTime
  archived
  targetId
  status
  user {
    ...CommentAuthorFields
  }
  replies {
    ...ReplyFields
  }
  reactions {
    ...ReactionFields
  }
}
    ${R}
${x}
${M}`,U=t.f`
    fragment DocEditorsFields on DocEditor {
  user {
    id
    displayName
    email
    profileImageUrl
    deleted
  }
  lastEdited
}
    `,L=t.f`
    fragment PageFields on Doc {
  id
  title
  titleEdited
  titleCard {
    id
    previewUrl
  }
  path
  previewUrl
  archived
  disabled
  createdTime
  updatedTime
  editedTime
  savedTime
  currentSnapshotId
  publishedSnapshotId
  publishedSnapshot {
    content
  }
  publishedTime
  source
  canvasCards
  generationTemplateDocId
  comments {
    ...CommentFields
  }
  reactions {
    ...ReactionFields
  }
  links {
    url
    status
  }
  editors {
    ...DocEditorsFields
  }
  createdBy {
    firstName
    displayName
    id
    email
    profileImageUrl
    deleted
  }
  docGenerateInput {
    id
    status
    settings
    docGeneration {
      id
      generationType
    }
  }
}
    ${G}
${M}
${U}`,q=t.f`
    fragment PageSubscriptionFields on DocSubscription {
  id
  title
  titleEdited
  titleCard {
    id
    previewUrl
  }
  archived
  updatedTime
  editedTime
  savedTime
  publishedTime
  editors {
    ...DocEditorsFields
  }
}
    ${U}`,B=t.f`
    fragment DefaultThemeFontFields on ThemeFont {
  id
  name
  url
}
    `,V=t.f`
    fragment DefaultThemeFields on Theme {
  id
  workspaceId
  name
  headingFont
  headingFontWeight
  bodyFont
  bodyFontWeight
  accentColor
  logoUrl
  config
  priority
  previewUrl
  archived
  createdTime
  updatedTime
  fonts {
    ... on ThemeFont {
      ...DefaultThemeFontFields
    }
  }
}
    ${B}`,j=t.f`
    fragment SourceThemeFields on Theme {
  id
  workspaceId
  name
  headingFont
  headingFontWeight
  bodyFont
  bodyFontWeight
  accentColor
  logoUrl
  config
  priority
  previewUrl
  archived
  createdTime
  updatedTime
}
    `,W=t.f`
    fragment AccessLinkFields on AccessLink {
  id
  docId
  fileId
  type
  permission
  token
  url
}
    `,z=t.f`
    fragment FileCollaboratorFields on FileCollaborator {
  user {
    id
    displayName
    email
    profileImageUrl
  }
  fileId
  permission
  guest
  accessLinkId
}
    `,K=t.f`
    fragment FileInvitationsFields on FileInvitation {
  id
  fileId
  email
  permission
}
    `,Q=t.f`
    fragment DefaultDomainsFields on Domain {
  id
  name
  status
  builtin
  createdTime
  updatedTime
  setupMethod
  siteId
  canonical
}
    `,Y=t.f`
    fragment FileGrantFields on Grant {
  subjectType
  subjectId
  permission
  inherited
  user {
    displayName
    email
    profileImageUrl
  }
  group {
    id
    name
    memberCount
  }
  folder {
    id
    name
  }
}
    `,J=t.f`
    fragment MyAccessRequestFields on AccessRequest {
  id
  permission
  status
  grantedPermission
  createdTime
}
    `,H=t.f`
    fragment MinimalPageFields on Page {
  id
  title
  description
  archived
  path
  offline
  createdTime
  updatedTime
  editedTime
  titleEdited
  pathEdited
  previewUrl
  pageOrder
  currentSnapshotId
  publishedSnapshotId
  publishedTime
}
    `,X=t.f`
    fragment FileFields on File {
  id
  canvasCards
  title
  titleEdited
  createdByHarnessSessionId
  previewUrl
  archived
  disabled
  theme {
    ...DefaultThemeFields
  }
  sourceTheme {
    ...SourceThemeFields
  }
  createdBy {
    id
    displayName
    email
    deleted
  }
  accessLinks {
    ...AccessLinkFields
  }
  collaborators {
    ...FileCollaboratorFields
  }
  invitations {
    ...FileInvitationsFields
  }
  fileUser {
    id
    fileId
    lastViewed
    lastEdited
    favorited
    editCount
  }
  site {
    id
    enabled
    archived
    hasCustomDomain
    currentDeployment {
      id
      deploymentTime
    }
    domains {
      ...DefaultDomainsFields
    }
  }
  createdTime
  updatedTime
  editedTime
  publishedTime
  savedTime
  mainPageId
  workspace {
    id
    name
    products
    createdTime
    gammaDataProcessingRole
    workspaceSettings {
      workspaceId
      sites
      accessLinks
      searchIndexing
      workspaceGuestInvites
      workspaceSharing
    }
  }
  workspaceAccess
  visibility
  permissions {
    ...FileGrantFields
  }
  accessRequest {
    ...MyAccessRequestFields
  }
  pages {
    ...MinimalPageFields
  }
  searchEngineIndexingEnabled
  isTemplate
  contentType
}
    ${V}
${j}
${W}
${z}
${K}
${Q}
${Y}
${J}
${H}`,Z=t.f`
    fragment FileUserUpdate on File {
  fileUser {
    id
    fileId
    lastViewed
    lastEdited
    favorited
  }
}
    `,ee=t.f`
    fragment HomeFileFields on File {
  id
  canvasCards
  title
  mainPageId
  archived
  isTemplate
  createdTime
  updatedTime
  editedTime
  source
  contentType
  format
  cardDimensions
  previewUrl
  createdBy {
    profileImageUrl
    displayName
    id
    email
    deleted
  }
  fileUser {
    id
    lastViewed
    lastEdited
    favorited
  }
  workspace {
    id
    name
    createdTime
    gammaDataProcessingRole
    workspaceSettings {
      workspaceId
      sites
      accessLinks
      searchIndexing
      workspaceGuestInvites
      workspaceSharing
    }
  }
  workspaceAccess
  myPermission
  visibility
  hasFolder
  folder {
    id
    name
    myPermission
  }
  site {
    id
    name
    archived
    enabled
    faviconUrl
    hasCustomDomain
    previewUrl
    domains {
      ...DefaultDomainsFields
    }
  }
  collaborators {
    permission
    fileId
    user {
      id
    }
  }
  accessLinks {
    ...AccessLinkFields
  }
}
    ${Q}
${W}`,et=t.f`
    fragment FileSharingFields on File {
  id
  workspaceAccess
  collaborators {
    ...FileCollaboratorFields
  }
  invitations {
    ...FileInvitationsFields
  }
  accessLinks {
    ...AccessLinkFields
  }
  permissions {
    ...FileGrantFields
  }
}
    ${z}
${K}
${W}
${Y}`,ei=t.f`
    fragment Font on Font {
  id
  name
  cssUrl
  fontFiles {
    id
    name
    weight
    isItalic
    fileType
    sourceUrl
  }
  workspaceId
  archived
  fontFileCount
  isDefault
}
    `,er=t.f`
    fragment DocGenerationSourceFragment on DocGenerationSource {
  id
  name
  type
  url
  mediaSourceKey
  savedMediaId
  workspaceId
  userId
  docGenerationId
  hidden
  deleted
  createdAt
  updatedAt
  extraction {
    status
    images {
      url
      caption
    }
    pageCount
    error
  }
}
    `,en=t.f`
    fragment Gen3ChatStateFragment on Gen3ChatState {
  docGenerationId
  userId
  workspaceId
  createdAt
  updatedAt
  chatData
}
    `,eo=t.f`
    fragment IconLibraryIconFields on IconLibraryIcon {
  id
  iconLibraryId
  name
  keywords
  mediaKind
  assetUrl
  contentType
  contentLength
  width
  height
  durationMs
  posterUrl
  createdTime
  updatedTime
}
    `,ea=t.f`
    fragment IconLibraryFields on IconLibrary {
  id
  workspaceId
  provider
  name
  isDefault
  hiddenInEditor
  position
  iconCount
  previewIcons {
    ...IconLibraryIconFields
  }
  createdTime
  updatedTime
}
    ${eo}`,es=t.f`
    fragment SavedMediaBase on SavedMedia {
  id
  userId
  workspaceId
  interactionId
  docId
  themeId
  designSessionId
  context
  type
  source
  attrs
  favorited
  createdTime
  updatedTime
}
    `,eu=t.f`
    fragment SavedMediaFragment on SavedMedia {
  ...SavedMediaBase
  folderId
  isFiled
  folder {
    id
    name
    myPermission
  }
  myPermission
  accessSources
}
    ${es}`,ec=t.f`
    fragment SavedMediaPermissions on SavedMedia {
  id
  workspaceId
  folder {
    id
    name
  }
  myPermission
  accessSources
  permissions {
    subjectType
    subjectId
    permission
    inherited
    user {
      displayName
      email
    }
    group {
      id
      name
    }
    folder {
      id
      name
    }
  }
}
    `,ed=t.f`
    fragment NotificationFields on Notification {
  key
  status
  scope
  reward {
    type
    amount
    expirationTime
  }
}
    `,el=t.f`
    fragment DocResultFragment on DocResult {
  id
  title
  rawTitle
  text
  archived
  previewUrl
  createdBy {
    id
    displayName
    profileImageUrl
  }
  organization {
    id
  }
  editors {
    user {
      id
      displayName
      profileImageUrl
    }
    lastViewed
    lastEdited
  }
  updatedTime
  createdTime
  editedTime
  siteId
  file {
    id
    title
    mainPageId
    isTemplate
    canvasCards
    contentType
  }
}
    `,ep=t.f`
    fragment FileFieldsForSearch on File {
  id
  title
  archived
  mainPageId
  previewUrl
  createdTime
  updatedTime
  editedTime
  isTemplate
  canvasCards
  contentType
  createdBy {
    id
    displayName
    profileImageUrl
  }
  editors {
    user {
      id
      displayName
      profileImageUrl
    }
  }
  site {
    id
  }
}
    `,ef=t.f`
    fragment ShareSearchUser on User {
  id
  displayName
  email
  profileImageUrl
  workspaceGuest
}
    `,em=t.f`
    fragment ShareSearchGroup on Group {
  id
  name
  source
  memberCount
}
    `,eh=t.f`
    fragment AccessRequestFields on AccessRequest {
  id
  resourceType
  resourceId
  permission
  status
  grantedPermission
  createdTime
  user {
    id
    displayName
    email
    profileImageUrl
  }
}
    `,eI=t.f`
    fragment FolderPermissionFields on Folder {
  permissions {
    subjectType
    subjectId
    permission
    user {
      displayName
      email
    }
    group {
      id
      name
      memberCount
    }
  }
}
    `,ey=t.f`
    fragment FileSiteFragment on Site {
  id
  workspaceId
  name
  domains {
    ...DefaultDomainsFields
  }
  hasCustomDomain
  currentDeployment {
    id
    buildHost
    deploymentTime
    siteSettings
  }
  createdTime
  updatedTime
  previewUrl
  archived
  enabled
  faviconUrl
  createdBy {
    email
    profileImageUrl
    displayName
    id
  }
  navEnabled
  navContent
  gtmContainerId
  metaPixelId
}
    ${Q}`,e$=t.f`
    fragment SiteFragment on Site {
  ...FileSiteFragment
  themeId
  theme {
    ...DefaultThemeFields
  }
  files {
    id
    title
    workspaceAccess
    pages {
      ...MinimalPageFields
    }
  }
}
    ${ey}
${V}
${H}`,eg=t.f`
    fragment SkillMetadata on Skill {
  id
  workspaceId
  name
  description
  agentName
  currentVersion {
    skillId
    versionId
  }
  visibility
  workspaceAccess
  createdByUserId
  createdBy {
    id
    displayName
    deleted
  }
  lastModifiedByUserId
  lastModifiedBy {
    id
    displayName
    deleted
  }
  createdTime
  updatedTime
  archivedTime
  permissions {
    subjectType
    subjectId
    permission
  }
}
    `,ev=t.f`
    fragment TeammateFields on Teammate {
  id
  name
  description
  avatarUrl
  instructions
  dmPolicy
  midThreadMention
}
    `,ek=t.f`
    fragment TeammateSlackFields on TeammateSlack {
  connectionId
  status
  slackAppId
  slackTeamId
  slackTeamName
  botUserId
  manifestOutdated
  linked
  linkedSlackUserId
  linkedSlackHandle
  linkedCount
  slackDomain
  installedBy
}
    `,eb=t.f`
    fragment TeammateChannelFields on TeammateChannel {
  id
  conversationId
  name
  isPrivate
  level
  addedBy
}
    `,ew=t.f`
    fragment TeammateSlackSyncFields on TeammateSlackSync {
  status
  reason
}
    `,eD=t.f`
    fragment TemplateFileFields on File {
  id
  title
  archived
  previewUrl
  cardDimensions
  canvasCards
  createdTime
  editedTime
  mainPageId
  createdBy {
    id
    displayName
    email
    profileImageUrl
  }
  visibility
  workspaceAccess
  myPermission
  workspace {
    id
  }
  collaborators {
    user {
      id
    }
    permission
  }
  hasFolder
  accessLinks {
    id
    token
    type
    permission
  }
}
    `,eT=t.f`
    fragment ThemeCreatedByFields on Theme {
  createdBy {
    id
    displayName
    email
    profileImageUrl
  }
}
    `,eS=t.f`
    fragment PublicApiKeyFields on PublicApiKey {
  id
  name
  maskedKey
  lastUsedTime
  createdTime
}
    `,e_=t.f`
    fragment WorkspaceGroupFields on Group {
  id
  name
  source
  memberCount
  pendingAccessRequestCount
}
    `,eF=t.f`
    fragment GroupAccessRequestFields on Group {
  accessRequest {
    id
    status
  }
}
    `,eC=t.f`
    fragment LastUpdateAttemptFields on SubscriptionUpdateAttempt {
  id
  subscriptionId
  status
  expirationTime
  createdTime
  resolvedTime
  targetSeatCount
  targetProductPrice {
    id
    price
    currency
    frequencyUnit
    product {
      id
      key
      name
    }
  }
  previousSeatCount
  previousProductPrice {
    id
    price
    currency
    frequencyUnit
    product {
      id
      key
      name
    }
  }
}
    `,eE=t.f`
    fragment WorkspaceSubscriptionFields on WorkspaceSubscription {
  id
  workspaceId
  status
  collectionMethod
  billingProvider
  billingSubscriptionId
  nextCreditRefillTime
  creditsConfiguration {
    user_plan {
      monthlyCredits
      maxCredits
    }
  }
  discountPercent
  enforceSeatLimit
  workspace {
    id
    billingCustomerId
  }
  managedByUser {
    id
    email
    displayName
    billingCustomerId
  }
  products {
    id
    name
    key
    purchaseMethod
    productPrice {
      id
      price
      currency
      frequencyUnit
      frequencyInterval
    }
    units
    createdTime
  }
  scheduledUpdate {
    id
    subscriptionId
    updateType
    scheduledUpdateTime
    createdTime
    updatedTime
    productPrice {
      id
      price
      currency
      frequencyUnit
      frequencyInterval
      product {
        id
        key
        name
      }
    }
  }
  createdTime
  startTime
  nextBillingTime
  expirationTime
  cancellationRequestedTime
  pausedUntilTime
  lastUpdateAttempt {
    ...LastUpdateAttemptFields
  }
}
    ${eC}`,eA=t.f`
    fragment DocReactionsCreate on Doc {
  reactions {
    ...ReactionFields
  }
}
    ${M}`;t.f`
    fragment DocCommentsCreate on Doc {
  comments {
    id
    docId
    cardId
    content
    targetText
    targetHtml
    createdTime
    updatedTime
    archived
    targetId
    status
    user {
      ...CommentAuthorFields
    }
  }
}
    ${R}`,t.f`
    fragment DocRepliesCreate on Doc {
  comments {
    id
    replies {
      ...ReplyFields
    }
  }
}
    ${x}`;let eP=t.f`
    fragment DocCommentsUpdate on Doc {
  comments {
    id
    docId
    content
    updatedTime
    reactions {
      ...ReactionFields
    }
  }
}
    ${M}`;t.f`
    fragment DocRepliesUpdate on Doc {
  comments {
    id
    replies {
      id
      docId
      content
      updatedTime
      reactions {
        ...ReactionFields
      }
    }
  }
}
    ${M}`,t.f`
    fragment DocCommentsRemove on Doc {
  comments {
    id
    archived
  }
}
    `,t.f`
    fragment DocRepliesRemove on Doc {
  comments {
    id
    replies {
      id
      archived
    }
  }
}
    `;let eN=t.f`
    fragment BrandDashboardBrandFields on Brand {
  id
  workspaceId
  name
  description
  archivedTime
  permissions {
    subjectType
    subjectId
    permission
  }
  iconUrl
  currentVersion {
    id
    sources {
      kind
      url
      filename
    }
    colors {
      instructions
      palette {
        name
        value
        roles
        instructions
      }
    }
    typography {
      instructions
      fonts {
        name
        family
        weight
        role
        level
        instructions
        font {
          id
        }
      }
    }
    logos {
      instructions
      logos {
        url
        description
        isPrimary
        colorModes
        type
      }
    }
    imagery {
      instructions
      images {
        url
        description
        tag
      }
    }
    toneAndVoice
    taglines
    terminology
    guardrails {
      claims
      restrictions
    }
  }
}
    `,eO=t.f`
    fragment DirectoryGroupGammaGroupFields on Group {
  id
  workspaceId
  name
  source
  memberCount
}
    `,eR=t.f`
    fragment DirectoryGroupFields on DirectoryGroup {
  id
  name
  mappedGroups {
    ...DirectoryGroupGammaGroupFields
  }
}
    ${eO}`,eM=t.f`
    fragment FolderFields on Folder {
  id
  resourceTypes
  name
  workspaceId
  parentId
  createdByUserId
  createdBy {
    id
    displayName
    profileImageUrl
  }
  createdTime
  updatedTime
  myPermission
  visibility
}
    `,ex=t.f`
    mutation ReportAbuse($input: AbuseReportInput!) {
  reportAbuse(input: $input)
}
    `,eG=t.f`
    query AgentSavedBrands($workspaceId: ID!, $folderId: ID) {
  brands(workspaceId: $workspaceId, folderId: $folderId) {
    id
    workspaceId
    name
    iconUrl
  }
}
    `,eU=t.f`
    query AgentFolderSearch($workspaceId: ID!, $folderId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [doc], folderId: $folderId) {
    __typename
    ... on DocResult {
      id
      file {
        ...HomeFileFields
      }
    }
  }
}
    ${ee}
${Q}
${W}`,eL=t.f`
    mutation CreateDocGeneration($input: CreateDocGenerationInput!) {
  createDocGeneration(input: $input) {
    ...DocGenerationFragment
  }
}
    ${_}
${S}`,eq=t.f`
    mutation UpdateDocGenerationDraftInput($docGenerateInputId: ID!, $input: UpdateDocGenerateInput!) {
  updateDocGenerationDraftInput(
    docGenerateInputId: $docGenerateInputId
    input: $input
  ) {
    ...DocGenerationFragment
  }
}
    ${_}
${S}`,eB=t.f`
    mutation GenerateDoc($docGenerateInputId: ID!, $fileId: ID, $options: GenerateDocOptions!) {
  generateDoc(
    docGenerateInputId: $docGenerateInputId
    fileId: $fileId
    options: $options
  ) {
    id
    file {
      id
    }
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`,eV=t.f`
    mutation GeneratePage($docGenerateInputId: ID!, $options: GeneratePageOptions!, $fileId: ID!, $path: String!) {
  generatePage(
    input: {docGenerateInputId: $docGenerateInputId, options: $options, fileId: $fileId, path: $path}
  ) {
    id
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`,ej=t.f`
    mutation GenerateDocFromImport($docGenerateInputId: ID!, $options: GenerateDocFromImportOptions!) {
  generateDocFromImport(
    docGenerateInputId: $docGenerateInputId
    options: $options
  ) {
    id
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`,eW=t.f`
    query GetDocGeneration($id: ID!) {
  docGeneration(id: $id) {
    ...DocGenerationFragment
  }
}
    ${_}
${S}`,ez=t.f`
    query GetDocGenerations($workspaceId: ID!, $first: Int, $after: String, $last: Int, $before: String, $generationTypes: [GenerationType!]) {
  docGenerations(
    workspaceId: $workspaceId
    first: $first
    after: $after
    last: $last
    before: $before
    generationTypes: $generationTypes
  ) {
    edges {
      cursor
      node {
        ...DocGenerationFragment
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${_}
${S}`,eK=t.f`
    mutation ParseDocxHtml($input: ParseDocxHtmlInput!) {
  parseDocxHtml(input: $input) {
    html
    htmlUrl
  }
}
    `,eQ=t.f`
    mutation GenerateDocFromRemix($docGenerateInputId: ID!, $options: GenerateDocFromRemixOptions!) {
  generateDocFromRemix(docGenerateInputId: $docGenerateInputId, options: $options) {
    id
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`,eY=t.f`
    mutation GeneratePageFromRemix($docGenerateInputId: ID!, $options: GeneratePageFromRemixOptions!, $fileId: ID!, $path: String!) {
  generatePageFromRemix(
    input: {docGenerateInputId: $docGenerateInputId, options: $options, fileId: $fileId, path: $path}
  ) {
    id
    docGenerateInput {
      ...DocGenerateInputFragment
    }
  }
}
    ${S}`,eJ=t.f`
    mutation GenerateImportPptTheme($input: GeneratePptThemeInput!) {
  generateImportPptTheme(input: $input) {
    thumbnails {
      url
      width
      height
      index
    }
    theme {
      headingFont {
        suggested
        original
      }
      headingFontWeight
      bodyFont {
        suggested
        original
      }
      bodyFontWeight
      headingColors
      bodyColors
      accentColors
      cardColors
      backgroundColors
      logos {
        url
        width
        height
      }
    }
  }
}
    `,eH=t.f`
    mutation GetPptHtml($input: GetPptHtmlInput!) {
  getPptHtml(input: $input) {
    slideHtml
    htmlUrl
  }
}
    `,eX=t.f`
    mutation RefreshImportPptSlideUrls($input: RefreshImportPptSlideUrlsInput!) {
  refreshImportPptSlideUrls(input: $input) {
    slidesUrl
    imageUrl
  }
}
    `,eZ=t.f`
    query GetOAuthConsentData($sessionId: String!) {
  oauthConsentData(sessionId: $sessionId) {
    clientName
    clientLogoUrl
    callbackKind
    callbackDestination
    sharedCallbackPlatform
    permissions
    resources {
      url
      kind
    }
  }
}
    `,e0=t.f`
    query GetAutomations($workspaceId: String!, $filter: AutomationListFilter) {
  automations(workspaceId: $workspaceId, filter: $filter) {
    ...AutomationFields
  }
}
    ${F}`,e1=t.f`
    query GetAutomation($workspaceId: String!, $id: ID!) {
  automation(workspaceId: $workspaceId, id: $id) {
    ...AutomationFields
  }
}
    ${F}`,e2=t.f`
    query GetAutomationTriggerTypes($workspaceId: String!) {
  automationTriggerTypes(workspaceId: $workspaceId) {
    type
    label
    description
    source
    hasConversation
    configSchema
    conditionFields
  }
}
    `,e8=t.f`
    query GetAutomationSlackTeams($workspaceId: String!, $automationId: ID) {
  automationSlackTeams(workspaceId: $workspaceId, automationId: $automationId) {
    teamId
    name
  }
}
    `,e6=t.f`
    query GetAutomationSlackChannels($workspaceId: String!, $teamId: String!, $automationId: ID) {
  automationSlackChannels(
    workspaceId: $workspaceId
    teamId: $teamId
    automationId: $automationId
  ) {
    id
    name
    isPrivate
    botIsMember
  }
}
    `,e5=t.f`
    mutation CreateAutomation($workspaceId: String!, $input: JSON!) {
  createAutomation(workspaceId: $workspaceId, input: $input) {
    ...AutomationFields
  }
}
    ${F}`,e3=t.f`
    mutation UpdateAutomation($workspaceId: String!, $id: ID!, $version: Int!, $input: JSON!) {
  updateAutomation(
    workspaceId: $workspaceId
    id: $id
    version: $version
    input: $input
  ) {
    ...AutomationFields
  }
}
    ${F}`,e4=t.f`
    mutation SetAutomationEnabled($workspaceId: String!, $id: ID!, $enabled: Boolean!) {
  setAutomationEnabled(workspaceId: $workspaceId, id: $id, enabled: $enabled) {
    ...AutomationFields
  }
}
    ${F}`,e9=t.f`
    mutation DeleteAutomation($workspaceId: String!, $id: ID!) {
  deleteAutomation(workspaceId: $workspaceId, id: $id)
}
    `,e7=t.f`
    subscription AutomationEvents($workspaceId: String!) {
  automationEvents(workspaceId: $workspaceId) {
    automationId
    kind
    version
  }
}
    `,te=t.f`
    query GetDocBrief($docId: ID!) {
  doc(id: $docId) {
    id
    docGenerateInput {
      id
      brief
    }
  }
}
    `;t.f`
    query GetMcpIntegrations($workspaceId: ID!) {
  mcpIntegrations(workspaceId: $workspaceId) {
    ...McpIntegrationFields
  }
}
    ${C}`,t.f`
    query GetMcpOAuthStatus($workspaceId: ID!, $oauthSessionId: String!) {
  mcpOAuthCompleted(workspaceId: $workspaceId, oauthSessionId: $oauthSessionId)
  mcpIntegrations(workspaceId: $workspaceId) {
    ...McpIntegrationFields
  }
}
    ${C}`,t.f`
    query GetWorkspaceConnectorAccessSettings($workspaceId: ID!) {
  workspaceConnectorAccessSettings(workspaceId: $workspaceId) {
    ...WorkspaceConnectorAccessSettingsFields
  }
}
    ${E}`,t.f`
    mutation UpdateWorkspaceConnectorAccessSettings($input: UpdateWorkspaceConnectorAccessSettingsInput!) {
  updateWorkspaceConnectorAccessSettings(input: $input) {
    ...WorkspaceConnectorAccessSettingsFields
  }
}
    ${E}`,t.f`
    mutation ConnectMcpIntegration($input: ConnectMcpIntegrationInput!) {
  connectMcpIntegration(input: $input) {
    authUrl
    oauthSessionId
  }
}
    `,t.f`
    mutation DisconnectMcpIntegration($input: DisconnectMcpIntegrationInput!) {
  disconnectMcpIntegration(input: $input)
}
    `,t.f`
    query GetMcpDemoMode($workspaceId: ID!) {
  mcpDemoMode(workspaceId: $workspaceId) {
    active
    canManageConnectors
  }
}
    `,t.f`
    query GetCustomMcpServers($workspaceId: ID!) {
  customMcpServers(workspaceId: $workspaceId) {
    ...CustomMcpServerFields
  }
}
    ${A}`,t.f`
    mutation CreateCustomMcpServer($input: CreateCustomMcpServerInput!) {
  createCustomMcpServer(input: $input) {
    ...CustomMcpServerFields
  }
}
    ${A}`,t.f`
    mutation UpdateCustomMcpServer($input: UpdateCustomMcpServerInput!) {
  updateCustomMcpServer(input: $input) {
    ...CustomMcpServerFields
  }
}
    ${A}`,t.f`
    mutation DeleteCustomMcpServer($input: DeleteCustomMcpServerInput!) {
  deleteCustomMcpServer(input: $input)
}
    `,t.f`
    mutation ConnectCustomMcpServer($input: ConnectCustomMcpServerInput!) {
  connectCustomMcpServer(input: $input) {
    authUrl
    oauthSessionId
  }
}
    `,t.f`
    mutation DisconnectCustomMcpServer($input: DisconnectCustomMcpServerInput!) {
  disconnectCustomMcpServer(input: $input)
}
    `,t.f`
    mutation SetCustomMcpConnectionEnabled($input: SetCustomMcpConnectionEnabledInput!) {
  setCustomMcpConnectionEnabled(input: $input)
}
    `,t.f`
    query GetConnectorToolPermissions($input: ConnectorToolPermissionCatalogInput!) {
  catalog: connectorToolPermissions(input: $input) {
    ...ConnectorToolPermissionCatalogFields
  }
}
    ${P}`,t.f`
    query GetWorkspaceConnectorToolPermissions($input: ConnectorToolPermissionCatalogInput!) {
  catalog: workspaceConnectorToolPermissions(input: $input) {
    ...ConnectorToolPermissionCatalogFields
  }
}
    ${P}`,t.f`
    mutation UpdateConnectorMemberToolPermissions($input: UpdateConnectorMemberToolPermissionsInput!) {
  updateConnectorMemberToolPermissions(input: $input)
}
    `,t.f`
    mutation ResetConnectorMemberToolPermissions($input: ResetConnectorMemberToolPermissionsInput!) {
  resetConnectorMemberToolPermissions(input: $input)
}
    `,t.f`
    mutation UpdateConnectorMemberToolSectionPermissions($input: UpdateConnectorMemberToolSectionPermissionsInput!) {
  catalog: updateConnectorMemberToolSectionPermissionsAndCatalog(input: $input) {
    ...ConnectorToolPermissionCatalogFields
  }
}
    ${P}`,t.f`
    mutation UpdateConnectorWorkspaceToolPolicy($input: UpdateConnectorWorkspaceToolPolicyInput!) {
  updateConnectorWorkspaceToolPolicy(input: $input)
}
    `,t.f`
    mutation UpdateConnectorWorkspaceToolSectionPermissions($input: UpdateConnectorWorkspaceToolSectionPermissionsInput!) {
  catalog: updateConnectorWorkspaceToolSectionPermissions(input: $input) {
    ...ConnectorToolPermissionCatalogFields
  }
}
    ${P}`,t.f`
    mutation UpdateConnectorInteractiveTools($input: UpdateConnectorInteractiveToolsInput!) {
  updateConnectorInteractiveTools(input: $input)
}
    `;let tt=t.f`
    query getCredits($workspaceId: ID!) {
  credits(workspaceId: $workspaceId) {
    userId
    credits
    nextCreditRefillTime
    counts {
      userPlan
      userPurchased
      workspacePurchased
    }
  }
}
    `,ti=t.f`
    mutation deductCredits($value: Int!, $workspaceId: ID!, $source: String, $interactionId: String) {
  deductCredits(
    value: $value
    workspaceId: $workspaceId
    source: $source
    interactionId: $interactionId
  ) {
    userId
    credits
  }
}
    `,tr=t.f`
    mutation deductCreditsV2($input: DeductCreditsV2Input!) {
  deductCreditsV2(input: $input) {
    userId
    deducted
    remaining
  }
}
    `,tn=t.f`
    subscription SubscribeToCredits($workspaceId: ID!) {
  credits(workspaceId: $workspaceId) {
    userId
    credits
    nextCreditRefillTime
    counts {
      userPlan
      userPurchased
      workspacePurchased
    }
  }
}
    `,to=t.f`
    mutation purchaseCredits($input: PurchaseCreditsInput!) {
  purchaseCredits(input: $input) {
    userId
    credits
  }
}
    `,ta=t.f`
    mutation requestCredits($workspaceId: ID!, $amount: Int) {
  requestCredits(workspaceId: $workspaceId, amount: $amount)
}
    `,ts=t.f`
    query previewCreditsPurchase($input: PurchaseCreditsInput!) {
  previewCreditsPurchase(input: $input) {
    currency
    total
  }
}
    `,tu=t.f`
    mutation updateCreditsAutoPurchase($input: UpdateCreditsAutoPurchaseInput!) {
  updateCreditsAutoPurchase(input: $input) {
    id
    workspaceId
    creditsThreshold
    enabled
    creditsToAdd
  }
}
    `,tc=t.f`
    query workspaceCreditsState($workspaceId: ID!) {
  workspaceCreditsState(workspaceId: $workspaceId) {
    outOfCreditsMemberCount
  }
}
    `,td=t.f`
    query creditsAutoPurchase($workspaceId: ID!) {
  creditsAutoPurchase(workspaceId: $workspaceId) {
    id
    creditsThreshold
    creditsToAdd
    enabled
    latestPurchaseTime
    latestPurchaseStatus
  }
}
    `,tl=t.f`
    mutation claimOocBonus($workspaceId: ID!) {
  claimOocBonus(workspaceId: $workspaceId) {
    userId
    credits
    nextCreditRefillTime
    counts {
      userPlan
      userPurchased
      workspacePurchased
    }
  }
}
    `,tp=t.f`
    mutation claimLaunchBonus($workspaceId: ID!) {
  claimLaunchBonus(workspaceId: $workspaceId) {
    userId
    credits
    nextCreditRefillTime
    counts {
      userPlan
      userPurchased
      workspacePurchased
    }
  }
}
    `,tf=t.f`
    query GetUserCustomInstructions($workspaceId: ID!) {
  userCustomInstructions(workspaceId: $workspaceId) {
    userId
    workspaceId
    body
    mode
    createdTime
    updatedTime
  }
}
    `,tm=t.f`
    query GetWorkspaceCustomInstructions($workspaceId: ID!) {
  workspaceCustomInstructions(workspaceId: $workspaceId) {
    workspaceId
    body
    mode
    createdTime
    updatedTime
  }
}
    `,th=t.f`
    query GetWorkspaceCustomInstructionsHistory($workspaceId: ID!, $limit: Int, $nextToken: String) {
  workspaceCustomInstructionsHistory(
    workspaceId: $workspaceId
    limit: $limit
    nextToken: $nextToken
  ) {
    nextToken
    revisions {
      workspaceId
      body
      updatedTime
      lastModifiedBy {
        id
        displayName
        profileImageUrl
      }
    }
  }
}
    `,tI=t.f`
    query GetUserCustomInstructionsHistory($workspaceId: ID!, $limit: Int, $nextToken: String) {
  userCustomInstructionsHistory(
    workspaceId: $workspaceId
    limit: $limit
    nextToken: $nextToken
  ) {
    nextToken
    revisions {
      userId
      workspaceId
      body
      updatedTime
    }
  }
}
    `,ty=t.f`
    query GetUserMemory($workspaceId: ID!) {
  userMemory(workspaceId: $workspaceId) {
    body
    maxLength
  }
}
    `,t$=t.f`
    mutation UpdateUserMemory($input: UpdateUserMemoryInput!) {
  updateUserMemory(input: $input) {
    body
    maxLength
  }
}
    `,tg=t.f`
    mutation TrashUserMemory($workspaceId: ID!) {
  trashUserMemory(workspaceId: $workspaceId) {
    body
    maxLength
  }
}
    `,tv=t.f`
    mutation UpdateUserCustomInstructions($input: UpdateUserCustomInstructionsInput!) {
  updateUserCustomInstructions(input: $input) {
    userId
    workspaceId
    body
    mode
    createdTime
    updatedTime
  }
}
    `,tk=t.f`
    mutation UpdateWorkspaceCustomInstructions($input: UpdateWorkspaceCustomInstructionsInput!) {
  updateWorkspaceCustomInstructions(input: $input) {
    workspaceId
    body
    mode
    createdTime
    updatedTime
  }
}
    `,tb=t.f`
    query GetDesignSession($id: ID!) {
  designSession(id: $id) {
    ...DesignSessionFragment
  }
}
    ${N}`,tw=t.f`
    query GetDesignSessions($workspaceId: ID!) {
  designSessions(workspaceId: $workspaceId) {
    ...DesignSessionMetaFragment
  }
}
    ${O}`,tD=t.f`
    mutation SaveDesignSession($input: SaveDesignSessionInput!) {
  saveDesignSession(input: $input) {
    id
    updatedAt
  }
}
    `,tT=t.f`
    mutation ArchiveDesignSession($id: ID!) {
  archiveDesignSession(id: $id) {
    id
  }
}
    `,tS=t.f`
    mutation PrepareDesignSession($input: PrepareDesignSessionInput!) {
  prepareDesignSession(input: $input) {
    id
  }
}
    `;t.f`
    mutation UpdateImageDesignSession($input: UpdateImageDesignSessionInput!) {
  updateImageDesignSession(input: $input)
}
    `;let t_=t.f`
    query ExportMetadata($exportId: ID!) {
  exportMetadata(exportId: $exportId) {
    exportId
    exportFormat
    docId
    docTitle
    feedbackSent
  }
}
    `,tF=t.f`
    mutation AddExportFeedback($input: AddExportFeedbackInput!) {
  addExportFeedback(input: $input) {
    ok
  }
}
    `;t.f`
    query GetFileVisibility($id: ID!) {
  file(id: $id) {
    id
    visibility
  }
}
    `;let tC=t.f`
    query GetFilePassword($id: ID!) {
  getFilePassword(id: $id)
}
    `,tE=t.f`
    query GetFileFolder($id: ID!) {
  file(id: $id) {
    id
    hasFolder
    folder {
      id
      name
      myPermission
    }
  }
}
    `,tA=t.f`
    query GetFilePageIds($id: ID!) {
  file(id: $id) {
    id
    archived
    pages {
      id
      archived
    }
  }
}
    `,tP=t.f`
    subscription SubscribeToFile($id: ID!) {
  file(id: $id) {
    ... on FileSubscription {
      file {
        ...FileFields
      }
    }
  }
}
    ${X}
${V}
${B}
${j}
${W}
${z}
${K}
${Q}
${Y}
${J}
${H}`,tN=t.f`
    mutation archiveFile($id: ID!) {
  archiveFile(id: $id) {
    id
    archived
  }
}
    `,tO=t.f`
    mutation updateFileAccessLinks($id: ID!, $access: Permission) {
  updateFile(input: {id: $id, accessLinks: [{permission: $access}]}) {
    id
    visibility
    accessLinks {
      ...AccessLinkFields
    }
  }
}
    ${W}`,tR=t.f`
    mutation updateFileWorkspaceAccess($id: ID!, $access: Permission) {
  updateFile(input: {id: $id, workspaceAccess: $access}) {
    id
    workspaceAccess
    visibility
  }
}
    `,tM=t.f`
    mutation unarchiveFile($id: ID!) {
  unarchiveFile(id: $id) {
    id
    archived
  }
}
    `,tx=t.f`
    mutation archiveFiles($ids: [ID!]!) {
  archiveFiles(ids: $ids)
}
    `,tG=t.f`
    mutation unarchiveFiles($ids: [ID!]!) {
  unarchiveFiles(ids: $ids)
}
    `,tU=t.f`
    mutation UpdateFileTitle($id: ID!, $title: String!, $titleEdited: Boolean) {
  updateFile(input: {id: $id, title: $title, titleEdited: $titleEdited}) {
    id
    title
    titleEdited
  }
}
    `,tL=t.f`
    mutation UpdateFileTheme($id: ID!, $themeId: ID) {
  updateFile(input: {id: $id, themeId: $themeId}) {
    id
    theme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`,tq=t.f`
    mutation UpdateFileMainPage($fileId: ID!, $pageId: ID!) {
  updateFile(input: {id: $fileId, mainPageId: $pageId}) {
    id
    mainPageId
    pages {
      ...MinimalPageFields
    }
  }
}
    ${H}`,tB=t.f`
    mutation UpdatePageTitle($id: ID!, $title: String!, $titleEdited: Boolean, $path: String, $pathEdited: Boolean) {
  updatePage(
    input: {id: $id, title: $title, titleEdited: $titleEdited, path: $path, pathEdited: $pathEdited}
  ) {
    id
    title
    path
    titleEdited
    pathEdited
    updatedTime
  }
}
    `,tV=t.f`
    mutation UpdatePageDescription($id: ID!, $description: String!) {
  updatePage(input: {id: $id, description: $description}) {
    id
    description
    updatedTime
  }
}
    `,tj=t.f`
    mutation UpdatePagePath($id: ID!, $path: String, $pathEdited: Boolean) {
  updatePage(input: {id: $id, path: $path, pathEdited: $pathEdited}) {
    id
    title
    path
    titleEdited
    pathEdited
    updatedTime
  }
}
    `,tW=t.f`
    mutation UpdatePageOffline($id: ID!, $offline: Boolean!) {
  updatePage(input: {id: $id, offline: $offline}) {
    id
    offline
    updatedTime
  }
}
    `,tz=t.f`
    mutation archivePage($id: ID!) {
  archivePage(id: $id) {
    id
    archived
  }
}
    `,tK=t.f`
    mutation unarchivePage($id: ID!) {
  unarchivePage(id: $id) {
    id
    archived
  }
}
    `,tQ=t.f`
    mutation DeletePage($id: ID!) {
  deletePage(id: $id)
}
    `,tY=t.f`
    mutation SetFilePassword($id: ID!, $password: String!) {
  setFilePassword(id: $id, password: $password) {
    id
    visibility
    accessLinks {
      ...AccessLinkFields
    }
  }
}
    ${W}`,tJ=t.f`
    mutation RemoveFilePassword($id: ID!) {
  removeFilePassword(id: $id) {
    id
    visibility
    accessLinks {
      ...AccessLinkFields
    }
  }
}
    ${W}`,tH=t.f`
    mutation UpdateFileSearchIndexing($id: ID!, $enabled: Boolean!) {
  updateSearchEngineIndexing(fileId: $id, enable: $enabled) {
    id
    searchEngineIndexingEnabled
  }
}
    `,tX=t.f`
    mutation AddFileCollaborators($id: ID!, $collaborators: [FileCollaboratorInput!]!) {
  addFileCollaborators(fileId: $id, collaborators: $collaborators) {
    id
    visibility
    collaborators {
      ...FileCollaboratorFields
    }
    invitations {
      ...FileInvitationsFields
    }
  }
}
    ${z}
${K}`,tZ=t.f`
    mutation RemoveFileCollaborators($id: ID!, $collaborators: [FileCollaboratorRemovalInput!]!) {
  removeFileCollaborators(fileId: $id, collaborators: $collaborators) {
    id
    visibility
    collaborators {
      ...FileCollaboratorFields
    }
    invitations {
      ...FileInvitationsFields
    }
  }
}
    ${z}
${K}`,t0=t.f`
    mutation ModifyFilePermissions($input: ModifyFilePermissionsInput!) {
  modifyFilePermissions(input: $input) {
    id
    visibility
    permissions {
      ...FileGrantFields
    }
  }
}
    ${Y}`,t1=t.f`
    mutation EnablePublishing($id: ID!) {
  enablePublishing(id: $id) {
    id
    site {
      id
      enabled
    }
  }
}
    `,t2=t.f`
    mutation DisablePublishing($id: ID!) {
  disablePublishing(id: $id) {
    id
    site {
      id
      enabled
    }
  }
}
    `,t8=t.f`
    mutation DuplicatePage($duplicatePageInput: DuplicatePageInput!) {
  duplicatePage(input: $duplicatePageInput) {
    id
    title
  }
}
    `,t6=t.f`
    mutation AddFileCollaboratorByAccessLink($fileId: ID!) {
  addFileCollaboratorByAccessLink(fileId: $fileId) {
    id
    collaborators {
      ...FileCollaboratorFields
    }
  }
}
    ${z}`,t5=t.f`
    mutation FavoriteFile($id: ID!) {
  favoriteFile(id: $id) {
    id
    fileId
    lastViewed
    lastEdited
    favorited
  }
}
    `,t3=t.f`
    mutation UnfavoriteFile($id: ID!) {
  unfavoriteFile(id: $id) {
    id
    fileId
    lastViewed
    lastEdited
    favorited
  }
}
    `,t4=t.f`
    mutation DeleteFile($id: ID!) {
  deleteFile(id: $id)
}
    `,t9=t.f`
    mutation deleteFiles($ids: [ID!]!) {
  deleteFiles(ids: $ids)
}
    `,t7=t.f`
    query GetCurrentPageForRemix($id: ID!) {
  currentPage(id: $id) {
    file {
      id
      title
      previewUrl
      isTemplate
    }
    page {
      id
      canvasCards
    }
  }
}
    `,ie=t.f`
    query GetDocCanvasCards($id: ID!) {
  doc(id: $id) {
    id
    canvasCards
  }
}
    `,it=t.f`
    mutation CreateFile($input: CreateFileInput!) {
  createFile(input: $input) {
    id
    pages {
      id
    }
  }
}
    `,ii=t.f`
    mutation DuplicateFile($duplicateFileInput: DuplicateFileInput!) {
  duplicateFile(input: $duplicateFileInput) {
    ...HomeFileFields
  }
}
    ${ee}
${Q}
${W}`,ir=t.f`
    mutation ConvertFileToGamma5($input: ConvertFileToGamma5Input!) {
  convertFileToGamma5(input: $input) {
    id
    mainPageId
    isTemplate
    pages {
      id
      archived
    }
  }
}
    `,io=t.f`
    query GetFiles($first: Int, $after: String, $workspaceId: ID, $createdBy: ID, $archived: Boolean, $sortBy: FileSortOrder, $isPrivate: Boolean, $isApiGenerated: Boolean, $isSite: Boolean, $isTemplate: Boolean) {
  files(
    first: $first
    after: $after
    workspaceId: $workspaceId
    createdBy: $createdBy
    archived: $archived
    sortBy: $sortBy
    isPrivate: $isPrivate
    isApiGenerated: $isApiGenerated
    isSite: $isSite
    isTemplate: $isTemplate
  ) {
    edges {
      node {
        ...HomeFileFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${ee}
${Q}
${W}`,ia=t.f`
    query GetSharedFiles($first: Int, $after: String, $archived: Boolean, $sortBy: FileSortOrder) {
  sharedFiles(first: $first, after: $after, archived: $archived, sortBy: $sortBy) {
    edges {
      node {
        ...HomeFileFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${ee}
${Q}
${W}`,is=t.f`
    query GetSharedWithYouFiles($workspaceId: ID!, $first: Int, $after: String) {
  sharedWithYouFiles(workspaceId: $workspaceId, first: $first, after: $after) {
    edges {
      node {
        ...HomeFileFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${ee}
${Q}
${W}`,iu=t.f`
    query GetFilePermission($id: ID!) {
  filePermission(id: $id) {
    fileId
    permission
  }
}
    `,ic=t.f`
    query GetFile($id: ID!) {
  file(id: $id) {
    ...HomeFileFields
    titleEdited
    disabled
    permissions {
      ...FileGrantFields
    }
    savedTime
    publishedTime
    searchEngineIndexingEnabled
    isTemplate
    mainPageId
    pages {
      ...MinimalPageFields
    }
    theme {
      ...DefaultThemeFields
    }
    invitations {
      ...FileInvitationsFields
    }
    accessLinks {
      ...AccessLinkFields
    }
    collaborators {
      ...FileCollaboratorFields
    }
    workspace {
      id
      name
      products
      createdTime
      workspaceSettings {
        workspaceId
        sites
        accessLinks
        searchIndexing
        workspaceGuestInvites
      }
    }
  }
}
    ${ee}
${Q}
${W}
${Y}
${H}
${V}
${B}
${K}
${z}`,id=t.f`
    query GetPage($id: ID!, $password: String) {
  currentPage(id: $id, password: $password) {
    file {
      id
    }
    page {
      ...PageFields
    }
  }
}
    ${L}
${G}
${R}
${x}
${M}
${U}`,il=t.f`
    query GetCurrentPage($id: ID!, $password: String) {
  currentPage(id: $id, password: $password) {
    slackEmbedViewerId
    file {
      ...FileFields
    }
    page {
      ...PageFields
    }
  }
}
    ${X}
${V}
${B}
${j}
${W}
${z}
${K}
${Q}
${Y}
${J}
${H}
${L}
${G}
${R}
${x}
${M}
${U}`,ip=t.f`
    mutation ReorderPages($fileId: ID!, $pages: [ID!]!, $bounds: OrderBounds!) {
  reorderPages(input: {fileId: $fileId, pages: $pages, bounds: $bounds}) {
    id
    __typename
    pages {
      id
      pageOrder
    }
  }
}
    `,im=t.f`
    subscription SubscribeToPage($id: ID!) {
  doc(id: $id) {
    ... on DocSubscription {
      ...PageSubscriptionFields
    }
    ... on DocCommentsSubscription {
      id
      comments {
        ...CommentFields
      }
    }
    ... on DocReactionsSubscription {
      id
      reactions {
        ...ReactionFields
      }
    }
    ... on DocLinksSubscription {
      id
      links {
        url
        status
      }
    }
  }
}
    ${q}
${U}
${G}
${R}
${x}
${M}`,ih=t.f`
    query GetFolderGrantSubjects($id: ID!) {
  folder(id: $id) {
    id
    permissions {
      subjectType
      subjectId
    }
  }
}
    `,iI=t.f`
    query GetWorkspaceFonts($workspaceId: ID, $archived: Boolean, $sortBy: FontSortOrder) {
  fonts(workspaceId: $workspaceId, archived: $archived, sortBy: $sortBy) {
    ...Font
  }
}
    ${ei}`,iy=t.f`
    query GetGlobalFonts($isDefault: Boolean) {
  fonts(
    workspaceId: null
    archived: false
    isDefault: $isDefault
    sortBy: {field: name, direction: asc}
  ) {
    ...Font
  }
}
    ${ei}`;t.f`
    query GetFont($id: ID!) {
  font(id: $id) {
    ...Font
  }
}
    ${ei}`;let i$=t.f`
    mutation CreateFont($input: CreateFontInput) {
  createFont(input: $input) {
    ...Font
  }
}
    ${ei}`,ig=t.f`
    mutation UpdateFont($input: UpdateFontInput) {
  updateFont(input: $input) {
    ...Font
  }
}
    ${ei}`,iv=t.f`
    mutation ArchiveFont($id: ID!) {
  archiveFont(id: $id) {
    ...Font
  }
}
    ${ei}`,ik=t.f`
    query GetDocGenerationSources($docGenerationId: ID!) {
  docGenerationSources(docGenerationId: $docGenerationId) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`,ib=t.f`
    mutation CreateDocGenerationSource($input: CreateDocGenerationSourceInput!) {
  createDocGenerationSource(input: $input) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`,iw=t.f`
    mutation CreateDocGenerationSources($input: CreateDocGenerationSourcesInput!) {
  createDocGenerationSources(input: $input) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`,iD=t.f`
    mutation UpdateDocGenerationSource($id: ID!, $docGenerationId: ID!, $input: UpdateSourceInput!) {
  updateDocGenerationSource(
    id: $id
    docGenerationId: $docGenerationId
    input: $input
  ) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`,iT=t.f`
    mutation DeleteDocGenerationSource($id: ID!, $docGenerationId: ID!) {
  deleteDocGenerationSource(id: $id, docGenerationId: $docGenerationId)
}
    `;t.f`
    subscription DocGenerationSourceUpdated($docGenerationId: ID!) {
  docGenerationSourceUpdated(docGenerationId: $docGenerationId) {
    ...DocGenerationSourceFragment
  }
}
    ${er}`;let iS=t.f`
    query GetGen3ChatState($docGenerationId: ID!) {
  gen3ChatState(docGenerationId: $docGenerationId) {
    ...Gen3ChatStateFragment
  }
}
    ${en}`,i_=t.f`
    mutation SaveGen3ChatState($input: SaveGen3ChatStateInput!) {
  saveGen3ChatState(input: $input) {
    docGenerationId
    updatedAt
  }
}
    `,iF=t.f`
    query GetIconLibraries($workspaceId: ID!) {
  iconLibraries(workspaceId: $workspaceId) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`,iC=t.f`
    query GetIconLibraryIcons($libraryId: ID!, $query: String, $first: Int!, $after: String) {
  iconLibraryIcons(
    libraryId: $libraryId
    query: $query
    first: $first
    after: $after
  ) {
    nodes {
      ...IconLibraryIconFields
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${eo}`,iE=t.f`
    mutation CreateIconLibrary($input: CreateIconLibraryInput!) {
  createIconLibrary(input: $input) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`,iA=t.f`
    mutation UpdateIconLibrary($input: UpdateIconLibraryInput!) {
  updateIconLibrary(input: $input) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`,iP=t.f`
    mutation DeleteIconLibrary($id: ID!, $workspaceId: ID!) {
  deleteIconLibrary(id: $id, workspaceId: $workspaceId) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`,iN=t.f`
    mutation UpdateIconLibraryIcon($input: UpdateIconLibraryIconInput!) {
  updateIconLibraryIcon(input: $input) {
    ...IconLibraryIconFields
  }
}
    ${eo}`,iO=t.f`
    mutation DeleteIconLibraryIcons($input: DeleteIconLibraryIconsInput!) {
  deleteIconLibraryIcons(input: $input) {
    ...IconLibraryIconFields
  }
}
    ${eo}`,iR=t.f`
    mutation SetIconLibraryEditorVisibility($input: SetIconLibraryEditorVisibilityInput!) {
  setIconLibraryEditorVisibility(input: $input) {
    ...IconLibraryFields
  }
}
    ${ea}
${eo}`,iM=t.f`
    mutation PrepareIconLibraryUpload($input: PrepareIconLibraryUploadInput!) {
  prepareIconLibraryUpload(input: $input) {
    iconId
    params
    signature
    expires
  }
}
    `,ix=t.f`
    mutation RegisterIconLibraryUpload($input: RegisterIconLibraryUploadInput!) {
  registerIconLibraryUpload(input: $input) {
    ...IconLibraryIconFields
  }
}
    ${eo}`,iG=t.f`
    query GetIconLibraryIconSourceUrl($libraryId: ID!, $iconId: ID!, $workspaceId: ID!) {
  iconLibraryIconSourceUrl(
    libraryId: $libraryId
    iconId: $iconId
    workspaceId: $workspaceId
  )
}
    `,iU=t.f`
    query GenerationStatus($generationId: String!) {
  generationStatus(generationId: $generationId) {
    status
    gammaUrl
    error
  }
}
    `;t.f`
    mutation GenerateAnimation($input: GenerateAnimationInput!) {
  generateAnimation(input: $input) {
    id
    attrs
    workspaceId
    userId
  }
}
    `,t.f`
    mutation GenerateImageCard($input: GenerateImageCardInput!) {
  generateImageCard(input: $input) {
    id
    attrs
    workspaceId
    userId
  }
}
    `,t.f`
    mutation BeautifyCard($input: BeautifyCardInput!) {
  beautifyCard(input: $input) {
    id
    attrs
    workspaceId
    userId
  }
}
    `,t.f`
    mutation GenerateInfographic($input: GenerateInfographicInput!) {
  generateInfographic(input: $input) {
    id
    attrs
    workspaceId
    userId
  }
}
    `;let iL=t.f`
    query IsSavedMediaSearchEnabled($workspaceId: ID!) {
  isSavedMediaSearchEnabled(workspaceId: $workspaceId)
}
    `,iq=t.f`
    mutation CreateSavedMedia($input: CreateSavedMediaInput!) {
  createSavedMedia(input: $input) {
    ...SavedMediaBase
    folder {
      id
      resourceTypes
    }
  }
}
    ${es}`,iB=t.f`
    mutation AddSavedMediaToLibrary($id: ID!, $workspaceId: ID!) {
  addSavedMediaToLibrary(id: $id, workspaceId: $workspaceId) {
    ...SavedMediaBase
    isInMediaLibrary
  }
}
    ${es}`,iV=t.f`
    mutation ArchiveSavedMedia($id: ID!) {
  archiveSavedMedia(id: $id) {
    id
    folder {
      id
      resourceTypes
    }
  }
}
    `,ij=t.f`
    mutation ArchiveManySavedMedia($ids: [ID!]!) {
  archiveManySavedMedia(ids: $ids) {
    id
    folder {
      id
      resourceTypes
    }
  }
}
    `,iW=t.f`
    mutation UnarchiveManySavedMedia($ids: [ID!]!) {
  unarchiveManySavedMedia(ids: $ids) {
    id
    folder {
      id
      resourceTypes
    }
  }
}
    `;t.f`
    mutation DeleteSavedMedia($id: ID!) {
  deleteSavedMedia(id: $id)
}
    `;let iz=t.f`
    query GetSavedMediaById($id: ID!) {
  savedMediaById(id: $id) {
    ...SavedMediaBase
    isInMediaLibrary
  }
}
    ${es}`,iK=t.f`
    query GetUploadedMediaLibraryState($id: ID!, $workspaceId: ID!) {
  savedMediaById(id: $id) {
    id
    isInMediaLibrary(workspaceId: $workspaceId)
  }
}
    `,iQ=t.f`
    query GetSavedMediaByIds($workspaceId: ID!, $ids: [ID!]!) {
  savedMediaByIds(workspaceId: $workspaceId, ids: $ids) {
    ...SavedMediaFragment
  }
}
    ${eu}
${es}`,iY=t.f`
    query GetSavedMediaPermissions($id: ID!) {
  savedMediaById(id: $id) {
    ...SavedMediaPermissions
  }
}
    ${ec}`,iJ=t.f`
    mutation ModifySavedMediaPermissions($input: ModifySavedMediaPermissionsInput!) {
  modifySavedMediaPermissions(input: $input) {
    ...SavedMediaPermissions
  }
}
    ${ec}`,iH=t.f`
    mutation MoveSavedMediaToFolder($input: MoveSavedMediaToFolderInput!) {
  moveSavedMediaToFolder(input: $input) {
    ...SavedMediaFragment
    folder {
      id
      resourceTypes
    }
  }
}
    ${eu}
${es}`,iX=t.f`
    query SearchSavedMedia($workspaceId: ID!, $query: String!, $filter: SavedMediaLibraryFilter, $type: MediaType, $sources: [String!]) {
  searchSavedMedia(
    workspaceId: $workspaceId
    query: $query
    scope: workspace
    filter: $filter
    type: $type
    sources: $sources
  ) {
    ...SavedMediaFragment
  }
}
    ${eu}
${es}`,iZ=t.f`
    query SearchUserSavedMedia($workspaceId: ID!, $query: String!, $filter: SavedMediaLibraryFilter, $type: MediaType, $sources: [String!]) {
  searchSavedMedia(
    workspaceId: $workspaceId
    query: $query
    scope: user
    filter: $filter
    type: $type
    sources: $sources
  ) {
    ...SavedMediaBase
  }
}
    ${es}`,i0=t.f`
    mutation FavoriteManySavedMedia($ids: [ID!]!) {
  favoriteManySavedMedia(ids: $ids) {
    ...SavedMediaBase
  }
}
    ${es}`,i1=t.f`
    mutation UnfavoriteManySavedMedia($ids: [ID!]!) {
  unfavoriteManySavedMedia(ids: $ids) {
    ...SavedMediaBase
  }
}
    ${es}`,i2=t.f`
    query GetWorkspaceSavedMedia($workspaceId: ID!, $types: [MediaType!]!, $source: String, $sources: [String!], $docId: ID, $themeId: ID, $interactionId: ID, $sortBy: SavedMediaSortOrder, $first: Int, $after: String, $last: Int, $before: String) {
  workspaceSavedMedia(
    workspaceId: $workspaceId
    types: $types
    source: $source
    sources: $sources
    docId: $docId
    themeId: $themeId
    interactionId: $interactionId
    sortBy: $sortBy
    first: $first
    after: $after
    last: $last
    before: $before
  ) {
    edges {
      node {
        ...SavedMediaBase
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${es}`,i8=t.f`
    query GetUserSavedMedia($workspaceId: ID!, $types: [MediaType!]!, $source: String, $sources: [String!], $docId: ID, $themeId: ID, $interactionId: ID, $mediaLibraryFilter: SavedMediaLibraryFilter, $sortBy: SavedMediaSortOrder, $first: Int, $after: String, $last: Int, $before: String) {
  userSavedMedia(
    workspaceId: $workspaceId
    types: $types
    source: $source
    sources: $sources
    docId: $docId
    themeId: $themeId
    interactionId: $interactionId
    mediaLibraryFilter: $mediaLibraryFilter
    sortBy: $sortBy
    first: $first
    after: $after
    last: $last
    before: $before
  ) {
    edges {
      node {
        ...SavedMediaBase
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${es}`,i6=t.f`
    query GetWorkspaceMediaLibrary($workspaceId: ID!, $types: [MediaType!]!, $source: String, $sources: [String!], $docId: ID, $themeId: ID, $interactionId: ID, $mediaLibraryFilter: SavedMediaLibraryFilter, $sortBy: SavedMediaSortOrder, $first: Int, $after: String, $last: Int, $before: String) {
  workspaceSavedMedia(
    workspaceId: $workspaceId
    types: $types
    source: $source
    sources: $sources
    docId: $docId
    themeId: $themeId
    interactionId: $interactionId
    mediaLibraryFilter: $mediaLibraryFilter
    sortBy: $sortBy
    first: $first
    after: $after
    last: $last
    before: $before
  ) {
    edges {
      node {
        ...SavedMediaFragment
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${eu}
${es}`,i5=t.f`
    query Products($workspaceId: ID, $productPriceFilter: ProductPriceInput, $productType: ProductType) {
  products(
    workspaceId: $workspaceId
    productPriceFilter: $productPriceFilter
    productType: $productType
  ) {
    id
    key
    prices {
      id
      price
      currency
      discount {
        price
        discountPercent
        discountAmount
      }
      frequencyUnit
      frequencyInterval
    }
  }
}
    `,i3=t.f`
    query GetWorkspaceSubscriptions($workspaceId: ID!) {
  subscriptions(workspaceId: $workspaceId) {
    id
  }
}
    `,i4=t.f`
    mutation CreateCheckoutSession($workspaceId: ID!, $items: [CheckoutItemInput!]!, $embedded: Boolean) {
  createCheckoutSession(
    workspaceId: $workspaceId
    items: $items
    embedded: $embedded
  ) {
    url
    clientSecret
  }
}
    `,i9=t.f`
    mutation UpdateSubscriptionProduct($id: ID!, $productPriceId: String!, $newSeatCount: Int) {
  updateSubscriptionProduct(
    id: $id
    productPriceId: $productPriceId
    newSeatCount: $newSeatCount
  ) {
    id
    lastUpdateAttempt {
      ...LastUpdateAttemptFields
    }
  }
}
    ${eC}`,i7=t.f`
    mutation UpdateSubscriptionSeats($workspaceId: ID!, $newSeatCount: Int!) {
  updateSubscriptionSeats(workspaceId: $workspaceId, newSeatCount: $newSeatCount) {
    id
    products {
      id
      key
      units
    }
    lastUpdateAttempt {
      ...LastUpdateAttemptFields
    }
  }
}
    ${eC}`,re=t.f`
    query PreviewSubscriptionUpdate($subscriptionId: ID!, $newProductPriceId: ID, $newSeatCount: Int) {
  previewSubscriptionUpdate(
    subscriptionId: $subscriptionId
    newProductPriceId: $newProductPriceId
    newSeatCount: $newSeatCount
  ) {
    amountDue
    currency
    periodStart
    periodEnd
    subtotal
    total
    taxAmount
    startingBalance
    endingBalance
    lineItems {
      id
      amount
      proration
      quantity
    }
  }
}
    `,rt=t.f`
    mutation CancelSubscriptionUpdate($id: ID!) {
  cancelSubscriptionUpdate(id: $id) {
    id
    workspaceId
    status
    billingSubscriptionId
    nextCreditRefillTime
    discountPercent
    enforceSeatLimit
    workspace {
      id
      billingCustomerId
    }
    managedByUser {
      id
      email
      displayName
      billingCustomerId
    }
    products {
      id
      name
      key
      productPrice {
        id
        price
        currency
        frequencyUnit
        frequencyInterval
      }
      units
      createdTime
    }
    scheduledUpdate {
      id
      subscriptionId
      updateType
      scheduledUpdateTime
      createdTime
      updatedTime
      productPrice {
        id
        price
        currency
        frequencyUnit
        frequencyInterval
        product {
          id
          key
          name
        }
      }
    }
    createdTime
    nextBillingTime
    expirationTime
    cancellationRequestedTime
  }
}
    `,ri=t.f`
    mutation ReactivateSubscription($id: ID!) {
  reactivateSubscription(id: $id) {
    id
    workspaceId
    status
    billingSubscriptionId
    nextCreditRefillTime
    discountPercent
    enforceSeatLimit
    workspace {
      id
      billingCustomerId
    }
    managedByUser {
      id
      email
      displayName
      billingCustomerId
    }
    products {
      id
      name
      key
      productPrice {
        id
        price
        currency
        frequencyUnit
        frequencyInterval
      }
      units
      createdTime
    }
    createdTime
    nextBillingTime
    expirationTime
    cancellationRequestedTime
  }
}
    `,rr=t.f`
    mutation CancelSubscription($id: ID!) {
  cancelSubscription(id: $id) {
    id
    workspaceId
    status
    billingSubscriptionId
    nextCreditRefillTime
    discountPercent
    enforceSeatLimit
    workspace {
      id
      billingCustomerId
    }
    managedByUser {
      id
      email
      displayName
      billingCustomerId
    }
    products {
      id
      name
      key
      productPrice {
        id
        price
        currency
        frequencyUnit
        frequencyInterval
      }
      units
      createdTime
    }
    createdTime
    nextBillingTime
    expirationTime
    cancellationRequestedTime
  }
}
    `,rn=t.f`
    query GetNotifications($workspaceId: ID!) {
  notifications(workspaceId: $workspaceId) {
    ...NotificationFields
  }
}
    ${ed}`,ro=t.f`
    mutation UpdateNotifications($workspaceId: ID!) {
  updateNotifications(workspaceId: $workspaceId) {
    ...NotificationFields
  }
}
    ${ed}`,ra=t.f`
    mutation UpdateNotificationStatus($workspaceId: ID!, $key: String!, $status: NotificationStatus!) {
  updateNotificationStatus(workspaceId: $workspaceId, key: $key, status: $status) {
    ...NotificationFields
  }
}
    ${ed}`,rs=t.f`
    query GlobalSearch($workspaceId: ID, $query: String!, $types: [SearchType!]!, $includeMediaFolders: Boolean = false) {
  search(
    orgId: $workspaceId
    query: $query
    types: $types
    includeMediaFolders: $includeMediaFolders
  ) {
    __typename
    ... on DocResult {
      ...DocResultFragment
    }
    ... on Folder {
      ...FolderFields
    }
  }
}
    ${el}
${eM}`,ru=t.f`
    query GlobalMediaSearch($workspaceId: ID!, $query: String!, $scope: SavedMediaSearchScope!) {
  searchSavedMedia(
    workspaceId: $workspaceId
    query: $query
    scope: $scope
    first: 10
  ) {
    ...SavedMediaBase
  }
}
    ${es}`,rc=t.f`
    query GetFilesForGlobalSearch($first: Int, $after: String, $workspaceId: ID, $createdBy: ID, $archived: Boolean, $sortBy: FileSortOrder) {
  files(
    first: $first
    after: $after
    workspaceId: $workspaceId
    createdBy: $createdBy
    archived: $archived
    sortBy: $sortBy
  ) {
    edges {
      node {
        ...FileFieldsForSearch
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${ep}`,rd=t.f`
    query SharingSearchUser($workspaceId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [user]) {
    __typename
    ... on User {
      ...ShareSearchUser
    }
  }
}
    ${ef}`,rl=t.f`
    query SharingSearchMembers($workspaceId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [user], excludeGuests: true) {
    __typename
    ... on User {
      ...ShareSearchUser
    }
  }
}
    ${ef}`;t.f`
    query SharingSearchFolder($workspaceId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [folder]) {
    __typename
    ... on Folder {
      ...FolderFields
    }
  }
}
    ${eM}`;let rp=t.f`
    query SharingSearchGroup($workspaceId: ID!, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [group]) {
    __typename
    ... on Group {
      ...ShareSearchGroup
    }
  }
}
    ${em}`,rf=t.f`
    query GetFileAccessRequests($fileId: ID!, $first: Int, $after: String) {
  accessRequests(
    resourceType: file
    resourceId: $fileId
    first: $first
    after: $after
  ) {
    nodes {
      ...AccessRequestFields
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    ${eh}`,rm=t.f`
    query GetMyFileAccessRequest($id: ID!) {
  file(id: $id) {
    id
    archived
    accessRequest {
      ...MyAccessRequestFields
    }
  }
}
    ${J}`,rh=t.f`
    mutation RequestFileAccess($fileId: ID!, $permission: Permission!) {
  requestAccess(resourceType: file, resourceId: $fileId, permission: $permission)
}
    `,rI=t.f`
    mutation RequestAccess($resourceType: AccessRequestRequestableResourceType!, $resourceId: ID!, $permission: Permission!) {
  requestAccess(
    resourceType: $resourceType
    resourceId: $resourceId
    permission: $permission
  )
}
    `,ry=t.f`
    mutation ReviewFileAccessRequest($id: ID!, $decision: AccessRequestDecision!, $permission: Permission) {
  reviewAccess(id: $id, decision: $decision, permission: $permission) {
    ...AccessRequestFields
  }
}
    ${eh}`,r$=t.f`
    query GetFolder($id: ID!) {
  folder(id: $id) {
    ...FolderFields
    ...FolderPermissionFields
    accessRequest {
      ...MyAccessRequestFields
    }
  }
}
    ${eM}
${eI}
${J}`,rg=t.f`
    mutation ModifyFolderPermissions($input: ModifyFolderPermissionsInput!) {
  modifyFolderPermissions(input: $input) {
    ...FolderFields
    ...FolderPermissionFields
    files(first: 50) {
      nodes {
        id
        visibility
      }
    }
  }
}
    ${eM}
${eI}`,rv=t.f`
    query GetFolderAccessRequests($folderId: ID!, $first: Int, $after: String) {
  accessRequests(
    resourceType: folder
    resourceId: $folderId
    first: $first
    after: $after
  ) {
    nodes {
      ...AccessRequestFields
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    ${eh}`,rk=t.f`
    mutation UpdateSite($input: UpdateSiteInput!) {
  updateSite(input: $input) {
    id
    name
    faviconUrl
    themeId
    navEnabled
    navContent
    gtmContainerId
    metaPixelId
  }
}
    `,rb=t.f`
    mutation AddDomain($input: AddDomainInput!) {
  addDomain(input: $input) {
    id
    domains {
      id
      name
      status
    }
  }
}
    `,rw=t.f`
    mutation DeleteDomain($id: ID!) {
  deleteDomain(id: $id) {
    id
  }
}
    `,rD=t.f`
    mutation changeBuiltinDomain($input: ChangeBuiltinDomainInput!) {
  changeBuiltinDomain(input: $input) {
    id
    domains {
      name
      status
      builtin
    }
  }
}
    `;t.f`
    query GetSite($id: ID!) {
  site(id: $id) {
    ...SiteFragment
  }
}
    ${e$}
${ey}
${Q}
${V}
${B}
${H}`;let rT=t.f`
    query GetSiteForFile($id: ID!) {
  site(id: $id) {
    ...FileSiteFragment
  }
}
    ${ey}
${Q}`,rS=t.f`
    query GetDomains($workspaceId: ID!, $name: String!) {
  domains(workspaceId: $workspaceId, name: $name) {
    ...DefaultDomainsFields
    siteId
    siteName
    siteArchived
  }
}
    ${Q}`;t.f`
    query GetPublishedPageWithSnapshot($id: ID!) {
  publishedPage(id: $id) {
    id
    title
    file {
      id
      title
      archived
      disabled
      workspace {
        products
        id
        __typename
      }
      theme {
        ...DefaultThemeFields
      }
      site {
        id
        hasCustomDomain
        faviconUrl
        navEnabled
        navContent
        gtmContainerId
        metaPixelId
      }
      createdTime
      updatedTime
      editedTime
      publishedTime
      savedTime
      links {
        url
        nodeType
        status
      }
      mainPageId
      pages {
        id
        title
        description
        archived
        path
        offline
        createdTime
        updatedTime
        editedTime
        previewUrl
        pageOrder
        currentSnapshotId
        publishedSnapshotId
        publishedTime
      }
      isTemplate
      source
      __typename
    }
    editors {
      user {
        id
        firstName
        lastName
        displayName
        profileImageUrl
        __typename
      }
      docId
      lastEdited
      __typename
    }
    publishedSnapshot {
      id
      content
    }
    previewUrl
    editedTime
    canonicalUrl
    links {
      url
      nodeType
      status
    }
    searchEngineIndexingAllowed
    __typename
  }
}
    ${V}
${B}`;let r_=t.f`
    mutation PublishSite($id: ID!) {
  publishSite(id: $id) {
    ...SiteFragment
  }
}
    ${e$}
${ey}
${Q}
${V}
${B}
${H}`,rF=t.f`
    mutation UnpublishSite($id: ID!) {
  unpublishSite(id: $id) {
    ...SiteFragment
  }
}
    ${e$}
${ey}
${Q}
${V}
${B}
${H}`,rC=t.f`
    mutation PublishDoc($id: ID!) {
  publishDoc(id: $id) {
    id
    publishedTime
    publishedSnapshot {
      id
    }
  }
}
    `,rE=t.f`
    mutation VerifyDomain($id: ID!) {
  verifyDomain(id: $id) {
    id
    domains {
      id
      name
      status
    }
  }
}
    `,rA=t.f`
    mutation TransferDomain($id: ID!, $siteId: ID!) {
  transferDomain(id: $id, siteId: $siteId) {
    id
    siteId
    name
  }
}
    `,rP=t.f`
    mutation MakeCanonicalDomain($id: ID!) {
  makeCanonicalDomain(id: $id) {
    id
    domains {
      ...DefaultDomainsFields
    }
  }
}
    ${Q}`,rN=t.f`
    query CheckDomain($name: String!) {
  checkDomain(name: $name) {
    ok
    dns {
      status
      errors {
        code
        message
      }
    }
    ssl {
      ok
      errors {
        code
        message
      }
    }
    http {
      ok
      errors {
        code
        message
      }
    }
    actions {
      code
      data
    }
  }
}
    `,rO=t.f`
    query GetSkills($workspaceId: String!, $visibility: Visibility) {
  skills(workspaceId: $workspaceId, visibility: $visibility) {
    ...SkillMetadata
  }
}
    ${eg}`,rR=t.f`
    query GetTrashedSkills($workspaceId: String!) {
  skills(workspaceId: $workspaceId, archived: true) {
    ...SkillMetadata
  }
}
    ${eg}`,rM=t.f`
    query GetSkill($id: ID!) {
  skill(id: $id) {
    ...SkillMetadata
    currentVersion {
      content
    }
  }
}
    ${eg}`,rx=t.f`
    mutation CreateSkill($input: CreateSkillInput!) {
  createSkill(input: $input) {
    ...SkillMetadata
  }
}
    ${eg}`,rG=t.f`
    mutation ModifySkillPermissions($input: ModifySkillPermissionsInput!) {
  modifySkillPermissions(input: $input) {
    ...SkillMetadata
  }
}
    ${eg}`,rU=t.f`
    mutation UnshareSkill($id: ID!, $expectedVersionId: String!) {
  modifySkillPermissions(
    input: {id: $id, expectedVersionId: $expectedVersionId, workspaceAccess: null}
  ) {
    ...SkillMetadata
  }
}
    ${eg}`,rL=t.f`
    mutation ArchiveSkill($id: ID!) {
  archiveSkill(id: $id) {
    ...SkillMetadata
  }
}
    ${eg}`,rq=t.f`
    mutation UnarchiveSkill($id: ID!) {
  unarchiveSkill(id: $id) {
    ...SkillMetadata
  }
}
    ${eg}`,rB=t.f`
    mutation DeleteSkill($id: ID!) {
  deleteSkill(id: $id)
}
    `,rV=t.f`
    query GetTeammate($workspaceId: String!) {
  teammate(workspaceId: $workspaceId) {
    isAdmin
    hasManagerGrant
    teammate {
      ...TeammateFields
    }
    slack {
      ...TeammateSlackFields
    }
    channels {
      ...TeammateChannelFields
    }
  }
}
    ${ev}
${ek}
${eb}`,rj=t.f`
    query GetTeammateSlackChannels($id: ID!) {
  teammateSlackChannels(id: $id) {
    channels {
      id
      name
      isPrivate
      memberCount
      isMember
    }
    complete
  }
}
    `,rW=t.f`
    mutation CreateTeammate($workspaceId: String!, $input: CreateTeammateInput!) {
  createTeammate(workspaceId: $workspaceId, input: $input) {
    ...TeammateFields
  }
}
    ${ev}`,rz=t.f`
    mutation UpdateTeammate($id: ID!, $input: UpdateTeammateInput!) {
  updateTeammate(id: $id, input: $input) {
    teammate {
      ...TeammateFields
    }
    slackSync {
      ...TeammateSlackSyncFields
    }
  }
}
    ${ev}
${ew}`,rK=t.f`
    mutation StartTeammateSlackAuthorize($workspaceId: String!) {
  startTeammateSlackAuthorize(workspaceId: $workspaceId) {
    url
  }
}
    `,rQ=t.f`
    mutation InstallTeammateSlack($id: ID!) {
  installTeammateSlack(id: $id) {
    status
    authorizeUrl
  }
}
    `,rY=t.f`
    mutation SyncTeammateSlack($id: ID!, $reinstall: Boolean) {
  syncTeammateSlack(id: $id, reinstall: $reinstall) {
    ...TeammateSlackSyncFields
  }
}
    ${ew}`,rJ=t.f`
    mutation StartTeammateSlackLink($id: ID!) {
  startTeammateSlackLink(id: $id) {
    url
  }
}
    `,rH=t.f`
    mutation UnlinkTeammateSlack($id: ID!) {
  unlinkTeammateSlack(id: $id)
}
    `,rX=t.f`
    mutation SetTeammateChannels($id: ID!, $conversationIds: [String!]!, $knownConversationIds: [String!]) {
  setTeammateChannels(
    id: $id
    conversationIds: $conversationIds
    knownConversationIds: $knownConversationIds
  ) {
    notJoined
    notLeft
  }
}
    `,rZ=t.f`
    mutation UpdateTeammateChannel($channelId: ID!, $input: UpdateTeammateChannelInput!) {
  updateTeammateChannel(channelId: $channelId, input: $input) {
    ...TeammateChannelFields
  }
}
    ${eb}`,r0=t.f`
    mutation DisconnectTeammateSlack($connectionId: ID!, $slackAppId: String!) {
  disconnectTeammateSlack(connectionId: $connectionId, slackAppId: $slackAppId) {
    slackAppDeleted
  }
}
    `,r1=t.f`
    subscription TeammateEvents($workspaceId: String!) {
  teammateEvents(workspaceId: $workspaceId) {
    kind
  }
}
    `,r2=t.f`
    query SearchDocsToMakeTemplates($workspaceId: ID, $query: String!) {
  search(orgId: $workspaceId, query: $query, types: [doc], isTemplate: false) {
    __typename
    ... on DocResult {
      ...DocResultFragment
      file {
        id
        workspaceAccess
        workspace {
          id
        }
        collaborators {
          user {
            id
          }
          permission
        }
        permissions {
          subjectType
          subjectId
          permission
        }
      }
    }
  }
}
    ${el}`,r8=t.f`
    query GetFilesForWorkspaceTemplates($first: Int, $after: String, $workspaceId: ID, $archived: Boolean, $sortBy: FileSortOrder) {
  files(
    first: $first
    after: $after
    workspaceId: $workspaceId
    archived: $archived
    sortBy: $sortBy
    isTemplate: false
  ) {
    edges {
      node {
        id
        title
        mainPageId
        previewUrl
        editedTime
        createdBy {
          id
          displayName
        }
        editors {
          user {
            id
            displayName
            profileImageUrl
          }
        }
        site {
          id
        }
        workspaceAccess
        workspace {
          id
        }
        collaborators {
          user {
            id
          }
          permission
        }
        permissions {
          subjectType
          subjectId
          permission
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `,r6=t.f`
    query GetTemplateFilesForWorkspace($first: Int, $after: String, $workspaceId: ID, $archived: Boolean, $createdBy: ID, $brandId: ID, $sortBy: FileSortOrder) {
  files(
    first: $first
    after: $after
    workspaceId: $workspaceId
    archived: $archived
    createdBy: $createdBy
    brandId: $brandId
    sortBy: $sortBy
    isTemplate: true
  ) {
    edges {
      node {
        ...TemplateFileFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${eD}`,r5=t.f`
    mutation CreateTemplateFromFile($input: CreateTemplateFromFileInput!) {
  createTemplateFromFile(input: $input) {
    id
    mainPageId
  }
}
    `,r3=t.f`
    mutation ConvertFileToTemplate($input: ConvertFileToTemplateInput!) {
  convertFileToTemplate(input: $input) {
    id
    isTemplate
    mainPageId
  }
}
    `,r4=t.f`
    query SearchTemplates($workspaceId: ID, $query: String!, $isTemplate: Boolean, $createdBy: ID) {
  search(
    orgId: $workspaceId
    query: $query
    types: [doc]
    isTemplate: $isTemplate
    createdBy: $createdBy
  ) {
    __typename
    ... on DocResult {
      ...DocResultFragment
      file {
        id
        archived
        canvasCards
        visibility
        workspaceAccess
        myPermission
        workspace {
          id
        }
        collaborators {
          user {
            id
          }
          permission
        }
      }
    }
  }
}
    ${el}`,r9=t.f`
    query GetTemplateFile($id: ID!) {
  file(id: $id) {
    ...TemplateFileFields
    brandId
  }
}
    ${eD}`,r7=t.f`
    mutation CreateTheme($input: CreateThemeInput!) {
  createTheme(input: $input) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
    docCount
  }
}
    ${V}
${B}
${eT}`,ne=t.f`
    mutation UpdateTheme($input: UpdateThemeInput!) {
  updateTheme(input: $input) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
    docCount
  }
}
    ${V}
${B}
${eT}`,nt=t.f`
    mutation MakeThemeStandard($id: ID!, $newId: ID) {
  makeThemeStandard(id: $id, newId: $newId) {
    ...DefaultThemeFields
    docCount
  }
}
    ${V}
${B}`,ni=t.f`
    mutation DuplicateTheme($id: ID!) {
  duplicateTheme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
  }
}
    ${V}
${B}
${eT}`,nr=t.f`
    query GetTheme($id: ID) {
  theme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
  }
}
    ${V}
${B}
${eT}`,nn=t.f`
    query GetThemeWithCount($id: ID) {
  theme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
    docCount
    siteCount
  }
}
    ${V}
${B}
${eT}`,no=t.f`
    query GetThemes($workspaceId: ID, $archived: Boolean) {
  themes(workspaceId: $workspaceId, archived: $archived) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
  }
}
    ${V}
${B}
${eT}`,na=t.f`
    mutation ArchiveTheme($id: ID!) {
  archiveTheme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
    docCount
    siteCount
  }
}
    ${V}
${B}
${eT}`,ns=t.f`
    mutation UnarchiveTheme($id: ID!) {
  unarchiveTheme(id: $id) {
    ...DefaultThemeFields
    ...ThemeCreatedByFields
  }
}
    ${V}
${B}
${eT}`,nu=t.f`
    query GetFileThemeData($fileId: ID!) {
  file(id: $fileId) {
    id
    theme {
      id
    }
    fileTheme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`,nc=t.f`
    mutation UpdateFileThemeData($input: UpdateFileThemeInput!) {
  updateFileTheme(input: $input) {
    id
    fileTheme {
      ...DefaultThemeFields
    }
    theme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`,nd=t.f`
    mutation RestoreThemeFromSnapshot($input: RestoreThemeFromSnapshotInput!) {
  restoreThemeFromSnapshot(input: $input)
}
    `,nl=t.f`
    query GetDocMention($id: ID!) {
  doc(id: $id) {
    id
    title
    updatedTime
    editedTime
    previewUrl
    createdTime
    createdBy {
      id
      displayName
      email
      profileImageUrl
    }
    file {
      id
      fileUser {
        id
        favorited
      }
    }
    editors {
      user {
        id
        displayName
        profileImageUrl
      }
      lastViewed
      lastEdited
    }
  }
}
    `,np=t.f`
    subscription SubscribeToDocMention($id: ID!) {
  doc(id: $id) {
    ... on DocSubscription {
      id
      title
      updatedTime
      editedTime
      previewUrl
      editors {
        user {
          id
          displayName
          profileImageUrl
        }
        lastViewed
        lastEdited
      }
    }
  }
}
    `,nf=t.f`
    mutation UpdateUser($input: UpdateUserInput!) {
  updateUser(input: $input) {
    id
    jobFunction
    referrer
    trainingOptOutTime
  }
}
    `,nm=t.f`
    mutation UpdateUserSettings($patch: [JSONPatch!]) {
  updateUserSettings(patch: $patch) {
    showWorkspaceSetup
    showGetStarted
    welcomeDocId
    locale
    unsubscribeAnnouncementEmails
    unsubscribeOnboardingEmails
    goals
    onboardingComplete
  }
}
    `,nh=t.f`
    query GetGraphqlUser {
  user {
    id
    firstName
    lastName
    displayName
    profileImageUrl
    email
    trainingOptOutTime
    workspaceMemberships {
      workspace {
        id
        name
        adminCount
        memberCount
        gammaDataProcessingRole
        billingAdminUserId
      }
      role
      disabled
    }
    groupMemberships {
      groupId
      workspaceId
      role
    }
    settings {
      unsubscribeOnboardingEmails
      unsubscribeAnnouncementEmails
    }
    authProviders {
      authProvider
    }
  }
}
    `,nI=t.f`
    mutation DeleteUser {
  deleteUser {
    id
  }
}
    `,ny=t.f`
    mutation CreateIntegration($input: CreateIntegrationInput!) {
  createIntegration(input: $input) {
    id
    integrations
  }
}
    `,n$=t.f`
    query UserIntegrations {
  userIntegrations {
    id
    integrations
  }
}
    `,ng=t.f`
    mutation PublishLinkedInSkill {
  publishLinkedInSkill {
    tier
    lastPublishedAt
  }
}
    `,nv=t.f`
    query UserSkillLevel {
  userSkillLevel {
    tier
    level
    lastPublishedAt
  }
}
    `,nk=t.f`
    mutation DisconnectLinkedInSkill {
  disconnectLinkedInSkill
}
    `;t.f`
    query GetPublicApiKeys($workspaceId: ID!) {
  publicApiKeys(workspaceId: $workspaceId) {
    ...PublicApiKeyFields
  }
}
    ${eS}`,t.f`
    mutation CreatePublicApiKey($input: CreatePublicApiKeyInput!) {
  createPublicApiKey(input: $input) {
    apiKey {
      ...PublicApiKeyFields
    }
    plaintextKey
  }
}
    ${eS}`,t.f`
    mutation UpdatePublicApiKey($input: UpdatePublicApiKeyInput!) {
  updatePublicApiKey(input: $input) {
    ...PublicApiKeyFields
  }
}
    ${eS}`,t.f`
    mutation DeletePublicApiKey($input: DeletePublicApiKeyInput!) {
  deletePublicApiKey(input: $input)
}
    `;let nb=t.f`
    query GetWorkspaceGroups($workspaceId: String!, $sortBy: GroupSortOrder, $query: String, $first: Int, $after: String) {
  groups(
    workspaceId: $workspaceId
    sortBy: $sortBy
    query: $query
    first: $first
    after: $after
  ) {
    edges {
      node {
        ...WorkspaceGroupFields
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    ${e_}`,nw=t.f`
    query GetGroup($id: ID!) {
  group(id: $id) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`,nD=t.f`
    mutation RequestGroupAccess($groupId: ID!) {
  requestGroupAccess(groupId: $groupId) {
    ...WorkspaceGroupFields
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`,nT=t.f`
    mutation ReviewGroupAccessRequest($input: ReviewGroupAccessRequestInput!) {
  reviewGroupAccessRequest(input: $input) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`,nS=t.f`
    query GetGroupAccessRequests($groupId: ID!, $first: Int, $after: String) {
  groupAccessRequests(groupId: $groupId, first: $first, after: $after) {
    nodes {
      id
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    `,n_=t.f`
    query GetGroupFolders($groupId: ID!) {
  groupFolders(groupId: $groupId) {
    id
    name
    permission
  }
}
    `,nF=t.f`
    query GetGroupFiles($groupId: ID!, $first: Int, $after: String) {
  groupFiles(groupId: $groupId, first: $first, after: $after) {
    nodes {
      id
      title
      mainPageId
      permission
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    `,nC=t.f`
    mutation CreateGroup($input: CreateGroupInput!) {
  createGroup(input: $input) {
    ...WorkspaceGroupFields
  }
}
    ${e_}`,nE=t.f`
    mutation AddGroupMembers($input: AddGroupMembersInput!) {
  addGroupMembers(input: $input) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`,nA=t.f`
    mutation RemoveGroupMembers($input: RemoveGroupMembersInput!) {
  removeGroupMembers(input: $input) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
    ...GroupAccessRequestFields
  }
}
    ${e_}
${eF}`,nP=t.f`
    mutation UpdateGroup($input: UpdateGroupInput!) {
  updateGroup(input: $input) {
    ...WorkspaceGroupFields
    members {
      id
      userId
      role
      user {
        id
        displayName
        email
        profileImageUrl
      }
    }
  }
}
    ${e_}`,nN=t.f`
    mutation DeleteGroup($id: ID!) {
  deleteGroup(id: $id)
}
    `,nO=t.f`
    query GetWorkspaceSubscription($workspaceId: ID!, $includeExpired: Boolean) {
  subscription(workspaceId: $workspaceId, includeExpired: $includeExpired) {
    ...WorkspaceSubscriptionFields
  }
}
    ${eE}
${eC}`,nR=t.f`
    subscription SubscribeToWorkspaceSubscription($workspaceId: ID!, $includeExpired: Boolean) {
  workspaceSubscription(
    workspaceId: $workspaceId
    includeExpired: $includeExpired
  ) {
    ...WorkspaceSubscriptionFields
  }
}
    ${eE}
${eC}`,nM=t.f`
    mutation UpdateWorkspace($input: UpdateWorkspaceInput!) {
  updateWorkspace(input: $input) {
    id
    name
    defaultThemeId
    defaultIconLibraryId
    logoUrl
    workspaceMemberPermission
    accessLinkPermission
  }
}
    `,nx=t.f`
    query GetWorkspaceMembers($first: Int, $after: String, $sortBy: WorkspaceMembersSortOrder, $id: ID!, $query: String, $role: WorkspaceRole, $affiliation: MemberAffiliation) {
  workspaceMembers(
    id: $id
    first: $first
    after: $after
    sortBy: $sortBy
    query: $query
    role: $role
    affiliation: $affiliation
  ) {
    edges {
      cursor
      node {
        displayName
        id
        createdTime
        profileImageUrl
        email
        workspaceMemberships {
          workspace {
            id
          }
          role
          createdTime
          disabled
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `,nG=t.f`
    query GetWorkspaceGuests($workspaceId: ID!, $sortBy: WorkspaceGuestsSortOrder, $first: Int, $after: String) {
  workspaceGuests(
    workspaceId: $workspaceId
    sortBy: $sortBy
    first: $first
    after: $after
  ) {
    edges {
      cursor
      node {
        id
        createdTime
        user {
          id
          displayName
          email
          profileImageUrl
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `,nU=t.f`
    query GetPendingGuestInvitees($workspaceId: ID!, $first: Int!, $after: String) {
  pendingGuestInvitees(workspaceId: $workspaceId, first: $first, after: $after) {
    invitees {
      email
      invitationCount
      inviterCount
      invitations {
        id
        fileId
        title
        isPrivate
        createdTime
        invitedBy {
          id
          displayName
          profileImageUrl
        }
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
    totalInviteeCount
  }
}
    `,nL=t.f`
    mutation RevokeFileInvitations($workspaceId: ID!, $email: String!) {
  revokeFileInvitations(workspaceId: $workspaceId, email: $email)
}
    `,nq=t.f`
    query GetWorkspaceUserResourceAccess($workspaceId: ID!, $userId: ID!) {
  workspaceUserResourceAccess(workspaceId: $workspaceId, userId: $userId) {
    hasMoreFiles
    files {
      id
      name
      isPrivate
      createdByUser
    }
    hasMoreFolders
    folders {
      id
      name
      isPrivate
      permission
      createdByUser
    }
  }
}
    `,nB=t.f`
    mutation RevokeGuestAccess($workspaceId: ID!, $userIds: [ID!]!) {
  revokeGuestAccess(workspaceId: $workspaceId, userIds: $userIds)
}
    `,nV=t.f`
    query GetWorkspace($id: String!) {
  workspace(id: $id) {
    id
    name
    adminCount
    memberCount
    groupCount
    billingCustomerId
    invitations {
      id
      email
      role
      createdTime
    }
    defaultThemeId
    defaultIconLibraryId
    logoUrl
    workspaceMemberPermission
    accessLinkPermission
    gammaDataProcessingRole
    workspaceSettings {
      workspaceId
      accessLinks
      sites
      workspaceSharing
      searchIndexing
      apiKeyGeneration
      settingsPageAccess
      themeAndFontManagement
      iconLibraryManagement
      templateCreation
      workspaceGuestInvites
      ssoJoinMode
      agent_network_egress_level
      agent_network_allowlist
      agent_network_denylist
      agent_web_search_allowed
      agentWebImagesAllowed
    }
    ssoOrganization {
      id
      createdTime
      emailDomains {
        emailDomain
      }
      directorySyncActivatedTime
      ssoActivatedTime
      auditLogsEnabledTime
    }
  }
}
    `,nj=t.f`
    query GetWorkspaceInviteCode($id: String!) {
  workspaceInviteCode(id: $id)
}
    `,nW=t.f`
    query GetWorkspaceTrustedDevice($workspaceId: ID!) {
  workspaceTrustedDevice(workspaceId: $workspaceId)
}
    `,nz=t.f`
    mutation UpdateMemberRole($workspaceId: ID!, $userId: ID!, $role: WorkspaceRole) {
  updateMemberRole(workspaceId: $workspaceId, userId: $userId, role: $role) {
    id
    workspaceMemberships {
      workspace {
        id
        name
      }
      role
      disabled
      createdTime
    }
  }
}
    `,nK=t.f`
    query WorkspaceMemberApiCredentials($workspaceId: ID!, $userId: ID!) {
  workspaceMemberApiCredentials(workspaceId: $workspaceId, userId: $userId) {
    activeApiKeyCount
    hasConnectedApps
  }
}
    `,nQ=t.f`
    mutation WorkspaceAdminForceSignOut($workspaceId: ID!, $userId: ID!, $revokeApiKeys: Boolean!, $disconnectConnectedApps: Boolean!) {
  workspaceAdminForceSignOut(
    workspaceId: $workspaceId
    userId: $userId
    revokeApiKeys: $revokeApiKeys
    disconnectConnectedApps: $disconnectConnectedApps
  ) {
    success
    revokedApiKeyCount
    disconnectedAppCount
  }
}
    `,nY=t.f`
    query WorkspaceForceSignOutAllTargets($workspaceId: ID!) {
  workspaceForceSignOutAllTargets(workspaceId: $workspaceId) {
    memberCount
    membersWithApiKeysCount
    hasMembersWithConnectedApps
  }
}
    `,nJ=t.f`
    mutation WorkspaceAdminForceSignOutAll($workspaceId: ID!, $revokeApiKeys: Boolean!, $disconnectConnectedApps: Boolean!) {
  workspaceAdminForceSignOutAll(
    workspaceId: $workspaceId
    revokeApiKeys: $revokeApiKeys
    disconnectConnectedApps: $disconnectConnectedApps
  ) {
    jobId
    status
    memberCount
    processedCount
    revokedApiKeyCount
  }
}
    `,nH=t.f`
    query WorkspaceForceSignOutAllJob($workspaceId: ID!, $jobId: ID!) {
  workspaceForceSignOutAllJob(workspaceId: $workspaceId, jobId: $jobId) {
    jobId
    status
    memberCount
    processedCount
    revokedApiKeyCount
  }
}
    `,nX=t.f`
    mutation RemoveMember($workspaceId: ID!, $userId: ID!, $keepAsGuest: Boolean!) {
  removeMember(
    workspaceId: $workspaceId
    userId: $userId
    keepAsGuest: $keepAsGuest
  ) {
    id
    name
    adminCount
  }
}
    `,nZ=t.f`
    mutation RevokeWorkspaceInvitation($id: ID!) {
  revokeWorkspaceInvitation(id: $id) {
    id
    invitations {
      id
      email
      role
      createdTime
    }
  }
}
    `,n0=t.f`
    mutation LeaveWorkspace($workspaceId: ID!) {
  leaveWorkspace(workspaceId: $workspaceId) {
    id
    workspaceMemberships {
      workspace {
        id
        name
      }
      role
      disabled
      createdTime
    }
  }
}
    `,n1=t.f`
    mutation UpdateWorkspaceSettings($input: UpdateWorkspaceSettingsInput!) {
  updateWorkspaceSettings(input: $input) {
    workspaceId
    accessLinks
    sites
    workspaceSharing
    searchIndexing
    templateCreation
    apiKeyGeneration
    settingsPageAccess
    themeAndFontManagement
    iconLibraryManagement
    workspaceGuestInvites
    agent_network_egress_level
    agent_network_allowlist
    agent_network_denylist
    agent_web_search_allowed
    agentWebImagesAllowed
  }
}
    `,n2=t.f`
    query WorkspaceGuestAccessStats($workspaceId: ID!) {
  workspaceGuestAccessStats(workspaceId: $workspaceId) {
    guestCount
    pendingInviteeCount
  }
}
    `,n8=t.f`
    query WorkspaceAccessLinkFileStats($workspaceId: ID!) {
  workspaceAccessLinkFileStats(workspaceId: $workspaceId) {
    filesWithAccessLinks
    filesWithEditOrCommentAccessLinks
    filesWithViewAccessLinks
    filesWithCommentAccessLinks
    filesWithEditAccessLinks
  }
}
    `,n6=t.f`
    query WorkspaceAccessLinkFileCount($workspaceId: ID!, $filter: WorkspaceAccessLinkFileFilter!) {
  workspaceAccessLinkFileCount(workspaceId: $workspaceId, filter: $filter)
}
    `,n5=t.f`
    query WorkspaceAccessLinkFiles($workspaceId: ID!, $query: String, $accessLinkPermissions: [Permission!], $createdByUserId: ID, $isTemplate: Boolean, $archived: Boolean, $passwordProtected: Boolean, $sortDirection: SortDirection, $first: Int, $after: String) {
  workspaceAccessLinkFiles(
    workspaceId: $workspaceId
    query: $query
    accessLinkPermissions: $accessLinkPermissions
    createdByUserId: $createdByUserId
    isTemplate: $isTemplate
    archived: $archived
    passwordProtected: $passwordProtected
    sortDirection: $sortDirection
    first: $first
    after: $after
  ) {
    edges {
      cursor
      node {
        id
        title
        createdTime
        editedTime
        archived
        isTemplate
        passwordProtected
        accessLinkPermission
        createdBy {
          id
          displayName
          email
          profileImageUrl
        }
        accessLinks {
          id
          docId
          type
          permission
          url
        }
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    `,n3=t.f`
    query WorkspaceTemplatesForAdmin($workspaceId: ID!, $query: String, $archived: Boolean!, $sortBy: WorkspaceAdminFileSortOrder, $fileVersion: FileVersion, $createdByUserId: ID, $visibility: [Visibility!], $first: Int!, $after: String) {
  workspaceFilesForAdmin(
    workspaceId: $workspaceId
    query: $query
    isTemplate: true
    archived: $archived
    sortBy: $sortBy
    fileVersion: $fileVersion
    createdByUserId: $createdByUserId
    visibility: $visibility
    first: $first
    after: $after
  ) {
    nodes {
      id
      title
      mainPageId
      contentType
      createdTime
      editedTime
      fileVersion
      visibility
      workspacePermission
      myPermission
      createdBy {
        id
        displayName
        firstName
        lastName
        email
        profileImageUrl
        deleted
        workspaceGuest
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    `,n4=t.f`
    mutation WorkspaceAdminArchiveTemplates($workspaceId: ID!, $fileIds: [ID!]!, $notifyManagers: Boolean, $entryPoint: AdminEntryPoint) {
  workspaceAdminArchiveTemplates(
    workspaceId: $workspaceId
    fileIds: $fileIds
    notifyManagers: $notifyManagers
    entryPoint: $entryPoint
  )
}
    `,n9=t.f`
    mutation WorkspaceAdminRestoreTemplates($workspaceId: ID!, $fileIds: [ID!]!, $notifyManagers: Boolean) {
  workspaceAdminRestoreTemplates(
    workspaceId: $workspaceId
    fileIds: $fileIds
    notifyManagers: $notifyManagers
  )
}
    `,n7=t.f`
    mutation WorkspaceAdminGetFileAccess($workspaceId: ID!, $fileIds: [ID!]!, $notifyManagers: Boolean) {
  workspaceAdminGetFileAccess(
    workspaceId: $workspaceId
    fileIds: $fileIds
    notifyManagers: $notifyManagers
  )
}
    `,oe=t.f`
    mutation RevokeWorkspaceFileAccessLinks($workspaceId: ID!, $fileIds: [ID!]!, $notifyManagers: Boolean!) {
  revokeWorkspaceFileAccessLinks(
    workspaceId: $workspaceId
    fileIds: $fileIds
    notifyManagers: $notifyManagers
  )
}
    `,ot=t.f`
    mutation RevokeMatchingWorkspaceFileAccessLinks($workspaceId: ID!, $filter: WorkspaceAccessLinkFileFilter!, $notifyManagers: Boolean!) {
  revokeMatchingWorkspaceFileAccessLinks(
    workspaceId: $workspaceId
    filter: $filter
    notifyManagers: $notifyManagers
  )
}
    `,oi=t.f`
    mutation RemindWorkspaceInvitations($workspaceId: ID!, $ids: [ID!]!) {
  remindWorkspaceInvitations(workspaceId: $workspaceId, ids: $ids) {
    id
  }
}
    `,or=t.f`
    mutation AddSeatsAndInviteMembers($workspaceId: ID!, $newSeatCount: Int!, $invitees: [InvitationInput!]!) {
  addSeatsAndInviteMembers(
    workspaceId: $workspaceId
    newSeatCount: $newSeatCount
    invitees: $invitees
  ) {
    id
    name
    adminCount
    memberCount
    invitations {
      id
      email
      role
      createdTime
    }
  }
}
    `,on=t.f`
    query WorkspaceConsolidationNotice($id: String!) {
  workspace(id: $id) {
    id
    consolidationNotice {
      role
      otherWorkspaceName
      scheduledTime
    }
  }
}
    `,oo=t.f`
    query WorkspaceSSOOrganization($id: String!) {
  workspace(id: $id) {
    id
    ssoOrganization {
      id
      emailDomains {
        emailDomain
      }
      sessionDurationSeconds
      workspaceCaptureTime
      directorySyncActivatedTime
      ssoInitiatedTime
      ssoActivatedTime
      pendingOrganizationDomains {
        id
        domain
        state
      }
    }
  }
}
    `,oa=t.f`
    mutation InitiateSSOSetup($workspaceId: ID!) {
  initiateSSOSetup(workspaceId: $workspaceId) {
    success
  }
}
    `,os=t.f`
    mutation RemoveSSOSetupDomain($workspaceId: ID!, $ssoOrganizationId: ID!, $domainId: ID!) {
  removeSSOSetupDomain(
    workspaceId: $workspaceId
    ssoOrganizationId: $ssoOrganizationId
    domainId: $domainId
  )
}
    `,ou=t.f`
    mutation SetWorkspaceSSOSessionDuration($workspaceId: ID!, $ssoOrganizationId: ID!, $sessionDurationSeconds: Int!) {
  setWorkspaceSSOSessionDuration(
    workspaceId: $workspaceId
    ssoOrganizationId: $ssoOrganizationId
    sessionDurationSeconds: $sessionDurationSeconds
  ) {
    id
    sessionDurationSeconds
  }
}
    `,oc=t.f`
    mutation ReactivateWorkspace($workspaceId: ID!) {
  reactivateWorkspace(workspaceId: $workspaceId) {
    id
  }
}
    `,od=t.f`
    mutation CancelWorkspaceDeletion($workspaceId: ID!) {
  cancelWorkspaceDeletion(workspaceId: $workspaceId) {
    id
  }
}
    `,ol=t.f`
    query GetContentCenterNotice($workspaceId: ID!) {
  contentCenterNotice(workspaceId: $workspaceId) {
    version
    acknowledged
  }
}
    `,op=t.f`
    mutation AcknowledgeContentCenterNotice($workspaceId: ID!, $version: String!) {
  acknowledgeContentCenterNotice(workspaceId: $workspaceId, version: $version)
}
    `,of=t.f`
    query SearchMention($workspaceId: ID!, $query: String!, $types: [SearchType!] = [user, doc]) {
  search(orgId: $workspaceId, query: $query, types: $types) {
    __typename
    ... on DocResult {
      ...DocResultFragment
    }
    ... on User {
      id
      displayName
      email
      profileImageUrl
    }
  }
}
    ${el}`;t.f`
    query GetDocRobots($id: ID!) {
  doc(id: $id) {
    id
    title
    createdTime
    updatedTime
    searchEngineIndexingAllowed
    canonicalUrl
    currentSnapshot {
      id
      docId
      content
    }
    previewUrl
    organization {
      id
      name
      products
      __typename
    }
    createdBy {
      displayName
      id
      email
      deleted
    }
    links {
      url
      nodeType
      status
    }
    theme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`;let om=t.f`
    mutation InviteMembers($workspaceId: ID!, $invitees: [InvitationInput!]!) {
  inviteMembers(orgId: $workspaceId, invitees: $invitees) {
    id
    name
    invitations {
      email
    }
  }
}
    `,oh=t.f`
    mutation CreateComment($input: CreateCommentInput) {
  createComment(input: $input) {
    id
    docId
    cardId
    content
    targetText
    targetHtml
    createdTime
    updatedTime
    commentId
    archived
    targetId
    status
    user {
      ...CommentAuthorFields
    }
    replies {
      ...ReplyFields
    }
    reactions {
      ...ReactionFields
    }
  }
}
    ${R}
${x}
${M}`,oI=t.f`
    mutation UpdateComment($input: UpdateCommentInput!) {
  updateComment(input: $input) {
    id
    docId
    content
    updatedTime
  }
}
    `,oy=t.f`
    mutation UpdateCommentStatus($input: UpdateCommentStatusInput!) {
  updateCommentStatus(input: $input) {
    id
    status
    updatedTime
  }
}
    `,o$=t.f`
    mutation RemoveComment($id: ID!) {
  archiveComment(id: $id) {
    id
    archived
  }
}
    `,og=t.f`
    mutation AddReaction($reactionInput: AddReactionInput!) {
  addReaction(input: $reactionInput) {
    ...ReactionFields
  }
}
    ${M}`,ov=t.f`
    mutation RemoveReaction($reactionInput: RemoveReactionInput!) {
  removeReaction(input: $reactionInput) {
    ...ReactionFields
  }
}
    ${M}`,ok=t.f`
    query GetMemoAnalytics($memoId: ID!) {
  memoStats(id: $memoId) {
    memoId
    uniqueViewers
    uniqueEditors
    cardCount
    lastOpened
    viewers {
      user {
        id
        displayName
        email
        profileImageUrl
      }
      visitorId
      lastOpened
      cardsViewed
    }
    dailyViews {
      dayCount
      timezone
      everyone {
        date
        uniqueVisitors
      }
      viewers {
        date
        uniqueVisitors
      }
    }
  }
}
    `,ob=t.f`
    query GetDocCardsAnalytics($docId: ID!, $userId: ID) {
  docCardsStats(docId: $docId, userId: $userId) {
    docId
    uniqueVisitors
    uniqueEditors
    cardCount
    everyone {
      cardId
      viewTimePercent
      viewersPercent
    }
    viewers {
      cardId
      viewTimePercent
      viewersPercent
    }
  }
}
    `;t.f`
    mutation UpdateSearchEngineIndexing($fileId: ID!, $enable: Boolean!) {
  updateSearchEngineIndexing(fileId: $fileId, enable: $enable) {
    id
    searchEngineIndexingEnabled
  }
}
    `;let ow=t.f`
    query GetPublicDoc($docId: ID!) {
  publicDoc(id: $docId) {
    id
    logoUrl
  }
}
    `,oD=t.f`
    query GetDocCurrentSnapshotId($id: ID!) {
  doc(id: $id) {
    id
    currentSnapshotId
  }
}
    `,oT=t.f`
    query GetDocCurrentSnapshot($id: ID!, $password: String) {
  doc(id: $id, password: $password) {
    id
    currentSnapshot {
      content
      __typename
    }
  }
}
    `,oS=t.f`
    query BrandDashboardBrands($workspaceId: ID!) {
  brands(workspaceId: $workspaceId) {
    id
    workspaceId
    name
    iconUrl
  }
}
    `,o_=t.f`
    query BrandDashboardBrand($id: ID!) {
  brand(id: $id) {
    ...BrandDashboardBrandFields
  }
}
    ${eN}`,oF=t.f`
    mutation BrandDashboardUpdateBrand($input: UpdateBrandInput!) {
  updateBrand(input: $input) {
    ...BrandDashboardBrandFields
  }
}
    ${eN}`,oC=t.f`
    query BrandDashboardArchivedBrands($workspaceId: ID!) {
  brands(workspaceId: $workspaceId, archived: true) {
    id
    workspaceId
    name
    iconUrl
    permissions {
      subjectType
      subjectId
      permission
    }
  }
}
    `,oE=t.f`
    mutation BrandDashboardArchiveBrand($id: ID!) {
  archiveBrand(id: $id) {
    id
    archivedTime
  }
}
    `,oA=t.f`
    mutation BrandDashboardUnarchiveBrand($id: ID!) {
  unarchiveBrand(id: $id) {
    id
    archivedTime
  }
}
    `,oP=t.f`
    mutation BrandDashboardDeleteBrand($id: ID!) {
  deleteBrand(id: $id)
}
    `,oN=t.f`
    query GetDirectoryGroups($ssoOrganizationId: ID!) {
  directoryGroups(ssoOrganizationId: $ssoOrganizationId) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`,oO=t.f`
    mutation CreateGroupFromDirectoryGroup($input: CreateGroupFromDirectoryGroupInput!) {
  createGroupFromDirectoryGroup(input: $input) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`,oR=t.f`
    mutation LinkDirectoryGroup($input: LinkDirectoryGroupInput!) {
  linkDirectoryGroup(input: $input) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`,oM=t.f`
    mutation UnlinkDirectoryGroup($input: UnlinkDirectoryGroupInput!) {
  unlinkDirectoryGroup(input: $input) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`,ox=t.f`
    mutation SyncAllDirectoryGroups($ssoOrganizationId: ID!) {
  syncAllDirectoryGroups(ssoOrganizationId: $ssoOrganizationId)
}
    `,oG=t.f`
    mutation DeleteLinkedGroup($input: DeleteLinkedGroupInput!) {
  deleteLinkedGroup(input: $input) {
    ...DirectoryGroupFields
  }
}
    ${eR}
${eO}`,oU=t.f`
    mutation CreatePage($fileId: ID!, $title: String, $titleEdited: Boolean, $initialContent: BaseSnapshotInput, $attributes: JSON, $source: DocSource, $path: String!, $offline: Boolean) {
  createPage(
    input: {fileId: $fileId, title: $title, titleEdited: $titleEdited, initialContent: $initialContent, attributes: $attributes, source: $source, path: $path, offline: $offline}
  ) {
    id
  }
}
    `,oL=t.f`
    query GetSnapshots($docId: ID!, $first: Int, $after: String) {
  snapshots(docId: $docId, first: $first, after: $after) {
    edges {
      node {
        id
        docId
        createdTime
        editors {
          displayName
          id
        }
        schemaVersion
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `,oq=t.f`
    query GetSnapshot($snapshotId: ID!, $password: String) {
  snapshot(id: $snapshotId, password: $password) {
    createdTime
    id
    content
    schemaVersion
    fileYdocVersion
    theme {
      ...DefaultThemeFields
    }
  }
}
    ${V}
${B}`,oB=t.f`
    query GetSnapshotContent($snapshotId: ID!, $password: String) {
  snapshot(id: $snapshotId, password: $password) {
    id
    content
  }
}
    `;t.f`
    query GetDocForSnapshotViewer($id: ID!) {
  doc(id: $id) {
    id
    currentSnapshotId
    createdTime
    title
    createdBy {
      profileImageUrl
      displayName
      id
    }
  }
}
    `;let oV=t.f`
    query GetOwnerlessFiles($workspaceId: ID!, $first: Int!, $after: String, $query: String, $sortBy: OwnerlessFileSortOrder, $excludeGuestManaged: Boolean, $createdByUserId: ID) {
  ownerlessFiles(
    workspaceId: $workspaceId
    first: $first
    after: $after
    query: $query
    sortBy: $sortBy
    excludeGuestManaged: $excludeGuestManaged
    createdByUserId: $createdByUserId
  ) {
    nodes {
      id
      title
      mainPageId
      contentType
      createdTime
      editedTime
      visibility
      createdBy {
        id
        firstName
        lastName
        email
        deleted
        workspaceGuest
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `,oj=t.f`
    mutation AssignOwnerlessFiles($workspaceId: ID!, $fileIds: [ID!]!, $userIds: [ID!]!) {
  assignOwnerlessFiles(
    workspaceId: $workspaceId
    fileIds: $fileIds
    userIds: $userIds
  )
}
    `,oW=t.f`
    query GetFormerWorkspaceMembers($workspaceId: ID!, $query: String, $first: Int, $after: String) {
  formerWorkspaceMembers(
    workspaceId: $workspaceId
    query: $query
    first: $first
    after: $after
  ) {
    edges {
      node {
        id
        firstName
        lastName
        displayName
        email
        profileImageUrl
      }
    }
    pageInfo {
      endCursor
      hasNextPage
    }
  }
}
    `,oz=t.f`
    query GetUnownedFolders($workspaceId: String!) {
  unownedFolders(workspaceId: $workspaceId) {
    ...FolderFields
    createdBy {
      id
      email
    }
    permissions {
      subjectType
      subjectId
      permission
    }
    previousOwners {
      userId
      displayName
      email
      profileImageUrl
      status
    }
  }
}
    ${eM}`,oK=t.f`
    query GetUnownedFolderCount($workspaceId: String!) {
  unownedFolderCount(workspaceId: $workspaceId)
}
    `,oQ=t.f`
    query GetFolders($workspaceId: String!) {
  folders(workspaceId: $workspaceId) {
    pinned {
      ...FolderFields
    }
    recent {
      ...FolderFields
    }
    all {
      ...FolderFields
    }
  }
}
    ${eM}`,oY=t.f`
    query GetFolderFiles($id: ID!, $first: Int, $after: String, $sortBy: FileSortOrder, $createdBy: ID) {
  folder(id: $id) {
    ...FolderFields
    files(
      archived: false
      sortBy: $sortBy
      createdBy: $createdBy
      first: $first
      after: $after
    ) {
      edges {
        node {
          ...HomeFileFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
}
    ${eM}
${ee}
${Q}
${W}`,oJ=t.f`
    mutation CreateFolder($input: CreateFolderInput!) {
  createFolder(input: $input) {
    ...FolderFields
  }
}
    ${eM}`,oH=t.f`
    mutation UpdateFolder($input: UpdateFolderInput!) {
  updateFolder(input: $input) {
    ...FolderFields
  }
}
    ${eM}`,oX=t.f`
    mutation AssignFolderOwner($input: AssignFolderOwnerInput!) {
  assignFolderOwner(input: $input) {
    ...FolderFields
  }
}
    ${eM}`,oZ=t.f`
    mutation PinFolder($id: ID!) {
  pinFolder(id: $id) {
    ...FolderFields
  }
}
    ${eM}`,o0=t.f`
    mutation UnpinFolder($id: ID!) {
  unpinFolder(id: $id) {
    ...FolderFields
  }
}
    ${eM}`,o1=t.f`
    mutation MoveFilesToFolder($input: MoveFilesToFolderInput!) {
  moveFilesToFolder(input: $input)
}
    `,o2=t.f`
    mutation DeleteFolder($id: ID!) {
  deleteFolder(id: $id)
}
    `,o8=t.f`
    mutation SendCode($input: SendCodeInput!) {
  sendCode(input: $input) {
    emailSent
    provider
    link
  }
}
    `,o6=t.f`
    query VerifyCode($input: VerifyCodeInput!) {
  verifyCode(input: $input) {
    verified
    isNew
  }
}
    `,o5=t.f`
    mutation Signin($input: SigninInput!) {
  signin(input: $input) {
    success
  }
}
    `,o3=t.f`
    mutation Signup($input: SignupInput!) {
  signup(input: $input) {
    id
    organizations {
      id
      workspaceSettings {
        workspaceId
        signupTreatment
      }
    }
    settings {
      showWorkspaceSetup
      showGetStarted
      welcomeDocId
    }
  }
}
    `,o4=t.f`
    mutation ResetPassword($input: ResetPasswordInput!) {
  resetPassword(input: $input) {
    success
  }
}
    `,o9=t.f`
    mutation ChangePassword($input: ChangePasswordInput!) {
  changePassword(input: $input) {
    success
  }
}
    `,o7=t.f`
    mutation AddPasswordSignin($input: AddPasswordSigninInput!) {
  addPasswordSignin(input: $input) {
    success
  }
}
    `,ae=t.f`
    mutation SignOutOfAllDevices {
  signOutOfAllDevices {
    success
  }
}
    `,at=t.f`
    subscription UserEvents {
  userEvents {
    __typename
    ... on LogoutEvent {
      eventType
      timestamp
    }
  }
}
    `,ai=t.f`
    query GetInvitation($id: ID!, $email: String!, $inviteCode: String!) {
  invitation(id: $id, email: $email, inviteCode: $inviteCode) {
    id
    title
    email
    fileId
    invitedBy {
      displayName
    }
    permission
  }
}
    `,ar=t.f`
    mutation AcceptFileInvitation($fileId: ID!, $inviteCode: String!) {
  acceptFileInvitation(fileId: $fileId, inviteCode: $inviteCode) {
    id
  }
}
    `,an=t.f`
    query GetWorkspaceInvitation($email: String!, $inviteCode: String!, $workspaceId: String) {
  workspaceInvitation(
    email: $email
    inviteCode: $inviteCode
    workspaceId: $workspaceId
  ) {
    email
    workspaceId
    workspace {
      name
    }
    invitedBy {
      displayName
    }
    requireSSOForJoin
  }
}
    `,ao=t.f`
    mutation JoinWorkspace($input: Invite!) {
  joinWorkspace(input: $input) {
    success
  }
}
    `;e.s(["$K",0,og,"UK",0,tN,"O4",0,e7,"g2",0,e5,"eP",0,oh,"D0",0,it,"cT",0,ny,"x1",0,iq,"dw",0,rW,"B1",0,ti,"Vy",0,tr,"sf",0,e9,"$",0,r0,"yA",0,eP,"Jt",0,eA,"Fp",0,ii,"yg",0,t8,"eC",0,t5,"IJ",0,et,"vC",0,Z,"LU",0,eB,"B8",0,e1,"cU",0,e6,"cK",0,e8,"Vu",0,e2,"j6",0,e0,"N0",0,ol,"xE",0,il,"hD",0,tb,"Tn",0,te,"Sx",0,oT,"eL",0,eW,"D2",0,ik,"lV",0,nl,"Sb",0,tA,"E5",0,iu,"qC",0,nu,"SP",0,ih,"q0",0,oQ,"i3",0,iS,"fy",0,iy,"Lq",0,nw,"oj",0,rn,"k$",0,iz,"l1",0,iQ,"Lf",0,rM,"ei",0,oB,"eM",0,oL,"Mk",0,rV,"XL",0,rj,"j_",0,r9,"dY",0,r6,"ia",0,nr,"RM",0,no,"Mh",0,i8,"Sy",0,nV,"XS",0,iI,"QV",0,i6,"sI",0,i2,"uB",0,nO,"Wy",0,rQ,"E4",0,H,"Uu",0,L,"ln",0,tS,"lB",0,o$,"Nm",0,ov,"jm",0,nd,"pq",0,of,"tt",0,e4,"Wn",0,rX,"G1",0,rd,"nj",0,rK,"fw",0,rJ,"lG",0,tn,"WW",0,np,"hR",0,tP,"kX",0,im,"BR",0,nR,"w1",0,rY,"Hz",0,r1,"LN",0,t3,"vo",0,rH,"ny",0,e3,"Cl",0,oI,"XQ",0,oy,"pu",0,eq,"pl",0,nc,"jK",0,tL,"no",0,rZ,"i9",0,rz,"gs",0,nf,"b4",0,nm,"j$",0,n5,"nC",0,n3,"PO",0,function(e){let t={...T,...e};return i.f(ar,t)},"Ya",0,function(e){let t={...T,...e};return i.f(op,t)},"NL",0,function(e){let t={...T,...e};return i.f(rb,t)},"MO",0,function(e){let t={...T,...e};return i.f(tF,t)},"MV",0,function(e){let t={...T,...e};return i.f(t6,t)},"dg",0,function(e){let t={...T,...e};return i.f(tX,t)},"x0",0,function(e){let t={...T,...e};return i.f(nE,t)},"At",0,function(e){let t={...T,...e};return i.f(o7,t)},"vK",0,function(e){let t={...T,...e};return i.f(og,t)},"xg",0,function(e){let t={...T,...e};return i.f(iB,t)},"JD",0,function(e){let t={...T,...e};return i.f(or,t)},"Zc",0,function(e){let t={...T,...e};return r.t(eU,t)},"RE",0,function(e){let t={...T,...e};return r.t(eG,t)},"fA",0,function(e){let t={...T,...e};return i.f(tT,t)},"_2",0,function(e){let t={...T,...e};return i.f(tN,t)},"Lj",0,function(e){let t={...T,...e};return i.f(tx,t)},"yG",0,function(e){let t={...T,...e};return i.f(iv,t)},"a$",0,function(e){let t={...T,...e};return i.f(ij,t)},"JB",0,function(e){let t={...T,...e};return i.f(tz,t)},"Ay",0,function(e){let t={...T,...e};return i.f(iV,t)},"Om",0,function(e){let t={...T,...e};return i.f(rL,t)},"Eq",0,function(e){let t={...T,...e};return i.f(na,t)},"wR",0,function(e){let t={...T,...e};return i.f(oX,t)},"B9",0,function(e){let t={...T,...e};return i.f(oj,t)},"SG",0,function(e){let t={...T,...e};return i.f(oE,t)},"zV",0,function(e){let t={...T,...e};return r.t(oC,t)},"SN",0,function(e){let t={...T,...e};return r.t(o_,t)},"eh",0,function(e){let t={...T,...e};return r.t(oS,t)},"XE",0,function(e){let t={...T,...e};return i.f(oP,t)},"qo",0,function(e){let t={...T,...e};return i.f(oA,t)},"bo",0,function(e){let t={...T,...e};return i.f(oF,t)},"Ot",0,function(e){let t={...T,...e};return i.f(rr,t)},"TM",0,function(e){let t={...T,...e};return i.f(rt,t)},"iZ",0,function(e){let t={...T,...e};return i.f(od,t)},"kc",0,function(e){let t={...T,...e};return i.f(rD,t)},"yM",0,function(e){let t={...T,...e};return i.f(o9,t)},"js",0,function(e){let t={...T,...e};return r.t(rN,t)},"oW",0,function(e){let t={...T,...e};return i.f(tp,t)},"JM",0,function(e){let t={...T,...e};return i.f(tl,t)},"KD",0,function(e){let t={...T,...e};return i.f(ir,t)},"I$",0,function(e){let t={...T,...e};return i.f(r3,t)},"eQ",0,function(e){let t={...T,...e};return i.f(i4,t)},"Ph",0,function(e){let t={...T,...e};return i.f(oh,t)},"Y1",0,function(e){let t={...T,...e};return i.f(eL,t)},"ks",0,function(e){let t={...T,...e};return i.f(ib,t)},"Kk",0,function(e){let t={...T,...e};return i.f(iw,t)},"CT",0,function(e){let t={...T,...e};return i.f(oJ,t)},"g7",0,function(e){let t={...T,...e};return i.f(i$,t)},"cE",0,function(e){let t={...T,...e};return i.f(oO,t)},"Ei",0,function(e){let t={...T,...e};return i.f(nC,t)},"Gy",0,function(e){let t={...T,...e};return i.f(iE,t)},"zc",0,function(e){let t={...T,...e};return i.f(oU,t)},"CG",0,function(e){let t={...T,...e};return i.f(iq,t)},"X_",0,function(e){let t={...T,...e};return i.f(rx,t)},"go",0,function(e){let t={...T,...e};return i.f(r5,t)},"L0",0,function(e){let t={...T,...e};return i.f(r7,t)},"nR",0,function(e){let t={...T,...e};return r.t(td,t)},"ug",0,function(e){let t={...T,...e};return i.f(iT,t)},"gt",0,function(e){let t={...T,...e};return i.f(rw,t)},"AL",0,function(e){let t={...T,...e};return i.f(t4,t)},"JA",0,function(e){let t={...T,...e};return i.f(t9,t)},"TC",0,function(e){let t={...T,...e};return i.f(o2,t)},"P2",0,function(e){let t={...T,...e};return i.f(nN,t)},"rW",0,function(e){let t={...T,...e};return i.f(iO,t)},"fo",0,function(e){let t={...T,...e};return i.f(iP,t)},"e8",0,function(e){let t={...T,...e};return i.f(oG,t)},"S9",0,function(e){let t={...T,...e};return i.f(tQ,t)},"RJ",0,function(e){let t={...T,...e};return i.f(rB,t)},"oa",0,function(e){let t={...T,...e};return i.f(nI,t)},"Px",0,function(e){let t={...T,...e};return i.f(t2,t)},"q2",0,function(e){let t={...T,...e};return i.f(nk,t)},"iM",0,function(e){let t={...T,...e};return i.f(ii,t)},"Ww",0,function(e){let t={...T,...e};return i.f(t8,t)},"ve",0,function(e){let t={...T,...e};return i.f(ni,t)},"gy",0,function(e){let t={...T,...e};return i.f(t1,t)},"Z6",0,function(e){let t={...T,...e};return r.t(t_,t)},"MR",0,function(e){let t={...T,...e};return i.f(t5,t)},"ML",0,function(e){let t={...T,...e};return i.f(i0,t)},"Li",0,function(e){let t={...T,...e};return i.f(ej,t)},"ZE",0,function(e){let t={...T,...e};return i.f(eQ,t)},"ac",0,function(e){let t={...T,...e};return i.f(eB,t)},"Mo",0,function(e){let t={...T,...e};return i.f(eJ,t)},"Zm",0,function(e){let t={...T,...e};return i.f(eY,t)},"jo",0,function(e){let t={...T,...e};return i.f(eV,t)},"w_",0,function(e){let t={...T,...e};return r.t(iU,t)},"wV",0,function(e){let t={...T,...e};return r.t(ol,t)},"Xh",0,function(e){let t={...T,...e};return n.f(tt,t)},"HG",0,function(e){let t={...T,...e};return r.t(tt,t)},"B7",0,function(e){let t={...T,...e};return n.f(t7,t)},"Hk",0,function(e){let t={...T,...e};return r.t(t7,t)},"Ca",0,function(e){let t={...T,...e};return n.f(il,t)},"BA",0,function(e){let t={...T,...e};return r.t(il,t)},"uw",0,function(e){let t={...T,...e};return r.t(tb,t)},"Ka",0,function(e){let t={...T,...e};return r.t(tw,t)},"RI",0,function(e){let t={...T,...e};return r.t(oN,t)},"YI",0,function(e){let t={...T,...e};return n.f(ie,t)},"ym",0,function(e){let t={...T,...e};return r.t(ob,t)},"$H",0,function(e){let t={...T,...e};return n.f(oD,t)},"$h",0,function(e){let t={...T,...e};return n.f(oT,t)},"ZO",0,function(e){let t={...T,...e};return r.t(oT,t)},"TI",0,function(e){let t={...T,...e};return n.f(eW,t)},"k3",0,function(e){let t={...T,...e};return r.t(ez,t)},"Eb",0,function(e){let t={...T,...e};return r.t(nl,t)},"$G",0,function(e){let t={...T,...e};return n.f(rS,t)},"dX",0,function(e){let t={...T,...e};return r.t(rf,t)},"eg",0,function(e){let t={...T,...e};return r.t(tE,t)},"ZP",0,function(e){let t={...T,...e};return n.f(ic,t)},"lw",0,function(e){let t={...T,...e};return r.t(tA,t)},"Ta",0,function(e){let t={...T,...e};return n.f(tC,t)},"Vn",0,function(e){let t={...T,...e};return r.t(iu,t)},"$3",0,function(e){let t={...T,...e};return r.t(ic,t)},"kC",0,function(e){let t={...T,...e};return r.t(nu,t)},"AB",0,function(e){let t={...T,...e};return r.t(rc,t)},"e1",0,function(e){let t={...T,...e};return r.t(r8,t)},"V8",0,function(e){let t={...T,...e};return r.t(io,t)},"dZ",0,function(e){let t={...T,...e};return r.t(rv,t)},"Mx",0,function(e){let t={...T,...e};return r.t(oY,t)},"ZM",0,function(e){let t={...T,...e};return r.t(r$,t)},"a6",0,function(e){let t={...T,...e};return r.t(oW,t)},"Pw",0,function(e){let t={...T,...e};return r.t(iy,t)},"UU",0,function(e){let t={...T,...e};return r.t(nh,t)},"Dk",0,function(e){let t={...T,...e};return r.t(nS,t)},"cq",0,function(e){let t={...T,...e};return r.t(nF,t)},"Vc",0,function(e){let t={...T,...e};return r.t(n_,t)},"Kr",0,function(e){let t={...T,...e};return r.t(nw,t)},"uQ",0,function(e){let t={...T,...e};return r.t(iF,t)},"B0",0,function(e){let t={...T,...e};return n.f(iG,t)},"UA",0,function(e){let t={...T,...e};return r.t(iC,t)},"Hb",0,function(e){let t={...T,...e};return r.t(ai,t)},"_Z",0,function(e){let t={...T,...e};return n.f(ok,t)},"RK",0,function(e){let t={...T,...e};return r.t(ok,t)},"wZ",0,function(e){let t={...T,...e};return r.t(rm,t)},"pj",0,function(e){let t={...T,...e};return r.t(rn,t)},"PM",0,function(e){let t={...T,...e};return r.t(eZ,t)},"gZ",0,function(e){let t={...T,...e};return r.t(oV,t)},"an",0,function(e){let t={...T,...e};return n.f(id,t)},"cf",0,function(e){let t={...T,...e};return r.t(nU,t)},"yI",0,function(e){let t={...T,...e};return i.f(eH,t)},"KA",0,function(e){let t={...T,...e};return n.f(ow,t)},"F4",0,function(e){let t={...T,...e};return r.t(iz,t)},"Di",0,function(e){let t={...T,...e};return r.t(iY,t)},"Sf",0,function(e){let t={...T,...e};return r.t(ia,t)},"TO",0,function(e){let t={...T,...e};return r.t(is,t)},"m3",0,function(e){let t={...T,...e};return n.f(rT,t)},"xj",0,function(e){let t={...T,...e};return r.t(rM,t)},"qE",0,function(e){let t={...T,...e};return r.t(rO,t)},"nc",0,function(e){let t={...T,...e};return r.t(oB,t)},"Nd",0,function(e){let t={...T,...e};return n.f(oq,t)},"XM",0,function(e){let t={...T,...e};return r.t(oq,t)},"zX",0,function(e){let t={...T,...e};return r.t(oL,t)},"ys",0,function(e){let t={...T,...e};return r.t(r6,t)},"GQ",0,function(e){let t={...T,...e};return n.f(nr,t)},"Ik",0,function(e){let t={...T,...e};return r.t(nr,t)},"jY",0,function(e){let t={...T,...e};return r.t(nn,t)},"bN",0,function(e){let t={...T,...e};return n.f(no,t)},"MZ",0,function(e){let t={...T,...e};return r.t(no,t)},"a",0,function(e){let t={...T,...e};return r.t(rR,t)},"D3",0,function(e){let t={...T,...e};return r.t(oK,t)},"WV",0,function(e){let t={...T,...e};return r.t(oz,t)},"tQ",0,function(e){let t={...T,...e};return r.t(iK,t)},"$X",0,function(e){let t={...T,...e};return r.t(tI,t)},"ke",0,function(e){let t={...T,...e};return r.t(tf,t)},"Ys",0,function(e){let t={...T,...e};return r.t(ty,t)},"Ek",0,function(e){let t={...T,...e};return r.t(i8,t)},"M2",0,function(e){let t={...T,...e};return r.t(th,t)},"WF",0,function(e){let t={...T,...e};return r.t(tm,t)},"zk",0,function(e){let t={...T,...e};return r.t(iI,t)},"Zd",0,function(e){let t={...T,...e};return r.t(nb,t)},"Mq",0,function(e){let t={...T,...e};return r.t(nG,t)},"mE",0,function(e){let t={...T,...e};return r.t(an,t)},"Oy",0,function(e){let t={...T,...e};return r.t(nj,t)},"N8",0,function(e){let t={...T,...e};return r.t(i6,t)},"e3",0,function(e){let t={...T,...e};return r.t(nx,t)},"wT",0,function(e){let t={...T,...e};return r.t(nV,t)},"KY",0,function(e){let t={...T,...e};return r.t(i2,t)},"sD",0,function(e){let t={...T,...e};return r.t(nO,t)},"v0",0,function(e){let t={...T,...e};return r.t(i3,t)},"px",0,function(e){let t={...T,...e};return n.f(nW,t)},"lb",0,function(e){let t={...T,...e};return n.f(nq,t)},"Gg",0,function(e){let t={...T,...e};return r.t(nq,t)},"IF",0,function(e){let t={...T,...e};return n.f(ru,t)},"YH",0,function(e){let t={...T,...e};return n.f(rs,t)},"IV",0,function(e){let t={...T,...e};return i.f(oa,t)},"WI",0,function(e){let t={...T,...e};return i.f(om,t)},"Yf",0,function(e){let t={...T,...e};return r.t(iL,t)},"ez",0,function(e){let t={...T,...e};return i.f(ao,t)},"C9",0,function(e){let t={...T,...e};return i.f(n0,t)},"fe",0,function(e){let t={...T,...e};return i.f(oR,t)},"cV",0,function(e){let t={...T,...e};return i.f(rP,t)},"GD",0,function(e){let t={...T,...e};return i.f(nt,t)},"e2",0,function(e){let t={...T,...e};return i.f(t0,t)},"JH",0,function(e){let t={...T,...e};return i.f(rg,t)},"Xb",0,function(e){let t={...T,...e};return i.f(iJ,t)},"GU",0,function(e){let t={...T,...e};return i.f(rG,t)},"uG",0,function(e){let t={...T,...e};return i.f(o1,t)},"f7",0,function(e){let t={...T,...e};return i.f(iH,t)},"ni",0,function(e){let t={...T,...e};return i.f(eK,t)},"EI",0,function(e){let t={...T,...e};return i.f(oZ,t)},"xN",0,function(e){let t={...T,...e};return i.f(tS,t)},"CU",0,function(e){let t={...T,...e};return i.f(iM,t)},"Ng",0,function(e){let t={...T,...e};return r.t(ts,t)},"hE",0,function(e){let t={...T,...e};return r.t(re,t)},"th",0,function(e){let t={...T,...e};return n.f(i5,t)},"ep",0,function(e){let t={...T,...e};return r.t(i5,t)},"lN",0,function(e){let t={...T,...e};return i.f(rC,t)},"wl",0,function(e){let t={...T,...e};return i.f(ng,t)},"dV",0,function(e){let t={...T,...e};return i.f(r_,t)},"FY",0,function(e){let t={...T,...e};return i.f(to,t)},"Zf",0,function(e){let t={...T,...e};return i.f(ri,t)},"fj",0,function(e){let t={...T,...e};return i.f(oc,t)},"xJ",0,function(e){let t={...T,...e};return i.f(eX,t)},"ih",0,function(e){let t={...T,...e};return i.f(ix,t)},"Vd",0,function(e){let t={...T,...e};return i.f(oi,t)},"vl",0,function(e){let t={...T,...e};return i.f(o$,t)},"pt",0,function(e){let t={...T,...e};return i.f(tZ,t)},"A_",0,function(e){let t={...T,...e};return i.f(tJ,t)},"Wx",0,function(e){let t={...T,...e};return i.f(nA,t)},"AY",0,function(e){let t={...T,...e};return i.f(nX,t)},"Rm",0,function(e){let t={...T,...e};return i.f(ov,t)},"dW",0,function(e){let t={...T,...e};return i.f(os,t)},"dd",0,function(e){let t={...T,...e};return i.f(ip,t)},"fY",0,function(e){let t={...T,...e};return i.f(ex,t)},"tb",0,function(e){let t={...T,...e};return i.f(rI,t)},"PP",0,function(e){let t={...T,...e};return i.f(ta,t)},"uL",0,function(e){let t={...T,...e};return i.f(rh,t)},"Y2",0,function(e){let t={...T,...e};return i.f(nD,t)},"Rr",0,function(e){let t={...T,...e};return i.f(o4,t)},"eE",0,function(e){let t={...T,...e};return i.f(nd,t)},"WT",0,function(e){let t={...T,...e};return i.f(ry,t)},"T7",0,function(e){let t={...T,...e};return i.f(nT,t)},"uR",0,function(e){let t={...T,...e};return i.f(nL,t)},"RN",0,function(e){let t={...T,...e};return i.f(nB,t)},"k4",0,function(e){let t={...T,...e};return i.f(ot,t)},"n1",0,function(e){let t={...T,...e};return i.f(oe,t)},"FN",0,function(e){let t={...T,...e};return i.f(nZ,t)},"NP",0,function(e){let t={...T,...e};return i.f(tD,t)},"QQ",0,function(e){let t={...T,...e};return i.f(i_,t)},"lq",0,function(e){let t={...T,...e};return n.f(r2,t)},"K3",0,function(e){let t={...T,...e};return r.t(of,t)},"Gd",0,function(e){let t={...T,...e};return r.t(iX,t)},"PA",0,function(e){let t={...T,...e};return n.f(r4,t)},"ZC",0,function(e){let t={...T,...e};return r.t(iZ,t)},"b8",0,function(e){let t={...T,...e};return i.f(o8,t)},"zO",0,function(e){let t={...T,...e};return i.f(tY,t)},"Jn",0,function(e){let t={...T,...e};return i.f(iR,t)},"nA",0,function(e){let t={...T,...e};return i.f(ou,t)},"jU",0,function(e){let t={...T,...e};return r.t(rp,t)},"Rl",0,function(e){let t={...T,...e};return r.t(rl,t)},"nS",0,function(e){let t={...T,...e};return r.t(rd,t)},"Gz",0,function(e){let t={...T,...e};return i.f(ae,t)},"oU",0,function(e){let t={...T,...e};return i.f(o5,t)},"Nl",0,function(e){let t={...T,...e};return i.f(o3,t)},"fI",0,function(e){return D(tP,{...T,...e})},"KU",0,function(e){let t={...T,...e};return i.f(ox,t)},"fN",0,function(e){let t={...T,...e};return i.f(rA,t)},"wW",0,function(e){let t={...T,...e};return i.f(tg,t)},"Qe",0,function(e){let t={...T,...e};return i.f(tM,t)},"km",0,function(e){let t={...T,...e};return i.f(tG,t)},"Ze",0,function(e){let t={...T,...e};return i.f(iW,t)},"LV",0,function(e){let t={...T,...e};return i.f(tK,t)},"Im",0,function(e){let t={...T,...e};return i.f(rq,t)},"tf",0,function(e){let t={...T,...e};return i.f(ns,t)},"Jr",0,function(e){let t={...T,...e};return i.f(t3,t)},"jr",0,function(e){let t={...T,...e};return i.f(i1,t)},"wt",0,function(e){let t={...T,...e};return i.f(oM,t)},"cH",0,function(e){let t={...T,...e};return i.f(o0,t)},"JX",0,function(e){let t={...T,...e};return i.f(rF,t)},"NO",0,function(e){let t={...T,...e};return i.f(rU,t)},"jL",0,function(e){let t={...T,...e};return i.f(oI,t)},"ME",0,function(e){let t={...T,...e};return i.f(oy,t)},"fc",0,function(e){let t={...T,...e};return i.f(tu,t)},"XU",0,function(e){let t={...T,...e};return i.f(eq,t)},"ud",0,function(e){let t={...T,...e};return i.f(iD,t)},"Vv",0,function(e){let t={...T,...e};return i.f(tO,t)},"ly",0,function(e){let t={...T,...e};return i.f(tq,t)},"nF",0,function(e){let t={...T,...e};return i.f(tH,t)},"j3",0,function(e){let t={...T,...e};return i.f(nc,t)},"hu",0,function(e){let t={...T,...e};return i.f(tL,t)},"al",0,function(e){let t={...T,...e};return i.f(tU,t)},"Cm",0,function(e){let t={...T,...e};return i.f(tR,t)},"Ds",0,function(e){let t={...T,...e};return i.f(oH,t)},"MM",0,function(e){let t={...T,...e};return i.f(ig,t)},"wX",0,function(e){let t={...T,...e};return i.f(nP,t)},"yH",0,function(e){let t={...T,...e};return i.f(iN,t)},"Dt",0,function(e){let t={...T,...e};return i.f(iA,t)},"aZ",0,function(e){let t={...T,...e};return i.f(nz,t)},"z0",0,function(e){let t={...T,...e};return i.f(ra,t)},"rf",0,function(e){let t={...T,...e};return i.f(ro,t)},"_u",0,function(e){let t={...T,...e};return i.f(tV,t)},"np",0,function(e){let t={...T,...e};return i.f(tW,t)},"_4",0,function(e){let t={...T,...e};return i.f(tj,t)},"xV",0,function(e){let t={...T,...e};return i.f(tB,t)},"kv",0,function(e){let t={...T,...e};return i.f(rk,t)},"Qo",0,function(e){let t={...T,...e};return i.f(i9,t)},"hd",0,function(e){let t={...T,...e};return i.f(i7,t)},"nl",0,function(e){let t={...T,...e};return i.f(ne,t)},"Zg",0,function(e){let t={...T,...e};return i.f(tv,t)},"Nn",0,function(e){let t={...T,...e};return i.f(t$,t)},"U1",0,function(e){let t={...T,...e};return i.f(nf,t)},"po",0,function(e){let t={...T,...e};return i.f(nm,t)},"bO",0,function(e){let t={...T,...e};return i.f(tk,t)},"NK",0,function(e){let t={...T,...e};return i.f(nM,t)},"JV",0,function(e){let t={...T,...e};return i.f(n1,t)},"P0",0,function(e){return D(at,{...T,...e})},"i2",0,function(e){let t={...T,...e};return r.t(n$,t)},"k",0,function(e){let t={...T,...e};return r.t(nv,t)},"SR",0,function(e){let t={...T,...e};return r.t(o6,t)},"Jo",0,function(e){let t={...T,...e};return i.f(rE,t)},"PQ",0,function(e){let t={...T,...e};return r.t(n6,t)},"H9",0,function(e){let t={...T,...e};return r.t(n8,t)},"SL",0,function(e){let t={...T,...e};return r.t(n5,t)},"tF",0,function(e){let t={...T,...e};return i.f(n4,t)},"Ms",0,function(e){let t={...T,...e};return i.f(nJ,t)},"Pi",0,function(e){let t={...T,...e};return i.f(nQ,t)},"Xy",0,function(e){let t={...T,...e};return i.f(n7,t)},"Z8",0,function(e){let t={...T,...e};return i.f(n9,t)},"Xo",0,function(e){let t={...T,...e};return r.t(on,t)},"bQ",0,function(e){let t={...T,...e};return r.t(tc,t)},"PK",0,function(e){let t={...T,...e};return r.t(nH,t)},"jn",0,function(e){let t={...T,...e};return r.t(nY,t)},"Op",0,function(e){let t={...T,...e};return r.t(n2,t)},"vI",0,function(e){let t={...T,...e};return r.t(nK,t)},"t$",0,function(e){let t={...T,...e};return r.t(oo,t)},"gS",0,function(e){let t={...T,...e};return r.t(n3,t)}],727961)},976154,e=>{"use strict";var t,i,r,n,o,a,s,u,c,d,l,p,f,m,h,I,y,$,g,v,k,b,w,D,T,S,_,F,C,E,A,P,N,O,R,M,x,G,U,L,q,B,V,j,W,z,K,Q,Y,J,H,X,Z,ee,et,ei,er,en,eo,ea,es,eu,ec,ed,el,ep,ef,em,eh,eI,ey,e$,eg,ev,ek,eb,ew,eD,eT,eS,e_,eF,eC,eE,eA,eP,eN,eO,eR,eM,ex,eG,eU,eL,eq,eB,eV,ej,eW,ez,eK,eQ,eY,eJ,eH,eX,eZ,e0=((t={}).Abuse="abuse",t.AbuseAdmin="abuse_admin",t.AbuseAutomatedReview="abuse_automated_review",t.AbuseReportLimitExceeded="abuse_report_limit_exceeded",t.ChildSafety="child_safety",t.DeceptiveOrMisleading="deceptive_or_misleading",t.DmcaRequest="dmca_request",t.Explicit="explicit",t.Harassment="harassment",t.HateSpeech="hate_speech",t.Inappropriate="inappropriate",t.Interference="interference",t.IpInfringement="ip_infringement",t.Other="other",t.ScimDeprovisioned="scim_deprovisioned",t.Spam="spam",t.UnauthorizedSharing="unauthorized_sharing",t.Violence="violence",t.WorkspaceConsolidation="workspace_consolidation",t),e1=((i={}).Approved="approved",i.Denied="denied",i),e2=((r={}).Doc="doc",r.File="file",r.Folder="folder",r),e8=((n={}).File="file",n.Folder="folder",n.Group="group",n),e6=((o={}).ContentCenter="content_center",o.TemplateMenu="template_menu",o),e5=((a={}).All="all",a.Allowlist="allowlist",a.None="none",a.Safelist="safelist",a),e3=((s={}).Apple="APPLE",s.Google="GOOGLE",s.Password="PASSWORD",s.Sso="SSO",s),e4=((u={}).All="all",u.Mine="mine",u),e9=((c={}).Active="active",c.Failing="failing",c.Paused="paused",c),e7=((d={}).AppStore="app_store",d.PlayStore="play_store",d.Stripe="stripe",d),te=((l={}).Lockup="lockup",l.Logomark="logomark",l.Wordmark="wordmark",l),tt=((p={}).Colors="colors",p.Guardrails="guardrails",p.Imagery="imagery",p.Logos="logos",p.Terminology="terminology",p.ToneAndVoice="toneAndVoice",p.Typography="typography",p),ti=((f={}).Code="code",f.Image="image",f.Responsive="responsive",f),tr=((m={}).ChargeAutomatically="charge_automatically",m.SendInvoice="send_invoice",m),tn=((h={}).Closed="closed",h.Open="open",h),to=((I={}).AdminDefault="admin_default",I.AdminLock="admin_lock",I.ChangedContract="changed_contract",I.DestructiveTool="destructive_tool",I.InvalidContract="invalid_contract",I.Member="member",I.SystemDefault="system_default",I.WorkspaceSwitch="workspace_switch",I),ta=((y={}).AdminLock="admin_lock",y),ts=(($={}).AlwaysAllow="always_allow",$.AskFirst="ask_first",$.Disabled="disabled",$),tu=((g={}).Section="section",g.Tool="tool",g),tc=((v={}).Interactive="interactive",v.ReadOnly="read_only",v),td=((k={}).Source="source",k.Target="target",k),tl=((b={}).Card="card",b.CardLayout="card_layout",b.FromTemplateCard="from_template_card",b.Image="image",b.ImageEditAnimate="image_edit_animate",b.ImageEditMaskless="image_edit_maskless",b.ImageEditRemoveBackground="image_edit_remove_background",b.ImageEditUpscale="image_edit_upscale",b.ImageEditVectorize="image_edit_vectorize",b),tp=((w={}).ChangeRecommended="changeRecommended",w.Degraded="degraded",w.Failed="failed",w.Ok="ok",w.Unknown="unknown",w),tf=((D={}).Deck="deck",D.Document="document",D.Graphic="graphic",D.Social="social",D.Webpage="webpage",D),tm=((T={}).CreatedTime="createdTime",T.EditedTime="editedTime",T.Favorited="favorited",T.LastEdited="lastEdited",T.LastViewed="lastViewed",T.Title="title",T.UpdatedTime="updatedTime",T),th=((S={}).AgentSandbox="agent_sandbox",S.AiGenerated="ai_generated",S.ApiAiGenerated="api_ai_generated",S.Blank="blank",S.DuplicateDoc="duplicate_doc",S.DuplicateFile="duplicate_file",S.DuplicateInspiration="duplicate_inspiration",S.DuplicateTemplate="duplicate_template",S.GammaGenerated="gamma_generated",S.ImportDocx="import_docx",S.ImportGoogleDoc="import_google_doc",S.ImportGoogleSlides="import_google_slides",S.ImportPdf="import_pdf",S.ImportPptx="import_pptx",S.ImportWebpage="import_webpage",S.SitesAddPage="sites_add_page",S.SitesCopyToSite="sites_copy_to_site",S.SitesDuplicatePage="sites_duplicate_page",S.SlashNew="slash_new",S),tI=((_={}).AddARecord="add_a_record",_.AddCnameRecordSubdomain="add_cname_record_subdomain",_.AddCnameRecordWww="add_cname_record_www",_.CheckDnsCloudflare="check_dns_cloudflare",_.ContactGammaSupport="contact_gamma_support",_.EditCnameRecordSubdomain="edit_cname_record_subdomain",_.EditCnameRecordWww="edit_cname_record_www",_.EditWwwCnameRecord="edit_www_cname_record",_.RemoveARecord="remove_a_record",_.RemoveAaaaRecord="remove_aaaa_record",_.SslModeFullCloudflare="ssl_mode_full_cloudflare",_),ty=((F={}).Automatic="automatic",F.Manual="manual",F.Purchase="purchase",F),t$=((C={}).Failed="failed",C.Pending="pending",C.Verified="verified",C),tg=((E={}).Bad="bad",E.Good="good",E),tv=((A={}).Banner="banner",A.FeedbackForm="feedback_form",A),tk=((P={}).Aurora="aurora",P.Html="html",P.Prosemirror="prosemirror",P),tb=((N={}).CreatedTime="createdTime",N.EditedTime="editedTime",N.Favorited="favorited",N.LastEdited="lastEdited",N.LastViewed="lastViewed",N.Title="title",N.UpdatedTime="updatedTime",N),tw=((O={}).Classic="classic",O.Gamma5="gamma5",O),tD=((R={}).Brand="brand",R.File="file",R.Media="media",R),tT=((M={}).Deactivated="deactivated",M.Removed="removed",M),tS=((x={}).Otf="otf",x.Ttf="ttf",x),t_=((G={}).Name="name",G.UpdatedTime="updatedTime",G),tF=((U={}).Day="day",U.Month="month",U.Week="week",U.Year="year",U),tC=((L={}).Controller="controller",L.Processor="processor",L),tE=((q={}).Agent="agent",q.Api="api",q.FromTemplateApi="from_template_api",q.Generate="generate",q.GenerateV3="generate_v3",q.ImportGoogleDoc="import_google_doc",q.ImportGoogleSlides="import_google_slides",q.ImportPdf="import_pdf",q.ImportWebpage="import_webpage",q.PasteText="paste_text",q.Remix="remix",q.RemixTemplate="remix_template",q.Studio="studio",q.UploadPpt="upload_ppt",q.UploadPptV2="upload_ppt_v2",q.UploadWordFile="upload_word_file",q),tA=((B={}).Manager="manager",B.Member="member",B),tP=((V={}).Name="name",V),tN=((j={}).Admin="admin",j.Scim="scim",j.User="user",j),tO=((W={}).Linkedin="linkedin",W),tR=((z={}).Add="add",z.Copy="copy",z.Move="move",z.Remove="remove",z.Replace="replace",z.Test="test",z),tM=((K={}).Connected="connected",K.Disconnected="disconnected",K.ProviderError="provider_error",K.TokenExpired="token_expired",K),tx=((Q={}).Popup="popup",Q.Redirect="redirect",Q),tG=((Y={}).AirtableMcp="airtable_mcp",Y.AmplitudeMcp="amplitude_mcp",Y.AsanaMcp="asana_mcp",Y.AtlassianMcp="atlassian_mcp",Y.Aws="aws",Y.BlinkfireMcp="blinkfire_mcp",Y.BoxMcp="box_mcp",Y.ClayMcp="clay_mcp",Y.ClickupMcp="clickup_mcp",Y.DropboxMcp="dropbox_mcp",Y.EgnyteMcp="egnyte_mcp",Y.FathomMcp="fathom_mcp",Y.FigmaMcp="figma_mcp",Y.FirefliesMcp="fireflies_mcp",Y.FloraMcp="flora_mcp",Y.FrontifyMcp="frontify_mcp",Y.GongMcp="gong_mcp",Y.GoogleWorkspaceMcp="google_workspace_mcp",Y.GranolaMcp="granola_mcp",Y.HexMcp="hex_mcp",Y.HighspotMcp="highspot_mcp",Y.HubspotMcp="hubspot_mcp",Y.IntercomMcp="intercom_mcp",Y.LinearMcp="linear_mcp",Y.Microsoft_365="microsoft_365",Y.MicrosoftFabric="microsoft_fabric",Y.MondayMcp="monday_mcp",Y.NotionMcp="notion_mcp",Y.OrangeLogicMcp="orange_logic_mcp",Y.ProductnowMcp="productnow_mcp",Y.QuotientMcp="quotient_mcp",Y.ReadAiMcp="read_ai_mcp",Y.ResponsiveMcp="responsive_mcp",Y.SalesforceHeadless_360Mcp="salesforce_headless_360_mcp",Y.SalesforceMcp="salesforce_mcp",Y.SentryMcp="sentry_mcp",Y.SlackMcp="slack_mcp",Y.StackoneMcp="stackone_mcp",Y.StripeMcp="stripe_mcp",Y.TownMcp="town_mcp",Y.UserevidenceMcp="userevidence_mcp",Y.ZapierMcp="zapier_mcp",Y),tU=((J={}).Embed="embed",J.Image="image",J.Video="video",J),tL=((H={}).External="external",H.Internal="internal",H),tq=((X={}).User="user",X.UserWorkspace="user_workspace",X),tB=((Z={}).ClaimedReward="claimed_reward",Z.DeclinedOffer="declined_offer",Z.Dismissed="dismissed",Z.Eligible="eligible",Z.Engaged="engaged",Z.Expired="expired",Z.GrantedReward="granted_reward",Z.GrantedRewardSeen="granted_reward_seen",Z.Ineligible="ineligible",Z.QualifiedForReward="qualified_for_reward",Z.Seen="seen",Z),tV=((ee={}).CustomScheme="CUSTOM_SCHEME",ee.Loopback="LOOPBACK",ee.Web="WEB",ee),tj=((et={}).GammaRead="GAMMA_READ",et.Generate="GENERATE",et),tW=((ei={}).McpServer="MCP_SERVER",ei.Other="OTHER",ei.PublicApi="PUBLIC_API",ei),tz=((er={}).Size_1="size_1",er.Size_2_10="size_2_10",er.Size_11_50="size_11_50",er.Size_51_500="size_51_500",er.Size_501_5000="size_501_5000",er.Size_5001Plus="size_5001_plus",er),tK=((en={}).CreatedBy="createdBy",en.EditedTime="editedTime",en),tQ=((eo={}).Comment="comment",eo.Edit="edit",eo.Manage="manage",eo.View="view",eo),tY=((ea={}).AddOn="add_on",ea.SubscriptionPlan="subscription_plan",ea),tJ=((es={}).SalesAssisted="sales_assisted",es.SelfServe="self_serve",es),tH=((eu={}).AddPassword="add_password",eu.Reset="reset",eu.Signin="signin",eu.Signup="signup",eu),tX=((ec={}).Credits="credits",ec),tZ=((ed={}).Direct="direct",ed.Doc="doc",ed.Folder="folder",ed.Owner="owner",ed.Theme="theme",ed),t0=((el={}).Dashboard="dashboard",el.Doc="doc",el.Theme="theme",el),t1=((ep={}).Animation="animation",ep.Image="image",ep.Video="video",ep),t2=((ef={}).AiAnimation="aiAnimation",ef.AiImage="aiImage",ef.AiInfographic="aiInfographic",ef.Imagine="imagine",ef.StudioMode="studioMode",ef),t8=((em={}).Generated="generated",em.Uploaded="uploaded",em),t6=((eh={}).All="all",eh.CreatedByYou="createdByYou",eh.Favorites="favorites",eh),t5=((eI={}).User="user",eI.Workspace="workspace",eI),t3=((ey={}).CreatedTime="createdTime",ey),t4=((e$={}).Doc="doc",e$.Folder="folder",e$.Group="group",e$.User="user",e$),t9=((eg={}).AddPassword="add_password",eg.Reset="reset",eg.Setup="setup",eg),t7=((ev={}).AiCreator="ai_creator",ev.AiMaven="ai_maven",ev.AiStoryteller="ai_storyteller",ev.AiTrailblazer="ai_trailblazer",ev),ie=((ek={}).Edit="edit",ek.View="view",ek),it=((eb={}).Asc="asc",eb.Desc="desc",eb),ii=((ew={}).Failed="failed",ew.Processing="processing",ew.Ready="ready",ew),ir=((eD={}).Docx="docx",eD.Image="image",eD.Pdf="pdf",eD.Pptx="pptx",eD.Webpage="webpage",eD),io=((eT={}).Group="group",eT.User="user",eT.Workspace="workspace",eT),ia=((eS={}).Active="active",eS.ActivePendingInvoicePayment="active_pending_invoice_payment",eS.ActiveProcessingPayment="active_processing_payment",eS.Canceled="canceled",eS.Incomplete="incomplete",eS.IncompleteExpired="incomplete_expired",eS.PastDue="past_due",eS.PastDueProcessing="past_due_processing",eS.Paused="paused",eS.Trialing="trialing",eS.Unpaid="unpaid",eS.UnpaidPartial="unpaid_partial",eS),is=((e_={}).Errored="ERRORED",e_.Failed="FAILED",e_.Pending="PENDING",e_.Started="STARTED",e_.Successful="SUCCESSFUL",e_.Superseded="SUPERSEDED",e_),iu=((eF={}).Downgrade="downgrade",eF),ic=((eC={}).Card="card",eC.Comment="comment",eC.Decoration="decoration",eC),id=((eE={}).Mentions="mentions",eE.Offers="offers",eE),il=((eA={}).Connected="connected",eA.Disconnected="disconnected",eA.NeedsReauth="needs_reauth",eA.PendingInstall="pending_install",eA),ip=((eP={}).Off="off",eP.WorkspaceMembers="workspace_members",eP),im=((eN={}).NewThread="new_thread",eN.TakeOver="take_over",eN.TakeOverMentionsOnly="take_over_mentions_only",eN),ih=((eO={}).ApprovalDenied="approval_denied",eO.ApprovalPending="approval_pending",eO.AuthorizationRequired="authorization_required",eO.Installed="installed",eO),iI=((eR={}).Failed="failed",eR.Skipped="skipped",eR.Synced="synced",eR),iy=((eM={}).StandardTemplate="standard_template",eM.WorkspaceTemplate="workspace_template",eM),i$=((ex={}).PasswordProtected="password_protected",ex.Private="private",ex.Public="public",ex.SpecificPeople="specific_people",ex.Workspace="workspace",ex),ig=((eG={}).CannotCreate="cannot_create",eG.Enabled="enabled",eG),iv=((eU={}).CreatedBy="createdBy",eU.EditedTime="editedTime",eU.Title="title",eU),ik=((eL={}).AdminsOnly="admins_only",eL.Everyone="everyone",eL.Nobody="nobody",eL),ib=((eq={}).Completed="completed",eq.Failed="failed",eq.Queued="queued",eq.Running="running",eq),iw=((eB={}).AdminsOnly="admins_only",eB.Everyone="everyone",eB),iD=((eV={}).CreatedTime="createdTime",eV.DisplayName="displayName",eV),iT=((ej={}).AdminsOnly="admins_only",ej.Everyone="everyone",ej),iS=((eW={}).CreatedTime="createdTime",eW.DisplayName="displayName",eW.Role="role",eW),i_=((ez={}).Admin="admin",ez.Member="member",ez),iF=((eK={}).AlwaysAdd="always_add",eK.DirectoryGroup="directory_group",eK.Manual="manual",eK),iC=((eQ={}).CannotIndex="cannot_index",eQ.Enabled="enabled",eQ),iE=((eY={}).AdminsOnly="admins_only",eY.Everyone="everyone",eY),iA=((eJ={}).AdminsOnly="admins_only",eJ.Everyone="everyone",eJ),iP=((eH={}).CannotPublish="cannot_publish",eH.Enabled="enabled",eH),iN=((eX={}).AdminsOnly="admins_only",eX.Everyone="everyone",eX),iO=((eZ={}).AdminsOnly="admins_only",eZ.Everyone="everyone",eZ);e.s(["J",()=>e0,"Z1",()=>e1,"K9",()=>e2,"b6",()=>e8,"$l",()=>e6,"Xt",()=>e5,"zP",()=>e3,"PG",()=>e4,"qz",()=>e9,"mQ",()=>e7,"lK",()=>te,"GC",()=>tt,"kr",()=>ti,"w$",()=>tr,"s1",()=>tn,"H0",()=>to,"Oa",()=>ta,"eB",()=>ts,"vO",()=>tu,"d3",()=>tc,"uK",()=>td,"Rb",()=>tl,"jq",()=>tp,"AT",()=>tf,"F4",()=>tm,"Wg",()=>th,"PQ",()=>tI,"yS",()=>ty,"B$",()=>t$,"Ew",()=>tg,"ob",()=>tv,"xF",()=>tk,"TR",()=>tb,"Yk",()=>tw,"SN",()=>tD,"Uh",()=>tT,"dP",()=>tS,"JZ",()=>t_,"nJ",()=>tF,"VE",()=>tC,"ee",()=>tE,"rH",()=>tA,"u5",()=>tP,"Ou",()=>tN,"FY",()=>tO,"CG",()=>tR,"eh",()=>tM,"MY",()=>tx,"vp",()=>tG,"nR",()=>tU,"Gh",()=>tL,"ju",()=>tq,"T7",()=>tB,"eR",()=>tV,"NM",()=>tj,"Hl",()=>tW,"oO",()=>tz,"_Q",()=>tK,"LF",()=>tQ,"zV",()=>tY,"Jz",()=>tJ,"Ef",()=>tH,"uX",()=>tX,"v",()=>tZ,"or",()=>t0,"y9",()=>t1,"BO",()=>t2,"_H",()=>t8,"zh",()=>t6,"Nq",()=>t5,"bQ",()=>t3,"B8",()=>t4,"ky",()=>t9,"eA",()=>t7,"Vs",()=>ie,"p1",()=>it,"jt",()=>ii,"_I",()=>ir,"cN",()=>io,"w",()=>ia,"i0",()=>is,"$p",()=>iu,"eC",()=>ic,"b$",()=>id,"YD",()=>il,"iZ",()=>ip,"KZ",()=>im,"EL",()=>ih,"Gy",()=>iI,"dl",()=>iy,"dv",()=>i$,"vY",()=>ig,"am",()=>iv,"SO",()=>ik,"DA",()=>ib,"_2",()=>iw,"GN",()=>iD,"V1",()=>iT,"SL",()=>iS,"sk",()=>i_,"LS",()=>iC,"O0",()=>iE,"vx",()=>iA,"Rs",()=>iP,"d4",()=>iF,"Or",()=>iN,"EX",()=>iO])}]);

//# debugId=00a36531-9577-cd60-b6fb-0a302dc9885f