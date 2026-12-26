require 'neocities'
require 'fileutils'
require 'json'
module Stupied
    max = 4
    contents = File.read(File.join("cowtools", "neocities.html")) 
    data = JSON.parse(File.read(File.join("_site", "meta", "rss", "ext.json")))
    data = data[0...max].reverse

    client = Neocities::Client.new(api_key: ENV.fetch("NEOCITIES_KEY"))

    for i in (0...max) do
        dir = data[i]["dir"]
        file = "#{ data[i]["slug"] }.html"
        path = File.join(dir, file)
        path_raw = File.join("_ignore", path)
        
        FileUtils.mkdir_p(File.dirname(path_raw))
        File.write(path_raw, contents)

        client.upload(path_raw, path)
        puts "Uploading #{ file } to #{ dir }"
    end
end