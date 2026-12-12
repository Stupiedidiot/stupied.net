module StupiedOutlinks
    Jekyll::Hooks.register :site, :post_read do |site|
        docs = site.collections['outlinks']
        folder = "/outlinks/img/"
        placeholder = "placeholder.png"

        if docs
            docs.docs.each do |doc|
                ext = doc.data['ext'] || 'jpg'
                thumbnail = "#{doc.data['slug']}-thumb.png";
                button = "#{doc.data['slug']}-button.#{ ext }";

                raw = File.join(site.source, "/snail/_img", folder, thumbnail)
                if File.exist?(raw)
                    doc.data['thumbnail'] = File.join(folder, thumbnail)
                    
                    dime = FastImage.size(raw)
                    if dime
                        doc.data['dime'] = dime
                    else
                        doc.data['dime'] = [0,0]
                    end
                else
                    doc.data['thumbnail'] = site.config['placeholder']['img']
                    doc.data['dime'] = [4,3]
                end

                raw = File.join(site.source, "/snail/_img", folder, button)
                if File.exist?(raw)
                    doc.data['button'] = File.join(folder, button)
                end
            end
        end
    end
end