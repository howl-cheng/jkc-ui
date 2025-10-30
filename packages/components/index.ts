import JkcButton from './button'
import JkcHeader from './header'

const components = [JkcButton, JkcHeader]

const install = (app: any) => {  // 明确 app 类型
  components.forEach(component => {
    app.component(component.name, component)
  })
}

export { JkcButton, JkcHeader }

export default install