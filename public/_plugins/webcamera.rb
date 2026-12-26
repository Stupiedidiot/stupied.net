module Stupied
    class WebCamera
        require 'selenium-webdriver'
        require 'fileutils'

        def initialize()
            options = Selenium::WebDriver::Chrome::Options.new
            options.add_argument('--headless')
            options.add_argument('--window-size=1920,1080')
            options.add_argument('--hide-scrollbars')

            @browser = Selenium::WebDriver.for :chrome, options: options
            @browser.manage.timeouts.page_load = 10
            @browser.manage.timeouts.implicit_wait = 5
        end

        def get(dest, doc)
            begin
                begin
                    @browser.navigate.to(doc.data["link"])
                rescue Selenium::WebDriver::Error::TimeoutError
                    @browser.execute_script("window.stop();")
                end

                image = "#{ File.join("outlinks", "img", doc.data["slug"]) }-thumb.png"
                path = File.join(dest, image) 
                FileUtils.mkdir_p(File.dirname(path))
                @browser.save_screenshot(path)
                Images.resize(path)

                return "/#{ image }" 
            rescue => e
                puts "Couldn't save #{ doc.data['link'] }"
                puts e
            end
            return false
        end

        def close()
            @browser.quit
        end
    end

    class Images
        def self.resize(img, dime = "50%", quality = "90")
            system("magick", img, "-resize", dime, "-quality", quality, "-background", "white", img)
        end

        def self.getDime(raw)
            dime = FastImage.size(raw)
            return dime if dime
            return [0,0]
        end
    end
end