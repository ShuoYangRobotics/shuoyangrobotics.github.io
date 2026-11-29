# After bundle exec jekyll build, run: bundle exec ruby _checks/rendered_site.rb
require "nokogiri"

directory = ARGV.fetch(0, "_site")
issues = []
pages = 0

Dir.glob(File.join(directory, "**", "*.html")).each do |path|
  document = Nokogiri::HTML(File.read(path), nil, "UTF-8")
  next unless document.at_css(".masthead")

  pages += 1
  brand = document.at_css(".masthead__menu-item--lg a")
  site_name = document.at_css('meta[property="og:site_name"]')
  # Compare all text nodes so a stale or missing stylesheet cannot hide a duplicate.
  unless brand && site_name && brand.text.strip == site_name["content"]
    issues << "#{path}: the home link must contain the site name exactly once"
  end

  if document.at_css("main.robot-garden") && site_name
    titles = [document.at_css("title")&.text, document.at_css('meta[property="og:title"]')&.[]("content")]
    if document.at_css('meta[name="twitter:card"]')
      titles << document.at_css('meta[name="twitter:title"]')&.[]("content")
    end
    unless titles.all? { |title| title == site_name["content"] }
      issues << "#{path}: browser and share titles must match the localized homepage name"
    end
  end

  main = document.at_css("#main")
  headings = main.css("h1, h2, h3, h4, h5, h6")
  issues << "#{path}: empty heading" if headings.any? { |h| h.text.strip.empty? }
  titles = main.css("h1").map { |h| h.text.strip }
  issues << "#{path}: missing or repeated page title" if titles.empty? || titles.uniq != titles

  main.css("a").each do |link|
    issues << "#{path}: empty link destination" if link.key?("href") && link["href"].strip.empty?
  end
end

abort "No pages with a masthead found in #{directory}" if pages.zero?
abort issues.join("\n") unless issues.empty?
puts "Checked titles, headings, and link destinations on #{pages} rendered pages."
