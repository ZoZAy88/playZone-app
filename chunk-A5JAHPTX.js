import{a as we}from"./chunk-MBDLMQBP.js";import{a as Ie,b as Se,c as $e,d as Fe}from"./chunk-63VVW47G.js";import{d as oe,e as ne}from"./chunk-E3LNLBU7.js";import{a as ve,b as _e}from"./chunk-SBHLHTEP.js";import{a as de,b as ue,c as h,d as me,e as pe,f as he,g as be,h as g,j as fe,k as ke,l as ge,m as xe}from"./chunk-ZTBDMGQZ.js";import"./chunk-ZZBRMDS3.js";import"./chunk-F2X3VGZZ.js";import{e as Me,f as Te}from"./chunk-QWQ4ZSPC.js";import{a as se,c as Ce,d as ye}from"./chunk-U4KF5UP7.js";import{a as Ee}from"./chunk-TNTTCGBT.js";import"./chunk-PXOWAXH2.js";import{F as re,G as ae,U as ce,Y as le,Z as q}from"./chunk-X2SQ5XDW.js";import{j as ee,l as te,n as ie,p as N}from"./chunk-RFJ36M5P.js";import{$ as w,Ab as X,Bb as R,Cb as Y,D as A,Ea as M,Ja as x,Ka as Z,N as O,Na as T,O as j,Oa as m,P as Q,Qb as k,Rb as W,U as G,Ua as f,Va as s,Ya as z,Z as H,Za as _,_ as y,_a as p,aa as U,ba as v,bb as a,cb as n,db as d,eb as B,fb as D,ha as I,hb as J,kb as $,lb as F,ma as S,ob as L,pb as K,qb as E,rb as V,tb as l,za as c}from"./chunk-ZMZ642US.js";var Re=(()=>{class e extends ye{static \u0275fac=(()=>{let i;return function(o){return(i||(i=v(e)))(o||e)}})();static \u0275cmp=x({type:e,selectors:[["MinusIcon"]],features:[T],decls:2,vars:5,consts:[["width","14","height","14","viewBox","0 0 14 14","fill","none","xmlns","http://www.w3.org/2000/svg"],["d","M13.2222 7.77778H0.777778C0.571498 7.77778 0.373667 7.69584 0.227806 7.54998C0.0819442 7.40412 0 7.20629 0 7.00001C0 6.79373 0.0819442 6.5959 0.227806 6.45003C0.373667 6.30417 0.571498 6.22223 0.777778 6.22223H13.2222C13.4285 6.22223 13.6263 6.30417 13.7722 6.45003C13.9181 6.5959 14 6.79373 14 7.00001C14 7.20629 13.9181 7.40412 13.7722 7.54998C13.6263 7.69584 13.4285 7.77778 13.2222 7.77778Z","fill","currentColor"]],template:function(t,o){t&1&&(U(),a(0,"svg",0),d(1,"path",1),n()),t&2&&(_(o.getClassNames()),f("aria-label",o.ariaLabel)("aria-hidden",o.ariaHidden)("role",o.role))},encapsulation:2})}return e})();var ze=["checkboxicon"],Be=["input"],De=()=>({"p-checkbox-input":!0}),Le=e=>({checked:e,class:"p-checkbox-icon"});function Ae(e,r){if(e&1&&d(0,"span",8),e&2){let i=F(3);s("ngClass",i.checkboxIcon),f("data-pc-section","icon")}}function Oe(e,r){e&1&&d(0,"CheckIcon",9),e&2&&(s("styleClass","p-checkbox-icon"),f("data-pc-section","icon"))}function je(e,r){if(e&1&&(B(0),m(1,Ae,1,2,"span",7)(2,Oe,1,2,"CheckIcon",6),D()),e&2){let i=F(2);c(),s("ngIf",i.checkboxIcon),c(),s("ngIf",!i.checkboxIcon)}}function Qe(e,r){e&1&&d(0,"MinusIcon",9),e&2&&(s("styleClass","p-checkbox-icon"),f("data-pc-section","icon"))}function Ge(e,r){if(e&1&&(B(0),m(1,je,3,2,"ng-container",4)(2,Qe,1,2,"MinusIcon",6),D()),e&2){let i=F();c(),s("ngIf",i.checked),c(),s("ngIf",i._indeterminate())}}function He(e,r){}function Ue(e,r){e&1&&m(0,He,0,0,"ng-template")}var Ze=({dt:e})=>`
.p-checkbox {
    position: relative;
    display: inline-flex;
    user-select: none;
    vertical-align: bottom;
    width: ${e("checkbox.width")};
    height: ${e("checkbox.height")};
}

.p-checkbox-input {
    cursor: pointer;
    appearance: none;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    opacity: 0;
    z-index: 1;
    outline: 0 none;
    border: 1px solid transparent;
    border-radius: ${e("checkbox.border.radius")};
}

.p-checkbox-box {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: ${e("checkbox.border.radius")};
    border: 1px solid ${e("checkbox.border.color")};
    background: ${e("checkbox.background")};
    width: ${e("checkbox.width")};
    height: ${e("checkbox.height")};
    transition: background ${e("checkbox.transition.duration")}, color ${e("checkbox.transition.duration")}, border-color ${e("checkbox.transition.duration")}, box-shadow ${e("checkbox.transition.duration")}, outline-color ${e("checkbox.transition.duration")};
    outline-color: transparent;
    box-shadow: ${e("checkbox.shadow")};
}

.p-checkbox-icon {
    transition-duration: ${e("checkbox.transition.duration")};
    color: ${e("checkbox.icon.color")};
    font-size: ${e("checkbox.icon.size")};
    width: ${e("checkbox.icon.size")};
    height: ${e("checkbox.icon.size")};
}

.p-checkbox:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
    border-color: ${e("checkbox.hover.border.color")};
}

.p-checkbox-checked .p-checkbox-box {
    border-color: ${e("checkbox.checked.border.color")};
    background: ${e("checkbox.checked.background")};
}

.p-checkbox-checked .p-checkbox-icon {
    color: ${e("checkbox.icon.checked.color")};
}

.p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
    background: ${e("checkbox.checked.hover.background")};
    border-color: ${e("checkbox.checked.hover.border.color")};
}

.p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-icon {
    color: ${e("checkbox.icon.checked.hover.color")};
}

.p-checkbox:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box {
    border-color: ${e("checkbox.focus.border.color")};
    box-shadow: ${e("checkbox.focus.ring.shadow")};
    outline: ${e("checkbox.focus.ring.width")} ${e("checkbox.focus.ring.style")} ${e("checkbox.focus.ring.color")};
    outline-offset: ${e("checkbox.focus.ring.offset")};
}

.p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box {
    border-color: ${e("checkbox.checked.focus.border.color")};
}

p-checkBox.ng-invalid.ng-dirty .p-checkbox-box,
p-check-box.ng-invalid.ng-dirty .p-checkbox-box,
p-checkbox.ng-invalid.ng-dirty .p-checkbox-box {
    border-color: ${e("checkbox.invalid.border.color")};
}

.p-checkbox.p-variant-filled .p-checkbox-box {
    background: ${e("checkbox.filled.background")};
}

.p-checkbox-checked.p-variant-filled .p-checkbox-box {
    background: ${e("checkbox.checked.background")};
}

.p-checkbox-checked.p-variant-filled:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
    background: ${e("checkbox.checked.hover.background")};
}

.p-checkbox.p-disabled {
    opacity: 1;
}

.p-checkbox.p-disabled .p-checkbox-box {
    background: ${e("checkbox.disabled.background")};
    border-color: ${e("checkbox.checked.disabled.border.color")};
}

.p-checkbox.p-disabled .p-checkbox-box .p-checkbox-icon {
    color: ${e("checkbox.icon.disabled.color")};
}

.p-checkbox-sm,
.p-checkbox-sm .p-checkbox-box {
    width: ${e("checkbox.sm.width")};
    height: ${e("checkbox.sm.height")};
}

.p-checkbox-sm .p-checkbox-icon {
    font-size: ${e("checkbox.icon.sm.size")};
    width: ${e("checkbox.icon.sm.size")};
    height: ${e("checkbox.icon.sm.size")};
}

.p-checkbox-lg,
.p-checkbox-lg .p-checkbox-box {
    width: ${e("checkbox.lg.width")};
    height: ${e("checkbox.lg.height")};
}

.p-checkbox-lg .p-checkbox-icon {
    font-size: ${e("checkbox.icon.lg.size")};
    width: ${e("checkbox.icon.lg.size")};
    height: ${e("checkbox.icon.lg.size")};
}
`,Je={root:({instance:e,props:r})=>["p-checkbox p-component",{"p-checkbox-checked":e.checked,"p-disabled":r.disabled,"p-invalid":r.invalid,"p-variant-filled":r.variant?r.variant==="filled":e.config.inputStyle==="filled"||e.config.inputVariant==="filled"}],box:"p-checkbox-box",input:"p-checkbox-input",icon:"p-checkbox-icon"},Ne=(()=>{class e extends se{name="checkbox";theme=Ze;classes=Je;static \u0275fac=(()=>{let i;return function(o){return(i||(i=v(e)))(o||e)}})();static \u0275prov=j({token:e,factory:e.\u0275fac})}return e})();var Ke={provide:de,useExisting:O(()=>P),multi:!0},P=(()=>{class e extends Ce{value;name;disabled;binary;ariaLabelledBy;ariaLabel;tabindex;inputId;style;inputStyle;styleClass;inputClass;indeterminate=!1;size;formControl;checkboxIcon;readonly;required;autofocus;trueValue=!0;falseValue=!1;variant;onChange=new I;onFocus=new I;onBlur=new I;inputViewChild;get checked(){return this._indeterminate()?!1:this.binary?this.model===this.trueValue:ae(this.value,this.model)}get containerClass(){return{"p-checkbox p-component":!0,"p-checkbox-checked p-highlight":this.checked,"p-disabled":this.disabled,"p-variant-filled":this.variant==="filled"||this.config.inputStyle()==="filled"||this.config.inputVariant()==="filled","p-checkbox-sm p-inputfield-sm":this.size==="small","p-checkbox-lg p-inputfield-lg":this.size==="large"}}_indeterminate=S(void 0);checkboxIconTemplate;templates;_checkboxIconTemplate;model;onModelChange=()=>{};onModelTouched=()=>{};focused=!1;_componentStyle=G(Ne);ngAfterContentInit(){this.templates.forEach(i=>{switch(i.getType()){case"icon":this._checkboxIconTemplate=i.template;break;case"checkboxicon":this._checkboxIconTemplate=i.template;break}})}ngOnChanges(i){super.ngOnChanges(i),i.indeterminate&&this._indeterminate.set(i.indeterminate.currentValue)}updateModel(i){let t,o=this.injector.get(me,null,{optional:!0,self:!0}),u=o&&!this.formControl?o.value:this.model;this.binary?(t=this._indeterminate()?this.trueValue:this.checked?this.falseValue:this.trueValue,this.model=t,this.onModelChange(t)):(this.checked||this._indeterminate()?t=u.filter(b=>!re(b,this.value)):t=u?[...u,this.value]:[this.value],this.onModelChange(t),this.model=t,this.formControl&&this.formControl.setValue(t)),this._indeterminate()&&this._indeterminate.set(!1),this.onChange.emit({checked:t,originalEvent:i})}handleChange(i){this.readonly||this.updateModel(i)}onInputFocus(i){this.focused=!0,this.onFocus.emit(i)}onInputBlur(i){this.focused=!1,this.onBlur.emit(i),this.onModelTouched()}focus(){this.inputViewChild.nativeElement.focus()}writeValue(i){this.model=i,this.cd.markForCheck()}registerOnChange(i){this.onModelChange=i}registerOnTouched(i){this.onModelTouched=i}setDisabledState(i){setTimeout(()=>{this.disabled=i,this.cd.markForCheck()})}static \u0275fac=(()=>{let i;return function(o){return(i||(i=v(e)))(o||e)}})();static \u0275cmp=x({type:e,selectors:[["p-checkbox"],["p-checkBox"],["p-check-box"]],contentQueries:function(t,o,u){if(t&1&&(L(u,ze,4),L(u,le,4)),t&2){let b;E(b=V())&&(o.checkboxIconTemplate=b.first),E(b=V())&&(o.templates=b)}},viewQuery:function(t,o){if(t&1&&K(Be,5),t&2){let u;E(u=V())&&(o.inputViewChild=u.first)}},inputs:{value:"value",name:"name",disabled:[2,"disabled","disabled",k],binary:[2,"binary","binary",k],ariaLabelledBy:"ariaLabelledBy",ariaLabel:"ariaLabel",tabindex:[2,"tabindex","tabindex",W],inputId:"inputId",style:"style",inputStyle:"inputStyle",styleClass:"styleClass",inputClass:"inputClass",indeterminate:[2,"indeterminate","indeterminate",k],size:"size",formControl:"formControl",checkboxIcon:"checkboxIcon",readonly:[2,"readonly","readonly",k],required:[2,"required","required",k],autofocus:[2,"autofocus","autofocus",k],trueValue:"trueValue",falseValue:"falseValue",variant:"variant"},outputs:{onChange:"onChange",onFocus:"onFocus",onBlur:"onBlur"},features:[X([Ke,Ne]),T,H],decls:6,vars:29,consts:[["input",""],[3,"ngClass"],["type","checkbox",3,"focus","blur","change","value","checked","disabled","readonly","ngClass"],[1,"p-checkbox-box"],[4,"ngIf"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[3,"styleClass",4,"ngIf"],["class","p-checkbox-icon",3,"ngClass",4,"ngIf"],[1,"p-checkbox-icon",3,"ngClass"],[3,"styleClass"]],template:function(t,o){if(t&1){let u=J();a(0,"div",1)(1,"input",2,0),$("focus",function(C){return y(u),w(o.onInputFocus(C))})("blur",function(C){return y(u),w(o.onInputBlur(C))})("change",function(C){return y(u),w(o.handleChange(C))}),n(),a(3,"div",3),m(4,Ge,3,2,"ng-container",4)(5,Ue,1,0,null,5),n()()}t&2&&(z(o.style),_(o.styleClass),s("ngClass",o.containerClass),f("data-p-highlight",o.checked)("data-p-checked",o.checked)("data-p-disabled",o.disabled),c(),z(o.inputStyle),_(o.inputClass),s("value",o.value)("checked",o.checked)("disabled",o.disabled)("readonly",o.readonly)("ngClass",R(26,De)),f("id",o.inputId)("name",o.name)("tabindex",o.tabindex)("required",o.required?!0:null)("aria-labelledby",o.ariaLabelledBy)("aria-label",o.ariaLabel),c(3),s("ngIf",!o.checkboxIconTemplate&&!o._checkboxIconTemplate),c(),s("ngTemplateOutlet",o.checkboxIconTemplate||o._checkboxIconTemplate)("ngTemplateOutletContext",Y(27,Le,o.checked)))},dependencies:[N,ee,te,ie,we,Re,q],encapsulation:2,changeDetection:0})}return e})(),qe=(()=>{class e{static \u0275fac=function(t){return new(t||e)};static \u0275mod=Z({type:e});static \u0275inj=Q({imports:[P,q,q]})}return e})();var Ye=()=>["/login"];function We(e,r){e&1&&(a(0,"small",8),l(1,"Full name is required"),n())}function et(e,r){e&1&&(a(0,"small",8),l(1,"Minimum 3 characters required"),n())}function tt(e,r){e&1&&(a(0,"small",8),l(1,"Email is required"),n())}function it(e,r){e&1&&(a(0,"small",8),l(1,"Enter a valid email address"),n())}function ot(e,r){e&1&&(a(0,"small",8),l(1,"Phone number is required"),n())}function nt(e,r){e&1&&(a(0,"small",8),l(1,"Enter a valid phone number"),n())}function rt(e,r){e&1&&(a(0,"small",8),l(1,"Password is required"),n())}function at(e,r){e&1&&(a(0,"small",8),l(1,"Minimum 6 characters required"),n())}function ct(e,r){e&1&&(a(0,"small",8),l(1,"Confirm password is required"),n())}function lt(e,r){e&1&&(a(0,"small",8),l(1,"Passwords do not match"),n())}function st(e,r){e&1&&(a(0,"small",15),l(1,"You must accept the terms"),n())}var Pe=class e{constructor(r,i,t){this._Router=r;this._PlayzoneService=i;this._MessageService=t;this.initRegisterForm()}registerForm;initRegisterForm(){this.registerForm=new be({fullName:new g("",[h.required,h.minLength(3)]),email:new g("",[h.required,h.email]),phone:new g("",[h.required,h.pattern(/^01[0-9]{9}$/)]),password:new g("",[h.required,h.minLength(6)]),confirmPassword:new g("",[h.required]),terms:new g(!1,[h.requiredTrue])}),this.registerForm.setValidators(this.passwordMatchValidator)}passwordMatchValidator(r){let i=r,t=i.get("password")?.value,o=i.get("confirmPassword")?.value;return t===o?null:{passwordMismatch:!0}}loadLogin=S(!1);submit(){if(this.registerForm.invalid){this.registerForm.markAllAsTouched();return}this.loadLogin.set(!0),this._PlayzoneService.createAccount(this.registerForm.value).pipe(A(()=>this.loadLogin.set(!1))).subscribe({next:r=>{this._MessageService.add({severity:"success",summary:"Success",detail:"Registration successful!"}),this._Router.navigate(["/login"])},error:r=>{this._MessageService.add({severity:"error",summary:"Error",detail:"Registration failed. Please try again."})}})}get f(){return this.registerForm.controls}static \u0275fac=function(i){return new(i||e)(M(oe),M(Ee),M(ce))};static \u0275cmp=x({type:e,selectors:[["app-register"]],decls:47,vars:19,consts:[[1,"min-h-screen","flex","items-center","justify-center","bg-surface-900","p-4"],[1,"w-full","max-w-lg","shadow-2xl","border","border-surface-700","bg-surface-800"],[1,"text-center","mb-6"],[1,"text-2xl","font-bold","text-primary"],[1,"text-surface-400","text-sm","mt-1"],[1,"space-y-4",3,"ngSubmit","formGroup"],[1,"text-sm","text-surface-300"],["pInputText","","formControlName","fullName",1,"w-full","mt-1"],[1,"text-red-500"],["pInputText","","type","email","formControlName","email",1,"w-full","mt-1"],["pInputText","","formControlName","phone",1,"w-full","mt-1"],["formControlName","password","styleClass","w-full mt-1","inputStyleClass","w-full",3,"feedback","toggleMask"],["formControlName","confirmPassword","styleClass","w-full mt-1","inputStyleClass","w-full",3,"feedback","toggleMask"],[1,"flex","items-center","gap-2"],["formControlName","terms","binary","true"],[1,"text-red-500","block"],[1,"py-4"],["label","Register","icon","pi pi-user-plus","type","submit",1,"w-full",3,"loading","disabled"],[1,"text-primary","text-center","hover:underline","text-sm","block","mt-2",3,"routerLink"]],template:function(i,t){i&1&&(a(0,"div",0)(1,"p-card",1)(2,"div",2)(3,"h2",3),l(4,"Create Account \u{1F3AE}"),n(),a(5,"p",4),l(6," Join PlayZone and start renting "),n()(),a(7,"form",5),$("ngSubmit",function(){return t.submit()}),a(8,"div")(9,"label",6),l(10,"Full Name"),n(),d(11,"input",7),m(12,We,2,0,"small",8)(13,et,2,0,"small",8),n(),a(14,"div")(15,"label",6),l(16,"Email"),n(),d(17,"input",9),m(18,tt,2,0,"small",8)(19,it,2,0,"small",8),n(),a(20,"div")(21,"label",6),l(22,"Phone"),n(),d(23,"input",10),m(24,ot,2,0,"small",8)(25,nt,2,0,"small",8),n(),a(26,"div")(27,"label",6),l(28,"Password"),n(),d(29,"p-password",11),m(30,rt,2,0,"small",8)(31,at,2,0,"small",8),n(),a(32,"div")(33,"label",6),l(34,"Confirm Password"),n(),d(35,"p-password",12),m(36,ct,2,0,"small",8)(37,lt,2,0,"small",8),n(),a(38,"div",13),d(39,"p-checkbox",14),a(40,"label",6),l(41," I agree to terms & conditions "),n()(),m(42,st,2,0,"small",15),a(43,"div",16),d(44,"p-button",17),a(45,"a",18),l(46," Already Have Account? "),n()()()()()),i&2&&(c(7),s("formGroup",t.registerForm),c(5),p(t.f.fullName.touched&&(t.f.fullName.errors!=null&&t.f.fullName.errors.required)?12:-1),c(),p(t.f.fullName.touched&&(t.f.fullName.errors!=null&&t.f.fullName.errors.minlength)?13:-1),c(5),p(t.f.email.touched&&(t.f.email.errors!=null&&t.f.email.errors.required)?18:-1),c(),p(t.f.email.touched&&(t.f.email.errors!=null&&t.f.email.errors.email)?19:-1),c(5),p(t.f.phone.touched&&(t.f.phone.errors!=null&&t.f.phone.errors.required)?24:-1),c(),p(t.f.phone.touched&&(t.f.phone.errors!=null&&t.f.phone.errors.pattern)?25:-1),c(4),s("feedback",!0)("toggleMask",!0),c(),p(t.f.password.touched&&(t.f.password.errors!=null&&t.f.password.errors.required)?30:-1),c(),p(t.f.password.touched&&(t.f.password.errors!=null&&t.f.password.errors.minlength)?31:-1),c(4),s("feedback",!1)("toggleMask",!0),c(),p(t.f.confirmPassword.touched&&(t.f.confirmPassword.errors!=null&&t.f.confirmPassword.errors.required)?36:-1),c(),p(t.registerForm.errors!=null&&t.registerForm.errors.passwordMismatch&&t.f.confirmPassword.touched?37:-1),c(5),p(t.f.terms.touched&&(t.f.terms.errors!=null&&t.f.terms.errors.required)?42:-1),c(2),s("disabled",t.registerForm.invalid),c(),s("routerLink",R(18,Ye)))},dependencies:[N,xe,fe,ue,pe,he,ke,ge,_e,ve,Se,Ie,Te,Me,Fe,$e,qe,P,ne],encapsulation:2})};export{Pe as RegisterComponent};
