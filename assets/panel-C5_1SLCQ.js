import{Bt as e,J as t,Lt as n,Nt as r,Ot as i,Rt as a,Sn as o,Tt as s,U as c,W as l,Wt as u,Xt as d,Y as f,an as p,dn as m,en as h,fn as g,nn as _,rn as v,yn as y,zt as b}from"./index-CmGq7GOC.js";import{n as x,t as S}from"./minus-DlRDdAUN.js";var C=f.extend({name:`panel`,style:`
    .p-panel {
        display: block;
        border: 1px solid dt('panel.border.color');
        border-radius: dt('panel.border.radius');
        background: dt('panel.background');
        color: dt('panel.color');
    }

    .p-panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: dt('panel.header.padding');
        background: dt('panel.header.background');
        color: dt('panel.header.color');
        border-style: solid;
        border-width: dt('panel.header.border.width');
        border-color: dt('panel.header.border.color');
        border-radius: dt('panel.header.border.radius');
    }

    .p-panel-toggleable .p-panel-header {
        padding: dt('panel.toggleable.header.padding');
    }

    .p-panel-title {
        line-height: 1;
        font-weight: dt('panel.title.font.weight');
    }

    .p-panel-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-panel-content-wrapper {
        min-height: 0;
    }

    .p-panel-content {
        padding: dt('panel.content.padding');
    }

    .p-panel-footer {
        padding: dt('panel.footer.padding');
    }
`,classes:{root:function(e){return[`p-panel p-component`,{"p-panel-toggleable":e.props.toggleable}]},header:`p-panel-header`,title:`p-panel-title`,headerActions:`p-panel-header-actions`,pcToggleButton:`p-panel-toggle-button`,contentContainer:`p-panel-content-container`,contentWrapper:`p-panel-content-wrapper`,content:`p-panel-content`,footer:`p-panel-footer`}}),w={name:`Panel`,extends:{name:`BasePanel`,extends:t,props:{header:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:Object,default:function(){return{severity:`secondary`,text:!0,rounded:!0}}}},style:C,provide:function(){return{$pcPanel:this,$parentInstance:this}}},inheritAttrs:!1,emits:[`update:collapsed`,`toggle`],data:function(){return{d_collapsed:this.collapsed}},watch:{collapsed:function(e){this.d_collapsed=e}},methods:{toggle:function(e){this.d_collapsed=!this.d_collapsed,this.$emit(`update:collapsed`,this.d_collapsed),this.$emit(`toggle`,{originalEvent:e,value:this.d_collapsed})},onKeyDown:function(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggle(e),e.preventDefault())}},computed:{buttonAriaLabel:function(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.header},dataP:function(){return s({toggleable:this.toggleable})}},components:{PlusIcon:x,MinusIcon:S,Button:c},directives:{ripple:l}},T=[`data-p`],E=[`data-p`],D=[`id`],O=[`id`,`aria-labelledby`];w.render=function(t,s,c,l,f,x){var S=v(`Button`);return h(),e(`div`,d({class:t.cx(`root`),"data-p":x.dataP},t.ptmi(`root`)),[n(`div`,d({class:t.cx(`header`),"data-p":x.dataP},t.ptm(`header`)),[_(t.$slots,`header`,{id:t.$id+`_header`,class:y(t.cx(`title`)),collapsed:f.d_collapsed},function(){return[t.header?(h(),e(`span`,d({key:0,id:t.$id+`_header`,class:t.cx(`title`)},t.ptm(`title`)),o(t.header),17,D)):b(``,!0)]}),n(`div`,d({class:t.cx(`headerActions`)},t.ptm(`headerActions`)),[_(t.$slots,`icons`),t.toggleable?_(t.$slots,`togglebutton`,{key:0,collapsed:f.d_collapsed,toggleCallback:function(e){return x.toggle(e)},keydownCallback:function(e){return x.onKeyDown(e)}},function(){return[u(S,d({id:t.$id+`_header`,class:t.cx(`pcToggleButton`),"aria-label":x.buttonAriaLabel,"aria-controls":t.$id+`_content`,"aria-expanded":!f.d_collapsed,unstyled:t.unstyled,onClick:s[0]||=function(e){return x.toggle(e)},onKeydown:s[1]||=function(e){return x.onKeyDown(e)}},t.toggleButtonProps,{pt:t.ptm(`pcToggleButton`)}),{icon:m(function(e){return[_(t.$slots,t.$slots.toggleicon?`toggleicon`:`togglericon`,{collapsed:f.d_collapsed},function(){return[(h(),a(p(f.d_collapsed?`PlusIcon`:`MinusIcon`),d({class:e.class},t.ptm(`pcToggleButton`).icon),null,16,[`class`]))]})]}),_:3},16,[`id`,`class`,`aria-label`,`aria-controls`,`aria-expanded`,`unstyled`,`pt`])]}):b(``,!0)],16)],16,E),u(i,d({name:`p-collapsible`},t.ptm(`transition`)),{default:m(function(){return[g(n(`div`,d({id:t.$id+`_content`,class:t.cx(`contentContainer`),role:`region`,"aria-labelledby":t.$id+`_header`},t.ptm(`contentContainer`)),[n(`div`,d({class:t.cx(`contentWrapper`)},t.ptm(`contentWrapper`)),[n(`div`,d({class:t.cx(`content`)},t.ptm(`content`)),[_(t.$slots,`default`)],16),t.$slots.footer?(h(),e(`div`,d({key:0,class:t.cx(`footer`)},t.ptm(`footer`)),[_(t.$slots,`footer`)],16)):b(``,!0)],16)],16,O),[[r,!f.d_collapsed]])]}),_:3},16)],16,T)};export{w as t};