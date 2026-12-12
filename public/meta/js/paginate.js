// javascript is so weird you guys
class Paginate {
    constructor(target_name, data_url, max_per_page, create){
        this.data;
        this.max_per_page = max_per_page;
        this.target = {
            "page_no": document.getElementById(target_name + "_page_no"),
            "page_max": document.getElementById(target_name + "_page_max"),
            "content": document.getElementById(target_name + "_content"),
            "next": document.getElementById(target_name + "_next"),
            "prev": document.getElementById(target_name + "_prev")
        }
        this.current = 0;
        this.create = create;

        fetch(data_url)
        .then((response) => response.json())
        .then((data) => {
            this.data = data;
            this.max = Math.ceil(data.length / this.max_per_page);
            this.target.page_max.textContent = this.max;
            
            this.switch_page(this.current);

            this.target.prev.addEventListener("click", () => this.switch_page(this.current - 1));
            this.target.next.addEventListener("click", () => this.switch_page(this.current + 1));


        })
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

        // this.targetTitle.textContent = page;
        this.current = page;

        this.target.prev.disabled = (this.current === 0);
        this.target.next.disabled = (this.current + 1 === this.max);
    }
}