import SlButton from './button'
import SlHeader from './header'

const components = [SlButton, SlHeader]

const install = (app: any) => {  // 明确 app 类型
  components.forEach(component => {
    app.component(component.name, component)
  })
}

export { SlButton, SlHeader }

export default install