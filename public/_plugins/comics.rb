module StupiedComics
    Jekyll::Hooks.register :site, :post_read do |site|
        docs = site.collections['comics']
        art = site.collections['art']
        folder = "/lib/img/"
        json = 'main.json'
        all_comics = []
        
        if docs && art
            docs.docs.each do |doc|
                doc.data['thumbnail'] = folder + doc['slug'] + ".png"
                docs_rel = art.docs.select { |e| e.data['category'] == doc['slug'] && e.data['date'] < site.time }

                next if(docs_rel.size == 0)
                doc.data['date'] = docs_rel[-1].data['date']
                doc.data['docs'] = docs_rel
                all_comics << docs_rel

                path = doc.url.split('/')[0...-1].join('/')
                page = Jekyll::PageWithoutAFile.new(site, site.source, path, json)    
                page.data['layout'] = 'library-ext'
                page.data['docs'] = docs_rel
                site.pages << page

                doc.data['json'] = page.url
            end
            
            site.data['comics'] = all_comics
            docs.docs.sort_by! { |doc| doc.date }
        end

    end
end