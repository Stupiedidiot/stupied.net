require 'fastimage'
require 'time'

module Stupied
    module ImageHook
        Jekyll::Hooks.register :site, :post_read do |site|
            curr_time = Time.now
            comics = {}
            
            site.collections&.dig('comics')&.docs&.each do |e|
                comics[e.data['slug']] = e.url
            end

            # TODO: should really learn how to cache stuff lol
            site.collections.each do |label, col|
                next unless col.metadata['gallery']
                folder = File.join('snail/_img', label , 'img')
                folder_col = "_#{label}/"
                
                docs = col.docs.select {|e| e.data['date'] <= curr_time }
                docs_size = docs.size
                docs.each_with_index do |doc, i|
                    doc.data["year"] = doc.date.year
                    doc.data['index'] = docs_size - 1 - i

                    slug = doc.path.split(folder_col)[1].sub('.md', "." + doc.data['ext'])
                    doc.data['thumbnail'] = File.join("/", label, "img", slug)
                    doc.data['img'] = slug

                    doc.data['dime'] = Stupied::Images.getDime(File.join(site.source, folder, slug))

                    if (doc.content.strip != '')
                        doc.data['w_comment'] = true
                        doc.content = doc.content.gsub(/\]\(_#{label}\//, "](/#{label}/p/")
                    end

                    if(doc.data['comic'] && comics[doc.data['comic']])
                        doc.data['url_alt'] = "#{comics[doc.data['comic']]}?p=#{doc.data['img']}"
                    end

                    if doc.data['extra']
                        doc.data['extra'].map! do |e|
                            img = ""
                            alt = ""

                            if e.is_a?(Hash)
                                img = e['img'] || e[:img]
                                alt = e['alt'] || e[:alt]
                            else
                                img = e
                            end
                            
                            temp = {
                                "img" => img,
                                "thumbnail" => File.join("/", label, "img", img),
                                "dime" => Stupied::Images.getDime(File.join(site.source, folder, img)),
                                "alt" => alt
                            }

                            temp
                        end
                    end

                    tags = []
                    if(doc.data['date'])
                        date = doc.data['date'].to_s.split("-")
                        tags << date[0]
                        tags << Date::ABBR_MONTHNAMES[date[1].to_i].downcase    
                    end

                    split = slug.split("/")
                    split.pop
                    if (split.length > 1)
                        split.shift(1)
                        tags.concat(split)
                    end
                    
                    tags.concat(doc.data['tags']) if ( doc.data['tags'] )

                    tags << "multi" if ( doc.data['extra'] )
                    tags << "with-commentary" if ( doc.data['w_comment'] )
                    tags << "with-video" if ( doc.data['yt'] )

                    doc.data['tags'] = tags
                end
            end
        end
    end

    # TODO: rework this lol
    module ImageFilters
        # Returns array of dimension
        def getDime(input, dir = nil)
            source = @context.registers[:site].source
            path = ''

            if (dir)
                path = File.join(source, File.join(dir,input))  
            elsif (input.start_with? '/')
                path = File.join(source, input)
            else
                dir = (@context.registers[:page]['dir'] || '')
                path = File.join(source, dir,input)
            end

            return Stupied::Images.getDime(path)
        end

        # returns string of dimensions
        def writeDime(input, dir = nil)
            width, height = getDime(input, dir)
            return "#{width}x#{height}"
        end

        # get all images and add "--width" and "--height"\
        def justifyImages(input, dir = nil)
            input.gsub!(%r{<img\s+([^>]*?)src="([^"#]+)"(?![^>]*(?:width|height))([^>]*?)>}i) do |match|
                # Capture the tag attributes and the image source
                before = Regexp.last_match(1).to_s.strip
                source = Regexp.last_match(2).to_s.strip
                after  = Regexp.last_match(3).to_s.strip
                
                # Determine the full path of the image
                if (source == '#' || before.include?('style=') || after.include?("style="))
                    return match
                end
                
                width, height = getDime(source, dir)
                "<img #{before} src=\"#{source}\" style=\"--width: #{width}; --height: #{height}\" #{after} loading=\"lazy\">"
            end
            input
        end
    end

    class Images
        def self.resize(img, dime = "50%", quality = "90")
            system("magick", img, "-resize", dime, "-quality", quality, "-background", "white", img)
        end

        def self.getDime(path)
            if File.exist?(path)
                dime = FastImage.size(path)
                return dime if dime
                puts "Cannot get Dimension of #{path}"
            else
                puts "#{ path } does not exist."
            end
            return [0,0]
        end
    end
end

Liquid::Template.register_filter(Stupied::ImageFilters)