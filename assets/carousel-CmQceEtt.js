import{Bt as e,Ft as t,J as n,Lt as r,Rt as i,Sn as a,U as o,Ut as s,W as c,Xt as l,Y as u,an as d,dn as f,en as p,et as m,ft as h,g,gt as _,ht as v,nn as y,pt as b,rn as x,tn as S,tt as C,vt as w,wt as T,zt as E}from"./index-CmGq7GOC.js";import{n as D,r as O,t as k}from"./chevronup-BEyythO9.js";var A=u.extend({name:`carousel`,style:`
    .p-carousel {
        display: flex;
        flex-direction: column;
    }

    .p-carousel-content-container {
        display: flex;
        flex-direction: column;
        overflow: auto;
    }

    .p-carousel-content {
        display: flex;
        flex-direction: row;
        gap: dt('carousel.content.gap');
    }

    .p-carousel-content:dir(rtl) {
        flex-direction: row-reverse;
    }

    .p-carousel-viewport {
        overflow: hidden;
        width: 100%;
    }

    .p-carousel-item-list {
        display: flex;
        flex-direction: row;
    }

    .p-carousel-item-list:dir(rtl) {
        flex-direction: row-reverse;
    }

    .p-carousel-prev-button,
    .p-carousel-next-button {
        align-self: center;
        flex-shrink: 0;
    }

    .p-carousel-indicator-list {
        display: flex;
        flex-direction: row;
        justify-content: center;
        flex-wrap: wrap;
        padding: dt('carousel.indicator.list.padding');
        gap: dt('carousel.indicator.list.gap');
        margin: 0;
        list-style: none;
    }

    .p-carousel-indicator-button {
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('carousel.indicator.background');
        width: dt('carousel.indicator.width');
        height: dt('carousel.indicator.height');
        border: 0 none;
        transition:
            background dt('carousel.transition.duration'),
            color dt('carousel.transition.duration'),
            outline-color dt('carousel.transition.duration'),
            box-shadow dt('carousel.transition.duration');
        outline-color: transparent;
        border-radius: dt('carousel.indicator.border.radius');
        padding: 0;
        margin: 0;
        user-select: none;
        cursor: pointer;
    }

    .p-carousel-indicator-button:focus-visible {
        box-shadow: dt('carousel.indicator.focus.ring.shadow');
        outline: dt('carousel.indicator.focus.ring.width') dt('carousel.indicator.focus.ring.style') dt('carousel.indicator.focus.ring.color');
        outline-offset: dt('carousel.indicator.focus.ring.offset');
    }

    .p-carousel-indicator-button:hover {
        background: dt('carousel.indicator.hover.background');
    }

    .p-carousel-indicator-active .p-carousel-indicator-button {
        background: dt('carousel.indicator.active.background');
    }

    .p-carousel-vertical .p-carousel-content {
        flex-direction: column;
    }

    .p-carousel-vertical .p-carousel-item-list {
        flex-direction: column;
        height: 100%;
    }

    .p-items-hidden .p-carousel-item {
        visibility: hidden;
    }

    .p-items-hidden .p-carousel-item.p-carousel-item-active {
        visibility: visible;
    }
`,classes:{root:function(e){var t=e.instance;return[`p-carousel p-component`,{"p-carousel-vertical":t.isVertical(),"p-carousel-horizontal":!t.isVertical()}]},header:`p-carousel-header`,contentContainer:`p-carousel-content-container`,content:`p-carousel-content`,pcPrevButton:function(e){return[`p-carousel-prev-button`,{"p-disabled":e.instance.backwardIsDisabled}]},viewport:`p-carousel-viewport`,itemList:`p-carousel-item-list`,itemClone:function(e){var t=e.index,n=e.value,r=e.totalShiftedItems,i=e.d_numVisible;return[`p-carousel-item p-carousel-item-clone`,{"p-carousel-item-active":r*-1===n.length+i,"p-carousel-item-start":t===0,"p-carousel-item-end":n.slice(-1*i).length-1===t}]},item:function(e){var t=e.instance,n=e.index;return[`p-carousel-item`,{"p-carousel-item-active":t.firstIndex()<=n&&t.lastIndex()>=n,"p-carousel-item-start":t.firstIndex()===n,"p-carousel-item-end":t.lastIndex()===n}]},pcNextButton:function(e){return[`p-carousel-next-button`,{"p-disabled":e.instance.forwardIsDisabled}]},indicatorList:`p-carousel-indicator-list`,indicator:function(e){var t=e.instance,n=e.index;return[`p-carousel-indicator`,{"p-carousel-indicator-active":t.d_page===n}]},indicatorButton:`p-carousel-indicator-button`,footer:`p-carousel-footer`}}),j={name:`BaseCarousel`,extends:n,props:{value:null,page:{type:Number,default:0},numVisible:{type:Number,default:1},numScroll:{type:Number,default:1},responsiveOptions:Array,orientation:{type:String,default:`horizontal`},verticalViewPortHeight:{type:String,default:`300px`},contentClass:String,containerClass:String,indicatorsContentClass:String,circular:{type:Boolean,default:!1},autoplayInterval:{type:Number,default:0},showNavigators:{type:Boolean,default:!0},showIndicators:{type:Boolean,default:!0},prevButtonProps:{type:Object,default:function(){return{severity:`secondary`,text:!0,rounded:!0}}},nextButtonProps:{type:Object,default:function(){return{severity:`secondary`,text:!0,rounded:!0}}}},style:A,provide:function(){return{$pcCarousel:this,$parentInstance:this}}};function M(e){return I(e)||F(e)||P(e)||N()}function N(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function P(e,t){if(e){if(typeof e==`string`)return L(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?L(e,t):void 0}}function F(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function I(e){if(Array.isArray(e))return L(e)}function L(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}var R={name:`Carousel`,extends:j,inheritAttrs:!1,emits:[`update:page`],isRemainingItemsAdded:!1,data:function(){return{remainingItems:0,d_numVisible:this.numVisible,d_numScroll:this.numScroll,d_oldNumScroll:0,d_oldNumVisible:0,d_oldValue:null,d_page:this.page,totalShiftedItems:this.page*this.numScroll*-1,allowAutoplay:!!this.autoplayInterval,d_circular:this.circular||this.allowAutoplay,swipeThreshold:20}},watch:{page:function(e){e>this.d_page?this.navForward({},e):e<this.d_page&&this.navBackward({},e),this.d_page=e},circular:function(e){this.d_circular=e},numVisible:function(e,t){this.d_numVisible=e,this.d_oldNumVisible=t},numScroll:function(e,t){this.d_oldNumScroll=t,this.d_numScroll=e},value:function(e){this.d_oldValue=e}},mounted:function(){var e=!1;if(this.createStyle(),this.calculatePosition(),this.responsiveOptions&&this.bindDocumentListeners(),this.isCircular()){var t=this.totalShiftedItems;this.d_page===0?t=-1*this.d_numVisible:t===0&&(t=-1*this.value.length,this.remainingItems>0&&(this.isRemainingItemsAdded=!0)),t!==this.totalShiftedItems&&(this.totalShiftedItems=t,e=!0)}!e&&this.isAutoplay()&&this.startAutoplay()},updated:function(){if(!this.empty){var e=this.isCircular(),t=!1,n=this.totalShiftedItems;if(this.autoplayInterval&&this.stopAutoplay(),this.d_oldNumScroll!==this.d_numScroll||this.d_oldNumVisible!==this.d_numVisible||this.d_oldValue.length!==this.value.length){this.remainingItems=(this.value.length-this.d_numVisible)%this.d_numScroll;var r=this.d_page;this.totalIndicators!==0&&r>=this.totalIndicators&&(r=this.totalIndicators-1,this.$emit(`update:page`,r),this.d_page=r,t=!0),n=r*this.d_numScroll*-1,e&&(n-=this.d_numVisible),r===this.totalIndicators-1&&this.remainingItems>0?(n+=-1*this.remainingItems+this.d_numScroll,this.isRemainingItemsAdded=!0):this.isRemainingItemsAdded=!1,n!==this.totalShiftedItems&&(this.totalShiftedItems=n,t=!0),this.d_oldNumScroll=this.d_numScroll,this.d_oldNumVisible=this.d_numVisible,this.d_oldValue=this.value,this.$refs.itemsContainer.style.transform=this.isVertical()?`translate3d(0, ${n*(100/this.d_numVisible)}%, 0)`:`translate3d(${n*(100/this.d_numVisible)}%, 0, 0)`}e&&(this.d_page===0?n=-1*this.d_numVisible:n===0&&(n=-1*this.value.length,this.remainingItems>0&&(this.isRemainingItemsAdded=!0)),n!==this.totalShiftedItems&&(this.totalShiftedItems=n,t=!0)),!t&&this.isAutoplay()&&this.startAutoplay()}},beforeUnmount:function(){this.responsiveOptions&&this.unbindDocumentListeners(),this.autoplayInterval&&this.stopAutoplay()},methods:{getIndicatorPTOptions:function(e,t){return this.ptm(e,{context:{highlighted:t===this.d_page}})},getItemPTOptions:function(e,t){return this.ptm(e,{context:{index:t,active:this.firstIndex()<=t&&this.lastIndex()>=t,start:this.firstIndex()===t,end:this.lastIndex()===t}})},step:function(e,t){var n=this.totalShiftedItems,r=this.isCircular();if(t!=null)n=this.d_numScroll*t*-1,r&&(n-=this.d_numVisible),this.isRemainingItemsAdded=!1;else{n+=this.d_numScroll*e,this.isRemainingItemsAdded&&=(n+=this.remainingItems-this.d_numScroll*e,!1);var i=r?n+this.d_numVisible:n;t=Math.abs(Math.floor(i/this.d_numScroll))}r&&this.d_page===this.totalIndicators-1&&e===-1?(n=-1*(this.value.length+this.d_numVisible),t=0):r&&this.d_page===0&&e===1?(n=0,t=this.totalIndicators-1):t===this.totalIndicators-1&&this.remainingItems>0&&(n+=this.remainingItems*-1-this.d_numScroll*e,this.isRemainingItemsAdded=!0),this.$refs.itemsContainer&&(!this.isUnstyled&&h(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transform=this.isVertical()?`translate3d(0, ${n*(100/this.d_numVisible)}%, 0)`:`translate3d(${n*(100/this.d_numVisible)}%, 0, 0)`,this.$refs.itemsContainer.style.transition=`transform 500ms ease 0s`),this.totalShiftedItems=n,this.$emit(`update:page`,t),this.d_page=t},calculatePosition:function(){if(this.$refs.itemsContainer&&this.responsiveOptions){for(var e=window.innerWidth,t={numVisible:this.numVisible,numScroll:this.numScroll},n=0;n<this.responsiveOptions.length;n++){var r=this.responsiveOptions[n];parseInt(r.breakpoint,10)>=e&&(t=r)}if(this.d_numScroll!==t.numScroll){var i=this.d_page;i=parseInt(i*this.d_numScroll/t.numScroll),this.totalShiftedItems=t.numScroll*i*-1,this.isCircular()&&(this.totalShiftedItems-=t.numVisible),this.d_numScroll=t.numScroll,this.$emit(`update:page`,i),this.d_page=i}this.d_numVisible!==t.numVisible&&(this.d_numVisible=t.numVisible)}},navBackward:function(e,t){(this.d_circular||this.d_page!==0)&&this.step(1,t),this.allowAutoplay=!1,e.cancelable&&e.preventDefault()},navForward:function(e,t){(this.d_circular||this.d_page<this.totalIndicators-1)&&this.step(-1,t),this.allowAutoplay=!1,e.cancelable&&e.preventDefault()},onIndicatorClick:function(e,t){var n=this.d_page;t>n?this.navForward(e,t):t<n&&this.navBackward(e,t)},onTransitionEnd:function(){this.$refs.itemsContainer&&(!this.isUnstyled&&v(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transition=``,(this.d_page===0||this.d_page===this.totalIndicators-1)&&this.isCircular()&&(this.$refs.itemsContainer.style.transform=this.isVertical()?`translate3d(0, ${this.totalShiftedItems*(100/this.d_numVisible)}%, 0)`:`translate3d(${this.totalShiftedItems*(100/this.d_numVisible)}%, 0, 0)`))},onTouchStart:function(e){var t=e.changedTouches[0];this.startPos={x:t.pageX,y:t.pageY}},onTouchMove:function(e){var t=e.changedTouches[0],n=this.isVertical()?t.pageY-this.startPos.y:t.pageX-this.startPos.x;Math.abs(n)>this.swipeThreshold&&e.cancelable&&e.preventDefault()},onTouchEnd:function(e){var t=e.changedTouches[0];this.isVertical()?this.changePageOnTouch(e,t.pageY-this.startPos.y):this.changePageOnTouch(e,t.pageX-this.startPos.x)},changePageOnTouch:function(e,t){Math.abs(t)>this.swipeThreshold&&(t<0?this.navForward(e):this.navBackward(e))},onIndicatorKeydown:function(e){switch(e.code){case`ArrowRight`:this.onRightKey();break;case`ArrowLeft`:this.onLeftKey();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`ArrowUp`:case`ArrowDown`:case`PageUp`:case`PageDown`:e.preventDefault();break;case`Tab`:this.onTabKey()}},onRightKey:function(){var e=M(_(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)),t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,t+1===e.length?e.length-1:t+1)},onLeftKey:function(){var e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,e-1<=0?0:e-1)},onHomeKey:function(){var e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,0)},onEndKey:function(){var e=M(_(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)),t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,e.length-1)},onTabKey:function(){var e=M(_(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)),t=e.findIndex(function(e){return b(e,`data-p-active`)===!0}),n=T(this.$refs.indicatorContent,`[data-pc-section="indicator"] > button[tabindex="0"]`),r=e.findIndex(function(e){return e===n.parentElement});e[r].children[0].tabIndex=`-1`,e[t].children[0].tabIndex=`0`},findFocusedIndicatorIndex:function(){var e=M(_(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)),t=T(this.$refs.indicatorContent,`[data-pc-section="indicator"] > button[tabindex="0"]`);return e.findIndex(function(e){return e===t.parentElement})},changedFocusedIndicator:function(e,t){var n=M(_(this.$refs.indicatorContent,`[data-pc-section="indicator"]`));n[e].children[0].tabIndex=`-1`,n[t].children[0].tabIndex=`0`,n[t].children[0].focus()},bindDocumentListeners:function(){var e=this;this.documentResizeListener||(this.documentResizeListener=function(t){e.calculatePosition(t)},window.addEventListener(`resize`,this.documentResizeListener))},unbindDocumentListeners:function(){this.documentResizeListener&&=(window.removeEventListener(`resize`,this.documentResizeListener),null)},startAutoplay:function(){var e=this;this.interval=setInterval(function(){e.d_page===e.totalIndicators-1?e.step(-1,0):e.step(-1,e.d_page+1)},this.autoplayInterval)},stopAutoplay:function(){this.interval&&clearInterval(this.interval)},createStyle:function(){if(!this.carouselStyle){var e;this.carouselStyle=document.createElement(`style`),this.carouselStyle.type=`text/css`,w(this.carouselStyle,`nonce`,(e=this.$primevue)==null||(e=e.config)==null||(e=e.csp)==null?void 0:e.nonce),document.body.appendChild(this.carouselStyle)}var t=`
                .p-carousel[${this.$attrSelector}] .p-carousel-item {
                    flex: 1 0 ${100/this.d_numVisible}%
                }
            `;if(this.responsiveOptions&&!this.isUnstyled){var n=M(this.responsiveOptions),r=m();n.sort(function(e,t){var n=e.breakpoint,i=t.breakpoint;return C(n,i,-1,r)});for(var i=0;i<n.length;i++){var a=n[i];t+=`
                        @media screen and (max-width: ${a.breakpoint}) {
                            .p-carousel[${this.$attrSelector}] .p-carousel-item {
                                flex: 1 0 ${100/a.numVisible}%
                            }
                        }
                    `}}this.carouselStyle.innerHTML=t},isVertical:function(){return this.orientation===`vertical`},hasValidItemCount:function(){return this.value&&this.value.length>this.d_numVisible},isCircular:function(){return this.hasValidItemCount()&&this.d_circular},isAutoplay:function(){return this.hasValidItemCount()&&this.autoplayInterval&&this.allowAutoplay},firstIndex:function(){return this.isCircular()?-1*(this.totalShiftedItems+this.d_numVisible):this.totalShiftedItems*-1},lastIndex:function(){return this.firstIndex()+this.d_numVisible-1},ariaSlideNumber:function(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.slideNumber.replace(/{slideNumber}/g,e):void 0},ariaPageLabel:function(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.pageLabel.replace(/{page}/g,e):void 0}},computed:{totalIndicators:function(){return this.value?Math.max(Math.ceil((this.value.length-this.d_numVisible)/this.d_numScroll)+1,0):0},backwardIsDisabled:function(){return this.value&&(!this.circular||this.value.length<this.d_numVisible)&&this.d_page===0},forwardIsDisabled:function(){return this.value&&(!this.circular||this.value.length<this.d_numVisible)&&(this.d_page===this.totalIndicators-1||this.totalIndicators===0)},ariaSlideLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.slide:void 0},ariaPrevButtonLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.prevPageLabel:void 0},ariaNextButtonLabel:function(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.nextPageLabel:void 0},empty:function(){return!this.value||this.value.length===0},emptyMessageText:function(){var e;return((e=this.$primevue.config)==null||(e=e.locale)==null?void 0:e.emptyMessage)||``}},components:{Button:o,ChevronRightIcon:D,ChevronDownIcon:g,ChevronLeftIcon:O,ChevronUpIcon:k},directives:{ripple:c}},z=[`aria-live`],B=[`data-p-carousel-item-active`,`data-p-carousel-item-start`,`data-p-carousel-item-end`],V=[`aria-hidden`,`aria-label`,`aria-roledescription`,`data-p-carousel-item-active`,`data-p-carousel-item-start`,`data-p-carousel-item-end`],H=[`data-p-active`],U=[`tabindex`,`aria-label`,`aria-current`,`onClick`];R.render=function(n,o,c,u,m,h){var g=x(`Button`);return p(),e(`div`,l({class:n.cx(`root`),role:`region`},n.ptmi(`root`)),[n.$slots.header?(p(),e(`div`,l({key:0,class:n.cx(`header`)},n.ptm(`header`)),[y(n.$slots,`header`)],16)):E(``,!0),h.empty?y(n.$slots,`empty`,{key:2},function(){return[s(a(h.emptyMessageText),1)]}):(p(),e(`div`,l({key:1,class:[n.cx(`contentContainer`),n.containerClass]},n.ptm(`contentContainer`)),[r(`div`,l({class:[n.cx(`content`),n.contentClass],"aria-live":m.allowAutoplay?`polite`:`off`},n.ptm(`content`)),[n.showNavigators?(p(),i(g,l({key:0,class:n.cx(`pcPrevButton`),disabled:h.backwardIsDisabled,"aria-label":h.ariaPrevButtonLabel,unstyled:n.unstyled,onClick:h.navBackward},n.prevButtonProps,{pt:n.ptm(`pcPrevButton`),"data-pc-group-section":`navigator`}),{icon:f(function(e){return[y(n.$slots,`previcon`,{},function(){return[(p(),i(d(h.isVertical()?`ChevronUpIcon`:`ChevronLeftIcon`),l({class:e.icon},n.ptm(`pcPrevButton`).icon),null,16,[`class`]))]})]}),_:3},16,[`class`,`disabled`,`aria-label`,`unstyled`,`onClick`,`pt`])):E(``,!0),r(`div`,l({class:n.cx(`viewport`),style:[{height:h.isVertical()?n.verticalViewPortHeight:`auto`}],onTouchend:o[1]||=function(){return h.onTouchEnd&&h.onTouchEnd.apply(h,arguments)},onTouchstart:o[2]||=function(){return h.onTouchStart&&h.onTouchStart.apply(h,arguments)},onTouchmove:o[3]||=function(){return h.onTouchMove&&h.onTouchMove.apply(h,arguments)}},n.ptm(`viewport`)),[r(`div`,l({ref:`itemsContainer`,class:n.cx(`itemList`),onTransitionend:o[0]||=function(){return h.onTransitionEnd&&h.onTransitionEnd.apply(h,arguments)}},n.ptm(`itemList`)),[h.isCircular()?(p(!0),e(t,{key:0},S(n.value.slice(-1*m.d_numVisible),function(t,r){return p(),e(`div`,l({key:r+`_scloned`,class:n.cx(`itemClone`,{index:r,value:n.value,totalShiftedItems:m.totalShiftedItems,d_numVisible:m.d_numVisible})},{ref_for:!0},n.ptm(`itemClone`),{"data-p-carousel-item-active":m.totalShiftedItems*-1===n.value.length+m.d_numVisible,"data-p-carousel-item-start":r===0,"data-p-carousel-item-end":n.value.slice(-1*m.d_numVisible).length-1===r}),[y(n.$slots,`item`,{data:t,index:r})],16,B)}),128)):E(``,!0),(p(!0),e(t,null,S(n.value,function(t,r){return p(),e(`div`,l({key:r,class:n.cx(`item`,{index:r}),role:`group`,"aria-hidden":h.firstIndex()>r||h.lastIndex()<r||void 0,"aria-label":h.ariaSlideNumber(r),"aria-roledescription":h.ariaSlideLabel},{ref_for:!0},h.getItemPTOptions(`item`,r),{"data-p-carousel-item-active":h.firstIndex()<=r&&h.lastIndex()>=r,"data-p-carousel-item-start":h.firstIndex()===r,"data-p-carousel-item-end":h.lastIndex()===r}),[y(n.$slots,`item`,{data:t,index:r})],16,V)}),128)),h.isCircular()?(p(!0),e(t,{key:1},S(n.value.slice(0,m.d_numVisible),function(t,r){return p(),e(`div`,l({key:r+`_fcloned`,class:n.cx(`itemClone`,{index:r,value:n.value,totalShiftedItems:m.totalShiftedItems,d_numVisible:m.d_numVisible})},{ref_for:!0},n.ptm(`itemClone`)),[y(n.$slots,`item`,{data:t,index:r})],16)}),128)):E(``,!0)],16)],16),n.showNavigators?(p(),i(g,l({key:1,class:n.cx(`pcNextButton`),disabled:h.forwardIsDisabled,"aria-label":h.ariaNextButtonLabel,unstyled:n.unstyled,onClick:h.navForward},n.nextButtonProps,{pt:n.ptm(`pcNextButton`),"data-pc-group-section":`navigator`}),{icon:f(function(e){return[y(n.$slots,`nexticon`,{},function(){return[(p(),i(d(h.isVertical()?`ChevronDownIcon`:`ChevronRightIcon`),l({class:e.class},n.ptm(`pcNextButton`).icon),null,16,[`class`]))]})]}),_:3},16,[`class`,`disabled`,`aria-label`,`unstyled`,`onClick`,`pt`])):E(``,!0)],16,z),h.totalIndicators>=0&&n.showIndicators?(p(),e(`ul`,l({key:0,ref:`indicatorContent`,class:[n.cx(`indicatorList`),n.indicatorsContentClass],onKeydown:o[4]||=function(){return h.onIndicatorKeydown&&h.onIndicatorKeydown.apply(h,arguments)}},n.ptm(`indicatorList`)),[(p(!0),e(t,null,S(h.totalIndicators,function(t,i){return p(),e(`li`,l({key:`p-carousel-indicator-`+i.toString(),class:n.cx(`indicator`,{index:i})},{ref_for:!0},h.getIndicatorPTOptions(`indicator`,i),{"data-p-active":m.d_page===i}),[r(`button`,l({class:n.cx(`indicatorButton`),type:`button`,tabindex:m.d_page===i?`0`:`-1`,"aria-label":h.ariaPageLabel(i+1),"aria-current":m.d_page===i?`page`:void 0,onClick:function(e){return h.onIndicatorClick(e,i)}},{ref_for:!0},h.getIndicatorPTOptions(`indicatorButton`,i)),null,16,U)],16,H)}),128))],16)):E(``,!0)],16)),n.$slots.footer?(p(),e(`div`,l({key:3,class:n.cx(`footer`)},n.ptm(`footer`)),[y(n.$slots,`footer`)],16)):E(``,!0)],16)};export{R as t};