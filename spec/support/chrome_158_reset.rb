# Chrome 158 rejects Storage.clearDataForOrigin origin '*'.
# https://github.com/teamcapybara/capybara/issues/2865
require 'capybara/selenium/driver_specializations/chrome_driver'

module Chrome158Reset
  private

  def execute_cdp(cmd, params = {})
    super
  rescue Selenium::WebDriver::Error::InvalidArgumentError
    raise unless cmd == "Storage.clearDataForOrigin" && params[:origin] == "*"

    super("Network.clearBrowserCookies")
  end
end

Capybara::Selenium::Driver::ChromeDriver.prepend(Chrome158Reset)
