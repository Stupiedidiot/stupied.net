// javascript is so weird you guys
class Paginate {
    constructor(target_name, data, max_per_page, create, trigger){
        this.data = data;
        this.max_per_page = max_per_page;
        this.current = 0;
        this.create = create;

        this.trigger = trigger || (() => {});

        if(document.readyState === "loading"){
            document.addEventListener("DOMContentLoaded", ()=>{this.init(target_name)});
        } else {
            this.init(target_name);
        }
    }

    async init(target_name){
        this.target = {
            "page_no": document.getElementById(target_name + "_page_no"),
            "page_max": document.getElementById(target_name + "_page_max"),
            "content": document.getElementById(target_name + "_content"),
            "next": document.getElementById(target_name + "_next"),
            "prev": document.getElementById(target_name + "_prev")
        }

        if(typeof this.data === "string"){
            this.data = await Paginate.get_data(this.data);
        }

        this.max = Math.ceil(this.data.length / this.max_per_page);

        this.target.page_max.textContent = this.max;
        
        this.switch_page(this.current);

        this.target.prev.addEventListener("click", () => this.switch_page(this.current - 1));
        this.target.next.addEventListener("click", () => this.switch_page(this.current + 1));
    }

    static async get_data(url){
        const response = await fetch(url + "?v=" + new Date());
        return await response.json();
    }

    static shuffle(data){
        for(let i = data.length - 1; i > 0; i--){
            let j = Math.floor(Math.random() * (i + 1));
            let t = data[i];
            data[i] = data[j];
            data[j] = t;
        }

        return data;
    }

    switch_page(page){
        this.target.page_no.textContent = page + 1;
        let start = page * this.max_per_page;       
        let end = Math.min(start + this.max_per_page, this.data.length);
        
        this.target.content.textContent = "";
        for(let i = start; i < end; i++){
            let item = this.create(this.data[i]);
            if(item){
                this.target.content.append(item);
            }
        }

        this.current = page;
        this.trigger(this);

        this.target.prev.disabled = (this.current === 0);
        this.target.next.disabled = (this.current + 1 >= this.max);
    }
}