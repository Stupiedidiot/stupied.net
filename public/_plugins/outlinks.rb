module Stupied
    module Outlinks
        Jekyll::Hooks.register :site, :post_read do |site|
            docs = site.collections['outlinks']
            source = File.join(site.source, "/snail/_img")
            folder = "/outlinks/img/"

            if docs
                docs.docs.each do |doc|
                    slug = doc.data['slug'] || doc.basename_without_ext
                    ext = doc.data['btn_ext'] || 'jpg'

                    thumb_raw =  File.join(folder, "#{ slug }-thumb.png")
                    thumb = Stupied::Images.getImg(source, thumb_raw)
                    doc.data["thumbnail"] = thumb["img"]
                    doc.data["dime"] = thumb["dime"]

                    btn_raw = File.join(folder, "#{ slug }.#{ ext }")
                    btn = Stupied::Images.getImg(source, btn_raw)
                    if btn["success"]
                        doc.data["button"] = btn["img"]
                    end

                    # puts ext 
                    # puts btn_raw 
                    # puts btn 
                    # puts ""
                end
            end
        end
    end
end