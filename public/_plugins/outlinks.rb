module StupiedOutlinks

    Jekyll::Hooks.register :site, :post_read do |site|
        docs = site.collections['outlinks']
        folder = "/outlinks/img/"
        placeholder = "placeholder.png"

        browser = Stupied::WebCamera.new()
        if docs
            docs.docs.each do |doc|
                ext = doc.data['ext'] || 'jpg'
                thumbnail = "#{doc.data['slug']}-thumb.png";
                button = "#{doc.data['slug']}.#{ ext }";

                raw = File.join(site.source, "/snail/_img", folder, thumbnail)
                if(!doc.data['dime'])
                    if (File.exist?(raw))
                        doc.data['thumbnail'] = File.join(folder, thumbnail)

                        doc.data['dime'] = Stupied::Images.getDime(raw)
                    else
                        doc.data['thumbnail'] = site.config['placeholder']['img']
                        doc.data['dime'] = [4,3]

                        # if (Jekyll.env == "production")
                            success = browser.get(site.dest, doc)
                            if(success)
                                doc.data['thumbnail'] = success
                                doc.data['dime'] = Stupied::Images.getDime(File.join(site.dest, success))
                            end
                        # end
                    end
                else
                    puts "Dimensions already set!"
                end

                raw = File.join(site.source, "/snail/_img", folder, button)
                if File.exist?(raw)
                    doc.data['button'] = File.join(folder, button)
                end
            end
        end

        browser.close()
    end
end