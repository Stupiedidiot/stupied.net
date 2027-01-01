require 'fastimage'
require 'time'

module Stupied
    class Images
        @@placeholder = {
            "img" => "/meta/img/placeholder.png",
            "dime" => [4, 3]
        }.freeze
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

        def self.getImg(source, path)
            result = {}
            raw = File.join(source, path)
            if File.exist?(raw)
                result["img"] = path
                result["dime"] = Stupied::Images.getDime(raw)
                result["success"] = true
            else
                result["img"] = @@placeholder["img"]
                result["dime"] = @@placeholder["dime"]
                result["success"] = false
            end

            return result
        end
    end
end