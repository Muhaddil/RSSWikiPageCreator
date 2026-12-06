import{Bt as e,Et as t,Ft as n,Gt as r,It as i,J as a,Lt as o,Nt as s,Ot as c,Rt as l,Sn as u,Tt as d,W as f,Wt as p,Xt as m,Y as h,Yt as g,an as _,dn as v,en as y,fn as b,in as x,nn as S,sn as C,tn as w,vn as T,x as E,yn as D,zt as O}from"./index-CmGq7GOC.js";import{n as k,t as A}from"./minus-DlRDdAUN.js";import{t as j}from"./checkbox-D-kCmUk5.js";var M=h.extend({name:`fieldset`,style:`
    .p-fieldset {
        background: dt('fieldset.background');
        border: 1px solid dt('fieldset.border.color');
        border-radius: dt('fieldset.border.radius');
        color: dt('fieldset.color');
        padding: dt('fieldset.padding');
        margin: 0;
    }

    .p-fieldset-legend {
        background: dt('fieldset.legend.background');
        border-radius: dt('fieldset.legend.border.radius');
        border-width: dt('fieldset.legend.border.width');
        border-style: solid;
        border-color: dt('fieldset.legend.border.color');
        color: dt('fieldset.legend.color');
        padding: dt('fieldset.legend.padding');
        transition:
            background dt('fieldset.transition.duration'),
            color dt('fieldset.transition.duration'),
            outline-color dt('fieldset.transition.duration'),
            box-shadow dt('fieldset.transition.duration');
    }

    .p-fieldset-toggleable > .p-fieldset-legend {
        padding: 0;
    }

    .p-fieldset-toggle-button {
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        text-decoration: none;
        display: flex;
        gap: dt('fieldset.legend.gap');
        align-items: center;
        justify-content: center;
        padding: dt('fieldset.legend.padding');
        background: transparent;
        border: 0 none;
        border-radius: dt('fieldset.legend.border.radius');
        transition:
            background dt('fieldset.transition.duration'),
            color dt('fieldset.transition.duration'),
            outline-color dt('fieldset.transition.duration'),
            box-shadow dt('fieldset.transition.duration');
        outline-color: transparent;
    }

    .p-fieldset-legend-label {
        font-weight: dt('fieldset.legend.font.weight');
    }

    .p-fieldset-toggle-button:focus-visible {
        box-shadow: dt('fieldset.legend.focus.ring.shadow');
        outline: dt('fieldset.legend.focus.ring.width') dt('fieldset.legend.focus.ring.style') dt('fieldset.legend.focus.ring.color');
        outline-offset: dt('fieldset.legend.focus.ring.offset');
    }

    .p-fieldset-toggleable > .p-fieldset-legend:hover {
        color: dt('fieldset.legend.hover.color');
        background: dt('fieldset.legend.hover.background');
    }

    .p-fieldset-toggle-icon {
        color: dt('fieldset.toggle.icon.color');
        transition: color dt('fieldset.transition.duration');
    }

    .p-fieldset-toggleable > .p-fieldset-legend:hover .p-fieldset-toggle-icon {
        color: dt('fieldset.toggle.icon.hover.color');
    }

    .p-fieldset-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-fieldset-content-wrapper {
        min-height: 0;
    }

    .p-fieldset-content {
        padding: dt('fieldset.content.padding');
    }
`,classes:{root:function(e){return[`p-fieldset p-component`,{"p-fieldset-toggleable":e.props.toggleable}]},legend:`p-fieldset-legend`,legendLabel:`p-fieldset-legend-label`,toggleButton:`p-fieldset-toggle-button`,toggleIcon:`p-fieldset-toggle-icon`,contentContainer:`p-fieldset-content-container`,contentWrapper:`p-fieldset-content-wrapper`,content:`p-fieldset-content`}}),N={name:`Fieldset`,extends:{name:`BaseFieldset`,extends:a,props:{legend:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:null,default:null}},style:M,provide:function(){return{$pcFieldset:this,$parentInstance:this}}},inheritAttrs:!1,emits:[`update:collapsed`,`toggle`],data:function(){return{d_collapsed:this.collapsed}},watch:{collapsed:function(e){this.d_collapsed=e}},methods:{toggle:function(e){this.d_collapsed=!this.d_collapsed,this.$emit(`update:collapsed`,this.d_collapsed),this.$emit(`toggle`,{originalEvent:e,value:this.d_collapsed})},onKeyDown:function(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggle(e),e.preventDefault())}},computed:{buttonAriaLabel:function(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.legend},dataP:function(){return d({toggleable:this.toggleable})}},directives:{ripple:f},components:{PlusIcon:k,MinusIcon:A}};function P(e){"@babel/helpers - typeof";return P=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},P(e)}function F(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function I(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?F(Object(n),!0).forEach(function(t){L(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):F(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function L(e,t,n){return(t=R(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function R(e){var t=z(e,`string`);return P(t)==`symbol`?t:t+``}function z(e,t){if(P(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(P(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}var B=[`data-p`],V=[`data-p`],H=[`id`],U=[`id`,`aria-controls`,`aria-expanded`,`aria-label`],W=[`id`,`aria-labelledby`];N.render=function(t,n,r,i,a,d){var f=x(`ripple`);return y(),e(`fieldset`,m({class:t.cx(`root`),"data-p":d.dataP},t.ptmi(`root`)),[o(`legend`,m({class:t.cx(`legend`),"data-p":d.dataP},t.ptm(`legend`)),[S(t.$slots,`legend`,{toggleCallback:d.toggle},function(){return[t.toggleable?O(``,!0):(y(),e(`span`,m({key:0,id:t.$id+`_header`,class:t.cx(`legendLabel`)},t.ptm(`legendLabel`)),u(t.legend),17,H)),t.toggleable?b((y(),e(`button`,m({key:1,id:t.$id+`_header`,type:`button`,"aria-controls":t.$id+`_content`,"aria-expanded":!a.d_collapsed,"aria-label":d.buttonAriaLabel,class:t.cx(`toggleButton`),onClick:n[0]||=function(){return d.toggle&&d.toggle.apply(d,arguments)},onKeydown:n[1]||=function(){return d.onKeyDown&&d.onKeyDown.apply(d,arguments)}},I(I({},t.toggleButtonProps),t.ptm(`toggleButton`))),[S(t.$slots,t.$slots.toggleicon?`toggleicon`:`togglericon`,{collapsed:a.d_collapsed,class:D(t.cx(`toggleIcon`))},function(){return[(y(),l(_(a.d_collapsed?`PlusIcon`:`MinusIcon`),m({class:t.cx(`toggleIcon`)},t.ptm(`toggleIcon`)),null,16,[`class`]))]}),o(`span`,m({class:t.cx(`legendLabel`)},t.ptm(`legendLabel`)),u(t.legend),17)],16,U)),[[f]]):O(``,!0)]})],16,V),p(c,m({name:`p-collapsible`},t.ptm(`transition`)),{default:v(function(){return[b(o(`div`,m({id:t.$id+`_content`,class:t.cx(`contentContainer`),role:`region`,"aria-labelledby":t.$id+`_header`},t.ptm(`contentContainer`)),[o(`div`,m({class:t.cx(`contentWrapper`)},t.ptm(`contentWrapper`)),[o(`div`,m({class:t.cx(`content`)},t.ptm(`content`)),[S(t.$slots,`default`)],16)],16)],16,W),[[s,!a.d_collapsed]])]}),_:3},16)],16,B)};var G={class:`is-flex is-align-items-end is-gap-1 is-flex-grow-1`},K=[`for`],q=r({__name:`CompactCheckbox`,props:g({label:{},trueValue:{},falseValue:{},value:{},name:{}},{modelValue:{required:!0},modelModifiers:{}}),emits:[`update:modelValue`],setup(t){let n=C(t,`modelValue`),r=E(`checkbox-`);return(i,a)=>(y(),e(`div`,G,[p(T(j),{modelValue:n.value,"onUpdate:modelValue":a[0]||=e=>n.value=e,"false-value":t.falseValue,"input-id":T(r),"true-value":t.trueValue,binary:``},null,8,[`modelValue`,`false-value`,`input-id`,`true-value`]),o(`label`,{for:T(r),class:`is-flex-grow-1`},u(t.label),9,K)]))}});function J(e,t){return e.reduce((e,n,r)=>{let i=Math.floor(r/t);return e[i]||(e[i]=[]),e[i].push(n),e},[])}var Y={class:`columns is-mobile mb-0 checkbox-row`},X=`Yes`,Z=`No`,Q=t(r({__name:`GridCheckboxWrapper`,props:{checkboxes:{}},setup(t){let r=t,a=i(()=>J(r.checkboxes,2));return(t,r)=>(y(!0),e(n,null,w(a.value,t=>(y(),e(`div`,Y,[(y(!0),e(n,null,w(t,t=>(y(),e(`div`,{key:t.label,class:`column is-flex is-align-items-center checkbox-wrapper`},[p(q,{modelValue:t.model,"onUpdate:modelValue":e=>t.model=e,"false-value":t.falseValue??Z,label:t.label,"true-value":t.trueValue??X},null,8,[`modelValue`,`onUpdate:modelValue`,`false-value`,`label`,`true-value`])]))),128))]))),256))}}),[[`__scopeId`,`data-v-7542eed2`]]);export{N as n,Q as t};