import Rails from 'rails-ujs'
import Turbolinks from 'turbolinks'
import { createApp } from 'vue'
import CrawlContainer from '../CrawlContainer'
import TwoTabs from '../TwoTabs'
import CreateCrawlForm from '../CreateCrawlForm'
import JoinCrawlForm from '../JoinCrawlForm'
import '../stylesheets/application.scss'

Rails.start()
Turbolinks.start()

let app

function mountApp() {
  const el = document.getElementById('app')
  if (!el) return
  app = createApp({
    components: {
      CrawlContainer,
      TwoTabs,
      CreateCrawlForm,
      JoinCrawlForm
    }
  })
  app.mount(el)
}

document.addEventListener('turbolinks:load', mountApp)

document.addEventListener('turbolinks:before-cache', () => {
  if (app) {
    app.unmount()
    app = null
  }
})
