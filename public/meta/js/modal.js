class Modal {
    constructor(name, modal, targets){
        this.name = name + "_modal";
        this.targets = targets;
        
        this.thyself = document.createElement("div");
        this.thyself.id = this.name;
        this.thyself.classList.add("modal", "close");
        if(typeof modal === "string"){
            this.thyself.innerHTML = modal;
        } else {
            this.thyself.append(modal);
        }

        if(document.readyState === "loading"){
            document.addEventListener("DOMContentLoaded", ()=>{ this.init() });
        } else {
            this.init();
        }
    }

    async init(){
        document.body.append(this.thyself);

        this.close_btn = document.getElementById(this.name + "_close");
        this.close_btn.addEventListener("onclick", ()=>{this. close()});
        
        if(typeof this.targets === "string"){
            this.targets = document.querySelectorAll(this.targets);
        }
        this.targets.forEach(e => {
            e.addEventListener("click", ()=>{this.open()});
        });
    }

    open() {
        this.thyself.classList.remove("close");
    }
    
    close() {
        this.thyself.classList.add("close");
    }

    wrap(el, wrap) {
        el.parentNode.insertBefore(wrap, el);
        wrap.appendChild(el);
    }
}