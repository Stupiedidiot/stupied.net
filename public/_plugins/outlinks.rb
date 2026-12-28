module Stupied
    module Outlinks
        Jekyll::Hooks.register :site, :post_read do |site|
            docs = site.collections['outlinks']
            folder = "/outlinks/img/"
            placeholder = "placeholder.png"

            if docs
                docs.docs.each do |doc|
                    ext = doc.data['ext'] || 'jpg'
                    thumbnail = "#{doc.data['slug']}-thumb.png";
                    button = "#{doc.data['slug']}.#{ ext }";

                    raw = File.join(site.source, "/snail/_img", folder, thumbnail)
                    if File.exist?(raw)
                        doc.data['thumbnail'] = File.join(folder, thumbnail)
                        dime = Stupied::Images.getDime(raw)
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
end