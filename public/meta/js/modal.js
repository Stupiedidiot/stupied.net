// TODO: make function for keyboard navigation. 

class Modal {
    constructor({
        name = "unnamed",
        modal = "",
        targets = [],
        trigger = () => {}
    }){
        this.name = name + "_modal";
        this.targets = targets;

        this.trigger = trigger;
        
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
        this.close_btn.addEventListener("click", ()=>{ this.close() } );
        
        this.setOpenButtons(this.targets);
    }

    getOpenButtons() {
        return this.targets;
    }

    setOpenButtons(targets) {
        if(!targets) return;
        if(typeof targets === "string"){
            targets = document.querySelectorAll(targets);
        }
        this.targets.forEach(e => {
            e.addEventListener("click", ()=>{ this.open(this) } );
        });
        this.targets = targets;
    }

    open(e) {
        this.trigger(e);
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