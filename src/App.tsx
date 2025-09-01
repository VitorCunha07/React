
import {Header} from './components/header'
import {Aluno} from './components/aluno'
import {Footer} from './components/footer'

export default function App(){
  return(
    <div>
      <Header title='Aprendendo React!!'/>

      <Aluno nome = "Vitor Cunha" idade = {17}/>

      <Aluno nome = "Matheus Fraga" idade = {30}/>

      <Aluno nome = "Aluno Teste" idade = {0}/>

      <Footer/>
    </div>
  )
}

