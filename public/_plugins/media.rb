module StupiedMedia
    require 'time'

    default_date = Time.parse("2007-04-07")
    Jekyll::Hooks.register :media, :post_init do |doc|
        unless doc.data['done']
            doc.data['date'] = default_date
        end
    end

    Jekyll::Hooks.register :site, :post_read do |site|
        docs = site.collections['media']
        source = File.join(site.source, "/snail/_img")
        folder = "/media/img/"

        if docs
            docs.docs.each do |doc|
                slug = "#{doc.data['slug'].downcase}.jpg"
                doc.data['img'] = slug
                
                thumb_raw = File.join(folder, slug)
                thumb = Stupied::Images.getImg(source, thumb_raw)
                doc.data["thumbnail"] = thumb["img"]
                doc.data["dime"] = thumb["dime"]

                if(doc.data['rank'])
                    doc.data['tags'] << doc.data['rank'].downcase + "-tier"
                end

                if (doc.data['link'])
                    doc.data['tags'] << "with-link"
                end

                if (doc.data['done'] and (doc.data['date'] < Time.now))
                    doc.data['tags'] << "with-commentary"
                end
            end
        end
    end
end